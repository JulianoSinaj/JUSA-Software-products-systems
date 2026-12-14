import { useRef } from 'react'
import { ease, finePointer, gsap, motionEnabled, useGSAP } from '../../lib/motion'

/*
 * The signature: a field of points displaced by value noise. Bands of equal
 * "height" light up as contour lines. It sweeps in on load, tilts with
 * scroll, and rises under the cursor, where finer orange contours surface.
 * On mobile-sized or touch screens the field moves on its own, endlessly: the
 * contours slowly flow and the lens wanders across them.
 * Frames are drawn only when its state changes, and never off-screen.
 */
const VERTEX = `
attribute vec2 p;
uniform float tilt;
uniform float reveal;
uniform float lensOn;
uniform vec2 lens;
uniform float aspect;
uniform float drift;
varying float h;
varying float vLens;
varying float vShow;
float hash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  // The two octaves drift in different directions, so the contours morph rather than slide.
  h = noise(p * 5.0 + vec2(drift, drift * 0.45)) + 0.5 * noise(p * 11.0 - vec2(drift * 0.8, -drift * 0.35));
  vec2 pos = p * 2.0 - 1.0;
  vec2 d = (pos - lens) * vec2(aspect, 1.0);
  vLens = lensOn * exp(-dot(d, d) * 7.0);
  pos.y += (h - 0.5) * 0.42 + tilt * 0.12 * pos.x + vLens * 0.05;
  float along = p.x * 0.75 + (1.0 - p.y) * 0.25 + (h - 0.75) * 0.25;
  float front = reveal * 1.7 - 0.35;
  vShow = 1.0 - smoothstep(front - 0.3, front, along);
  gl_Position = vec4(pos, 0, 1);
  gl_PointSize = 1.15;
}`

const FRAGMENT = `
precision mediump float;
uniform float bands;
varying float h;
varying float vLens;
varying float vShow;
void main() {
  float iso = step(0.84, fract(h * bands));
  float fine = step(0.8, fract(h * 42.0)) * vLens;
  float accent = step(0.92, fract(h * 10.0));
  vec3 bg = vec3(0.039, 0.043, 0.039);
  vec3 fg = vec3(0.914, 0.914, 0.894);
  vec3 orange = vec3(1.0, 0.357, 0.122);
  vec3 c = mix(bg, fg, min(1.0, iso * 0.55 + fine * 0.4));
  c = mix(c, orange, max(accent * 0.75, max(iso, fine) * vLens * 0.9));
  gl_FragColor = vec4(mix(bg, c, vShow), 1.0);
}`

const PER_ROW = 500
const UNIFORMS = ['tilt', 'reveal', 'lensOn', 'lens', 'aspect', 'drift', 'bands'] as const

/** Mobile ambient motion: noise cells per second, and the lens's wander period in seconds. */
const DRIFT_SPEED = 0.07
const WANDER_PERIOD = 16

function createScene(gl: WebGLRenderingContext, count: number) {
  const program = gl.createProgram()
  const shaders = (
    [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const
  ).map(([type, source]) => {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    return shader
  })
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const points = new Float32Array(count * 2)
  const rows = count / PER_ROW
  for (let i = 0; i < count; i++) {
    points[i * 2] = (i % PER_ROW) / (PER_ROW - 1)
    points[i * 2 + 1] = Math.floor(i / PER_ROW) / (rows - 1)
  }
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const at = Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<
    (typeof UNIFORMS)[number],
    WebGLUniformLocation | null
  >
  return {
    at,
    dispose() {
      shaders.forEach((shader) => gl.deleteShader(shader))
      gl.deleteProgram(program)
      gl.deleteBuffer(buffer)
    },
  }
}

/* The same noise in JS, so the readout can sample the height under the pointer. */
const fract = (x: number) => x - Math.floor(x)
const hash = (x: number, y: number) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453)
function noise(x: number, y: number) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  let fx = x - ix
  let fy = y - iy
  fx = fx * fx * (3 - 2 * fx)
  fy = fy * fy * (3 - 2 * fy)
  const a = hash(ix, iy) + (hash(ix + 1, iy) - hash(ix, iy)) * fx
  const b = hash(ix, iy + 1) + (hash(ix + 1, iy + 1) - hash(ix, iy + 1)) * fx
  return a + (b - a) * fy
}
const height = (u: number, v: number) => noise(u * 5, v * 5) + 0.5 * noise(u * 11, v * 11)

