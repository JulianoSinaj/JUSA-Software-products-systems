export type StackGroupId = 'languages' | 'frameworks' | 'infrastructure'

/** Group names live in `src/i18n/`. */
export const stack: { id: StackGroupId; items: string[] }[] = [
  { id: 'languages', items: ['Java', 'C#', 'Python', 'JavaScript', 'C++', 'HTML5/CSS3'] },
  {
    id: 'frameworks',
    items: ['.NET 10', 'FastAPI', 'Spring Boot', 'Hibernate/JPA', 'JavaFX', 'React', 'React Native'],
  },
  { id: 'infrastructure', items: ['PostgreSQL', 'MongoDB', 'Docker', 'Linux', 'MQTT'] },
]
