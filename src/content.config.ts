/**
 * Content collections configuration for Astro.
 * Defines the schema and data loaders for content used in the site.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';


/**
 * Projects collection configuration.
 * Uses a glob loader to read markdown files from src/content/projects/
 */
const projectsCollection = defineCollection({
  // Load all markdown files from the projects folder
  loader: glob({ 
    pattern: "**/*", 
    base: "./src/content/projects" 
  }),

  // Schema defines what frontmatter fields each project markdown file must have
  schema: z.object({
    title: z.string(),            // Project title
    description: z.string(),     // Short description of what the project does
    tech: z.array(z.string()),    // Array of technology names used
    image: z.string().optional(), // Optional preview image URL
    link: z.string().optional(),   // Optional link to live demo
    github: z.string().optional(), // Optional link to source code
    date: z.string(),             // Date in format YYYY-MM-DD for sorting
  }),
});


// Export all collections for use in pages
export const collections = {
  projects: projectsCollection,
};