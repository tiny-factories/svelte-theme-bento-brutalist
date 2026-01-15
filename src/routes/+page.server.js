import { getContentDirectories, getContentByDirectory } from 'statue-ssg/cms/content-processor';
import { siteConfig } from '../../site.config.js';
import { 
  getGitHubContributions, 
  getGitHubRepo 
} from '$lib/api/github.js';
import { getCurrentlyPlaying } from '$lib/api/spotify.js';
import { getLatestPost } from '$lib/api/bluesky.js';
import { getLatestActivity } from '$lib/api/strava.js';

// Disable prerendering for live API data
export const prerender = false;

/** @type {import('./$types').PageServerLoad} */
export async function load() {
  // Get content directories
  const directories = getContentDirectories();

   // Enhance directories with subpages data
   const enhancedDirectories = directories.map(directory => {
    // Get content from this directory
    const directoryContent = getContentByDirectory(directory.name);
    
    // Extract pages as subpages
    const subpages = directoryContent.map((content) => ({
      title: content.metadata.title,
      url: content.url
    }));
    
    // Return enhanced directory object
    return {
      ...directory,
      subpages
    };
  });
  
  // Find content in the root directory
  const rootContent = getContentByDirectory('root');
  
  // Fetch live API data
  const githubUsername = import.meta.env.GITHUB_USERNAME || 'octocat';
  const githubRepoOwner = import.meta.env.GITHUB_REPO_OWNER || 'octocat';
  const githubRepoName = import.meta.env.GITHUB_REPO_NAME || 'Hello-World';
  const blueskyHandle = import.meta.env.BLUESKY_HANDLE || '';

  // Fetch all API data in parallel
  const [githubContributions, githubRepo, spotifyTrack, blueskyPost, stravaActivity] = await Promise.all([
    getGitHubContributions(githubUsername).catch(() => null),
    getGitHubRepo(githubRepoOwner, githubRepoName).catch(() => null),
    getCurrentlyPlaying().catch(() => null),
    blueskyHandle ? getLatestPost(blueskyHandle).catch(() => null) : Promise.resolve(null),
    getLatestActivity().catch(() => null)
  ]);
  
  // Extract name from site config
  const siteName = siteConfig.site.name || siteConfig.site.author || 'Your Name';
  const nameParts = siteName.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';

  return {
    directories: enhancedDirectories,
    rootContent,
    siteConfig,
    // Site info
    firstName,
    lastName,
    profileImage: siteConfig.site.profileImage || null,
    // API data
    githubContributions,
    githubRepo,
    spotifyTrack,
    blueskyPost,
    stravaActivity
  };
}