/** Ancona, the origin of the survey. */
const ORIGIN = { lat: 43.6158, lng: 13.5189 }

export function Terrain({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const readoutRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const canvas = canvasRef.current
    const readout = readoutRef.current
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' })
    if (!canvas || !readout || !gl) return

    const animate = motionEnabled()
    const small = window.matchMedia('(max-width: 640px)').matches
    const count = small ? 110_000 : 200_000
    const dprCap = small ? 1.5 : 1.75
    const bands = small ? 24 : 18 // contour lines: denser on phones
    let scene = createScene(gl, count)
    const state = { reveal: animate ? 0 : 1, tilt: 0, lensOn: 0, lx: 0, ly: 0, aspect: 1, drift: 0 }
    // Mobile-sized or touch screens get a field that keeps moving on its own;
    // desktop keeps the cursor lens. Re-evaluated live as the window resizes.
    const mobile = window.matchMedia('(max-width: 767px), (hover: none), (pointer: coarse)')
    let ambient = animate && mobile.matches
    let phase = 0 // seconds of ambient motion so far, so switching modes never jumps
    let last = ''
    let onScreen = true

    const draw = () => {
      if (!scene) return
      const { at } = scene
      gl.clearColor(0.039, 0.043, 0.039, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(at.tilt, state.tilt)
      gl.uniform1f(at.reveal, state.reveal)
      gl.uniform1f(at.lensOn, state.lensOn)
      gl.uniform2f(at.lens, state.lx, state.ly)
      gl.uniform1f(at.aspect, state.aspect)
      gl.uniform1f(at.drift, state.drift)
      gl.uniform1f(at.bands, bands)
      gl.drawArrays(gl.POINTS, 0, count)
    }
    // Redraw only when something the shader reads has changed.
    const tick = (_time: number, deltaMs: number) => {
      if (!onScreen) return
      if (ambient) {
        phase += Math.min(deltaMs, 100) / 1000
        state.drift = phase * DRIFT_SPEED
        const a = (phase / WANDER_PERIOD) * Math.PI * 2
        state.lx = 0.3 + 0.5 * Math.sin(a)
        state.ly = 0.1 + 0.45 * Math.sin(a * 1.7 + 1.2)
      }
      const signature = `${state.drift.toFixed(5)}${state.reveal.toFixed(4)}${state.tilt.toFixed(4)}${state.lensOn.toFixed(3)}${state.lx.toFixed(4)}${state.ly.toFixed(4)}`
      if (signature === last) return
      last = signature
      draw()
    }

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap)
      canvas.width = Math.floor(canvas.clientWidth * dpr)
      canvas.height = Math.floor(canvas.clientHeight * dpr)
      state.aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight)
      gl.viewport(0, 0, canvas.width, canvas.height)
      draw() // resizing clears the canvas, so repaint in the same frame
    })
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      last = ''
    })
    const onLost = (event: Event) => event.preventDefault()
    const onRestored = () => {
      scene = createScene(gl, count)
      gl.viewport(0, 0, canvas.width, canvas.height)
      last = ''
    }

    resize.observe(canvas)
    visibility.observe(canvas)
    gsap.ticker.add(tick)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)

    const cleanups: Array<() => void> = []

    if (animate) {
      gsap.to(state, { reveal: 1, duration: 2.6, ease: ease.out, delay: 0.1 })
      gsap.to(state, {
        tilt: 1,
        ease: 'none',
        scrollTrigger: { trigger: canvas, start: 'top top', end: 'bottom top', scrub: 1 },
      })
    }
    // The wandering lens fades in once the sweep has mostly landed.
    const lensFor = (on: boolean, delay = 0) =>
      gsap.to(state, { lensOn: on ? 0.8 : 0, duration: 2.4, ease: 'power2.inOut', delay, overwrite: 'auto' })
    if (ambient) lensFor(true, 1.8)
    const onMobileChange = () => {
      const next = animate && mobile.matches
      if (next === ambient) return
      ambient = next
      gsap.set(readout, { autoAlpha: 0 })
      lensFor(ambient)
    }
    mobile.addEventListener('change', onMobileChange)

    // The lens and survey readout, for mouse users who allow motion.
    const zone = canvas.closest('section')
    if (animate && finePointer() && zone) {
      const lensVars = { duration: 0.7, ease: 'power3.out' }
      const lxTo = gsap.quickTo(state, 'lx', lensVars)
      const lyTo = gsap.quickTo(state, 'ly', lensVars)
      const onTo = gsap.quickTo(state, 'lensOn', { duration: 0.9, ease: 'power2.out' })
      const follow = { duration: 0.4, ease: 'power3.out' }
      const rxTo = gsap.quickTo(readout, 'x', follow)
      const ryTo = gsap.quickTo(readout, 'y', follow)
      const [coords, elevation] = Array.from(readout.children) as HTMLElement[]

      const onMove = (event: PointerEvent) => {
        if (ambient || event.pointerType !== 'mouse') return
        const rect = canvas.getBoundingClientRect()
        const u = (event.clientX - rect.left) / rect.width
        const v = (event.clientY - rect.top) / rect.height
        lxTo(u * 2 - 1)
        lyTo(1 - v * 2)
        onTo(1)
        rxTo(event.clientX + 22)
        ryTo(event.clientY + 22)
        gsap.to(readout, { autoAlpha: 1, duration: 0.3, overwrite: 'auto' })
        const lat = ORIGIN.lat + (0.5 - v) * 0.12
        const lng = ORIGIN.lng + (u - 0.5) * 0.18
        coords.textContent = `${lat.toFixed(4)}° N  ${lng.toFixed(4)}° E`
        elevation.textContent = `ELV ${String(Math.round(height(u, 1 - v) * 560)).padStart(4, '0')} M`
      }
      const onLeave = () => {
        if (ambient) return
        onTo(0)
        gsap.to(readout, { autoAlpha: 0, duration: 0.3, overwrite: 'auto' })
      }
      const onOverControl = (event: PointerEvent) => {
        // Controls get the cursor's attention; the readout steps aside.
        if (event.target instanceof Element && event.target.closest('a, button')) onLeave()
      }
      zone.addEventListener('pointermove', onMove)
      zone.addEventListener('pointerleave', onLeave)
      zone.addEventListener('pointerover', onOverControl)
      cleanups.push(() => {
        zone.removeEventListener('pointermove', onMove)
        zone.removeEventListener('pointerleave', onLeave)
        zone.removeEventListener('pointerover', onOverControl)
      })
    }

    return () => {
      cleanups.forEach((fn) => fn())
      mobile.removeEventListener('change', onMobileChange)
      gsap.ticker.remove(tick)
      resize.disconnect()
      visibility.disconnect()
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      scene?.dispose()
    }
  })

  return (
    <>
      <canvas ref={canvasRef} className={className} aria-hidden="true" />
      <div
        ref={readoutRef}
        aria-hidden="true"
        className="meta pointer-events-none invisible fixed top-0 left-0 z-[85] leading-5 text-ink opacity-0"
      >
        <span className="block" />
        <span className="block text-accent" />
      </div>
    </>
  )
}
