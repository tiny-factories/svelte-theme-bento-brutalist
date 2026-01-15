/**
 * Bluesky API utilities
 * Requires: BLUESKY_HANDLE and BLUESKY_PASSWORD environment variables
 * 
 * Note: Bluesky uses ATProto. You'll need to authenticate and get a session.
 */

let session = null;

async function getBlueskySession() {
	const handle = import.meta.env.BLUESKY_HANDLE;
	const password = import.meta.env.BLUESKY_PASSWORD;

	if (!handle || !password) {
		console.warn('Bluesky credentials not set');
		return null;
	}

	// If we have a valid session, return it
	if (session) {
		return session;
	}

	try {
		// Get the DID (decentralized identifier) for the handle
		const resolveResponse = await fetch(`https://bsky.social/xrpc/com.atproto.identity.resolveHandle?handle=${handle}`);
		if (!resolveResponse.ok) throw new Error('Failed to resolve handle');
		
		const { did } = await resolveResponse.json();

		// Create session
		const sessionResponse = await fetch('https://bsky.social/xrpc/com.atproto.server.createSession', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				identifier: handle,
				password: password
			})
		});

		if (!sessionResponse.ok) throw new Error('Bluesky auth error');

		session = await sessionResponse.json();
		return session;
	} catch (error) {
		console.error('Bluesky auth error:', error);
		return null;
	}
}

export async function getLatestPost(handle) {
	const auth = await getBlueskySession();
	if (!auth) return null;

	try {
		// Get author feed
		const response = await fetch(
			`https://bsky.social/xrpc/app.bsky.feed.getAuthorFeed?actor=${handle}&limit=1`,
			{
				headers: {
					Authorization: `Bearer ${auth.accessJwt}`
				}
			}
		);

		if (!response.ok) throw new Error('Bluesky API error');

		const data = await response.json();
		
		if (!data.feed || data.feed.length === 0) {
			return null;
		}

		const post = data.feed[0].post;
		
		return {
			text: post.record.text,
			author: post.author.displayName || post.author.handle,
			handle: post.author.handle,
			avatar: post.author.avatar,
			createdAt: post.record.createdAt,
			replyCount: post.replyCount || 0,
			repostCount: post.repostCount || 0,
			likeCount: post.likeCount || 0,
			uri: post.uri
		};
	} catch (error) {
		console.error('Bluesky API error:', error);
		return null;
	}
}
