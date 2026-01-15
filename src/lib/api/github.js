/**
 * GitHub API utilities
 * Requires: GITHUB_TOKEN environment variable
 */

export async function getGitHubContributions(username) {
	const token = import.meta.env.GITHUB_TOKEN;
	if (!token) {
		console.warn('GITHUB_TOKEN not set');
		return null;
	}

	try {
		// Get user contributions (this is a simplified version)
		// For a full implementation, you'd need to use GitHub's GraphQL API
		const response = await fetch(`https://api.github.com/users/${username}`, {
			headers: {
				Authorization: `token ${token}`,
				Accept: 'application/vnd.github.v3+json'
			}
		});

		if (!response.ok) throw new Error('GitHub API error');

		const user = await response.json();
		
		// Generate mock contribution grid (replace with real GraphQL query)
		const contributions = generateMockContributions();
		
		return {
			username: user.login,
			contributions: contributions,
			totalContributions: contributions.filter(c => c.level > 0).length * 3
		};
	} catch (error) {
		console.error('GitHub API error:', error);
		return null;
	}
}

export async function getGitHubRepo(owner, repo) {
	const token = import.meta.env.GITHUB_TOKEN;
	if (!token) {
		console.warn('GITHUB_TOKEN not set');
		return null;
	}

	try {
		const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
			headers: {
				Authorization: `token ${token}`,
				Accept: 'application/vnd.github.v3+json'
			}
		});

		if (!response.ok) throw new Error('GitHub API error');

		const data = await response.json();
		
		return {
			name: data.name,
			description: data.description,
			stars: data.stargazers_count,
			forks: data.forks_count,
			openIssues: data.open_issues_count,
			url: data.html_url
		};
	} catch (error) {
		console.error('GitHub API error:', error);
		return null;
	}
}

function generateMockContributions() {
	// Generate 56 days of contributions (8 weeks × 7 days)
	const contributions = [];
	for (let i = 0; i < 56; i++) {
		contributions.push({
			date: new Date(Date.now() - (55 - i) * 24 * 60 * 60 * 1000),
			level: Math.floor(Math.random() * 5) // 0-4 intensity levels
		});
	}
	return contributions;
}
