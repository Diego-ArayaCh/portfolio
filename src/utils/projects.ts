/**
 * Utility functions for fetching project data from the content collection.
 * These functions interact with Astro's content layer to retrieve and sort projects.
 */
import { getCollection } from 'astro:content';


/**
 * Fetches the most recent projects for the homepage.
 * @param limit - Number of projects to return (default: 3)
 * @returns Array of project entries sorted by date (newest first)
 */
export async function getFeaturedProjects(limit = 3) {
  // Get all projects from the content collection
  const allProjects = await getCollection('projects');

  // Sort by date (newest first) and return only the requested number
  const sortedProjects = allProjects.sort((a, b) => {
    const dateA = new Date(a.data.date).getTime();
    const dateB = new Date(b.data.date).getTime();
    return dateB - dateA;
  });

  return sortedProjects.slice(0, limit);
}


/**
 * Fetches all projects for the projects page.
 * @returns Array of all project entries sorted by date (newest first)
 */
export async function getAllProjects() {
  const allProjects = await getCollection('projects');

  const sortedProjects = allProjects.sort((a, b) => {
    const dateA = new Date(a.data.date).getTime();
    const dateB = new Date(b.data.date).getTime();
    return dateB - dateA;
  });

  return sortedProjects;
}