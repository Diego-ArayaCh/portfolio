/**
 * Static skill data for the portfolio.
 * These represent the technologies and tools the developer works with.
 * 
 * Each skill has a name and an icon (using simple unicode symbols).
 * The 'as const' ensures TypeScript treats these as literal types.
 */

// List of technologies the developer is proficient in
export const skills = [
  { name: 'JavaScript', icon: '●' },
  { name: 'TypeScript', icon: '◆' },
  { name: 'C#', icon: '■' },
  { name: 'SQL', icon: '★' },
  { name: 'Java', icon: '▲' },
  { name: 'React', icon: '★' },
  { name: 'Node.js', icon: '◆' },
  { name: 'CSS', icon: '■' },
  { name: 'HTML', icon: '●' },
  { name: 'MongoDB', icon: '◆' },
  { name: 'Express', icon: '▲' },
  { name: 'Git', icon: '◆' },
] as const;


// Type definition for each skill entry
export type Skill = typeof skills[number];