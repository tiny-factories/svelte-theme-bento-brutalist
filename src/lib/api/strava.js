/**
 * Strava API utilities
 * Requires: STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, and STRAVA_REFRESH_TOKEN
 */

let accessToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
	const clientId = import.meta.env.STRAVA_CLIENT_ID;
	const clientSecret = import.meta.env.STRAVA_CLIENT_SECRET;
	const refreshToken = import.meta.env.STRAVA_REFRESH_TOKEN;

	if (!clientId || !clientSecret || !refreshToken) {
		console.warn('Strava credentials not set');
		return null;
	}

	// If we have a valid token, return it
	if (accessToken && Date.now() < tokenExpiry) {
		return accessToken;
	}

	try {
		const response = await fetch('https://www.strava.com/oauth/token', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				client_id: clientId,
				client_secret: clientSecret,
				refresh_token: refreshToken,
				grant_type: 'refresh_token'
			})
		});

		if (!response.ok) throw new Error('Strava token error');

		const data = await response.json();
		accessToken = data.access_token;
		tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000; // 1 min buffer

		return accessToken;
	} catch (error) {
		console.error('Strava token error:', error);
		return null;
	}
}

export async function getLatestActivity() {
	const token = await getAccessToken();
	if (!token) return null;

	try {
		const response = await fetch('https://www.strava.com/api/v3/athlete/activities?per_page=1', {
			headers: {
				Authorization: `Bearer ${token}`
			}
		});

		if (!response.ok) throw new Error('Strava API error');

		const activities = await response.json();
		
		if (!activities || activities.length === 0) {
			return null;
		}

		const activity = activities[0];
		
		// Get detailed activity info including map
		const detailResponse = await fetch(`https://www.strava.com/api/v3/activities/${activity.id}`, {
			headers: {
				Authorization: `Bearer ${token}`
			}
		});

		const detail = await detailResponse.json();

		// Convert distance from meters to km
		const distanceKm = (activity.distance / 1000).toFixed(1);
		
		// Format time
		const totalSeconds = activity.moving_time;
		const minutes = Math.floor(totalSeconds / 60);
		const seconds = totalSeconds % 60;
		const timeFormatted = `${minutes}:${seconds.toString().padStart(2, '0')}`;
		
		// Calculate pace (min/km)
		const paceSeconds = Math.round(totalSeconds / (activity.distance / 1000));
		const paceMinutes = Math.floor(paceSeconds / 60);
		const paceSecs = paceSeconds % 60;
		const paceFormatted = `${paceMinutes}:${paceSecs.toString().padStart(2, '0')}`;

		return {
			name: activity.name,
			type: activity.type,
			distance: distanceKm,
			time: timeFormatted,
			pace: paceFormatted,
			elevation: activity.total_elevation_gain,
			mapPolyline: detail.map?.polyline,
			startDate: activity.start_date,
			url: `https://www.strava.com/activities/${activity.id}`
		};
	} catch (error) {
		console.error('Strava API error:', error);
		return null;
	}
}
