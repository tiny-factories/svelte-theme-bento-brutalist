/**
 * Spotify API utilities
 * Requires: SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET environment variables
 * 
 * Note: Spotify requires OAuth flow. For server-side, you'll need to:
 * 1. Get an access token using client credentials flow
 * 2. Or use a refresh token from a user authorization
 */

let accessToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
	const clientId = import.meta.env.SPOTIFY_CLIENT_ID;
	const clientSecret = import.meta.env.SPOTIFY_CLIENT_SECRET;
	const refreshToken = import.meta.env.SPOTIFY_REFRESH_TOKEN;

	if (!clientId || !clientSecret) {
		console.warn('Spotify credentials not set');
		return null;
	}

	// If we have a valid token, return it
	if (accessToken && Date.now() < tokenExpiry) {
		return accessToken;
	}

	try {
		// Use refresh token if available, otherwise use client credentials
		let response;
		if (refreshToken) {
			// Refresh token flow (for user's currently playing track)
			response = await fetch('https://accounts.spotify.com/api/token', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
					Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`
				},
				body: new URLSearchParams({
					grant_type: 'refresh_token',
					refresh_token: refreshToken
				})
			});
		} else {
			// Client credentials flow (for public data only)
			response = await fetch('https://accounts.spotify.com/api/token', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
					Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`
				},
				body: new URLSearchParams({
					grant_type: 'client_credentials'
				})
			});
		}

		if (!response.ok) throw new Error('Spotify token error');

		const data = await response.json();
		accessToken = data.access_token;
		tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000; // 1 min buffer

		return accessToken;
	} catch (error) {
		console.error('Spotify token error:', error);
		return null;
	}
}

export async function getCurrentlyPlaying() {
	const token = await getAccessToken();
	if (!token) return null;

	try {
		const response = await fetch('https://api.spotify.com/v1/me/player/currently-playing', {
			headers: {
				Authorization: `Bearer ${token}`
			}
		});

		if (response.status === 204) {
			// No track currently playing
			return null;
		}

		if (!response.ok) throw new Error('Spotify API error');

		const data = await response.json();
		
		return {
			track: data.item.name,
			artist: data.item.artists.map(a => a.name).join(', '),
			album: data.item.album.name,
			albumArt: data.item.album.images[0]?.url,
			progress: data.progress_ms,
			duration: data.item.duration_ms,
			isPlaying: data.is_playing,
			url: data.item.external_urls.spotify
		};
	} catch (error) {
		console.error('Spotify API error:', error);
		return null;
	}
}
