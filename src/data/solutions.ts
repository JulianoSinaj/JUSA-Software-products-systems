export type SolutionId = 'web' | 'cloud' | 'mobile' | 'iot'

/** Order and technologies. The copy for each id lives in `src/i18n/`. */
export const solutions: { id: SolutionId; stack: string[] }[] = [
  { id: 'web', stack: ['C# .NET 10', 'Python FastAPI', 'React'] },
  { id: 'cloud', stack: ['Docker', 'PostgreSQL', 'CI/CD', 'Vercel', 'Render'] },
  { id: 'mobile', stack: ['React Native', 'Python', 'PostgreSQL'] },
  { id: 'iot', stack: ['Arduino', 'BLE mesh', 'MQTT', 'Embedded C'] },
]
