export interface StackGroup {
  name: string
  items: string[]
}

export const stack: StackGroup[] = [
  { name: 'Languages', items: ['Java', 'C#', 'Python', 'JavaScript', 'C++', 'HTML5/CSS3'] },
  {
    name: 'Frameworks',
    items: ['.NET 10', 'FastAPI', 'Spring Boot', 'Hibernate/JPA', 'JavaFX', 'React', 'React Native'],
  },
  { name: 'Infrastructure', items: ['PostgreSQL', 'MongoDB', 'Docker', 'Linux', 'MQTT'] },
]
