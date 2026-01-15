<script>
	let { data } = $props();
	let siteConfig = $derived(data.siteConfig ?? {});
	let site = $derived(siteConfig.site ?? {});
	let contact = $derived(siteConfig.contact ?? {});
	let address = $derived(contact.address ?? {});
	let social = $derived(siteConfig.social ?? {});
	let seo = $derived(siteConfig.seo ?? {});
	let navbar = $derived(siteConfig.navbar ?? {});
	let navItems = $derived(navbar.defaultNavItems ?? []);

	let siteName = $derived(site.name || 'BOLD BRUTAL DESIGN BENTO');
	let siteTitle = $derived(navbar.siteTitle || siteName);
	let siteDescription = $derived(
		site.description || 'Designer portfolio in a brutalist bento layout'
	);
	let heroWords = $derived(siteName.split(' ').filter(Boolean));
	let heroFirst = $derived(heroWords[0] || 'BOLD');
	let heroSecond = $derived(heroWords[1] || 'BRUTAL');
	let heroThird = $derived(heroWords[2] || 'DESIGN');
	let heroTail = $derived(heroWords.slice(3).join(' '));
	let location = $derived([address.city, address.state, address.country].filter(Boolean).join(', '));
	let contactEmail = $derived(contact.email || contact.supportEmail || contact.privacyEmail);
	let contactPhone = $derived(contact.phone);
	let contactUrl = $derived(contactEmail ? `mailto:${contactEmail}` : '');
	let socialItems = $derived(
		[
			{ name: 'Instagram', url: social.instagram, icon: '📸' },
			{ name: 'Bluesky', url: social.bluesky, icon: '🦋' },
			{ name: 'LinkedIn', url: social.linkedin, icon: '💼' },
			{ name: 'GitHub', url: social.github, icon: '💻' },
			{ name: 'YouTube', url: social.youtube, icon: '▶' }
		].filter((item) => item.url)
	);
	let services = $derived([
		{
			name: 'Brand Identity',
			offering: 'Strategy, naming, visual system, and brand guidelines.',
			price: 'Starting at $6,000'
		},
		{
			name: 'Web Design',
			offering: 'UX, UI, and responsive design system for product or marketing.',
			price: 'Starting at $4,500'
		},
		{
			name: 'Print Design',
			offering: 'Posters, packaging, and physical collateral with brutal impact.',
			price: 'Starting at $2,500'
		},
		{
			name: 'Art Direction',
			offering: 'Creative direction for campaigns, shoots, and launch systems.',
			price: 'Starting at $3,500'
		},
		{
			name: 'Motion Design',
			offering: 'Title sequences, social motion, and brand animation systems.',
			price: 'Starting at $2,800'
		},
		{
			name: 'Digital Campaigns',
			offering: 'Launch pages, banner systems, and paid social kits.',
			price: 'Starting at $3,200'
		},
		{
			name: 'Packaging Systems',
			offering: 'Structural and visual packaging for product families.',
			price: 'Starting at $4,000'
		},
		{
			name: 'Editorial Design',
			offering: 'Lookbooks, reports, and typographic layouts.',
			price: 'Starting at $2,200'
		}
	]);
	/** @type {{ name: string; offering: string; price: string } | null} */
	let activeService = $state(null);
	let clients = $derived([
		{
			name: 'NIKE',
			breadcrumb: 'Brand system → Retail rollout → Campaign toolkit',
			description: 'Rebuilt the retail brand system with high-contrast brutality and rigid grid logic.',
			images: ['Nike lookbook', 'Nike retail kit', 'Nike motion set'],
			story: [
				'For Brandon Webb Design, this project focused on stripping away the noise and building a system that could scale across retail, digital, and in-store moments.',
				'We defined a typographic backbone and a cut-through color cadence, then built a toolkit that let internal teams move fast without losing cohesion.',
				'The final system balanced raw impact with disciplined structure, keeping every activation unmistakably NIKE.'
			]
		},
		{
			name: 'ADIDAS',
			breadcrumb: 'Identity refresh → Product launch → Social assets',
			description: 'Refined the identity system for a product launch with a bold, modular layout.',
			images: ['Adidas launch key art', 'Adidas social pack', 'Adidas retail signage'],
			story: [
				'Brandon Webb Design led the identity refresh by tightening the grid and pushing the contrast between dark surfaces and electric accents.',
				'We built a motion-first toolkit that translated seamlessly from social to retail, maintaining a consistent visual rhythm.',
				'The work delivered a launch system that felt ruthless, iconic, and ready for high-volume rollout.'
			]
		},
		{
			name: 'SPOTIFY',
			breadcrumb: 'Playlist branding → Motion kit → Out-of-home',
			description: 'Defined playlist branding with a brutalist motion kit and high-contrast typographic system.',
			images: ['Spotify playlist tiles', 'Spotify motion frames', 'Spotify OOH posters'],
			story: [
				'We created a typographic language that allowed playlists to feel like sub-brands without losing the parent identity.',
				'Brandon Webb Design emphasized raw, tactile type and heavy blocks of color to keep each playlist loud and legible.',
				'Motion templates extended the system into digital screens and out-of-home placements with minimal friction.'
			]
		},
		{
			name: 'AIRBNB',
			breadcrumb: 'Experience design → Host toolkit → City guides',
			description: 'Crafted an experience toolkit for hosts with rugged typography and modular layout logic.',
			images: ['Airbnb host kit', 'Airbnb city guide', 'Airbnb digital banner'],
			story: [
				'This was about translating hospitality into a bold visual system without losing warmth.',
				'Brandon Webb Design created a modular kit that hosts could adapt quickly, anchored by a brutalist grid and stark typography.',
				'City guides and onboarding assets aligned under the same system, giving every touchpoint a cohesive edge.'
			]
		},
		{
			name: 'UBER',
			breadcrumb: 'Fleet branding → App visuals → In-car touchpoints',
			description: 'Delivered fleet branding and digital touchpoints with rigid hierarchy and bold motion cues.',
			images: ['Uber fleet livery', 'Uber app UI', 'Uber in-car placards'],
			story: [
				'We focused on creating a system that felt instantly recognizable at speed—on streets, in-app, and in-car.',
				'Brandon Webb Design refined the hierarchy to prioritize legibility, while keeping the visual language aggressive and direct.',
				'The final rollout unified physical and digital assets under one brutalist toolkit.'
			]
		}
	]);
	/** @type {{ name: string; breadcrumb: string; description: string; images: string[]; story: string[] } | null} */
	let activeClient = $state(null);
	/** @param {KeyboardEvent} event */
	const closeOnKey = (event) => {
		if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
			activeService = null;
			activeClient = null;
		}
	};
	let currentYear = new Date().getFullYear();
</script>

<svelte:head>
	<title>{seo.defaultTitle || siteName}</title>
	<meta name="description" content={seo.defaultDescription || siteDescription} />
</svelte:head>

<div class="bento-container">
	<!-- Hero Card -->
	<div class="bento-card hero-card">
		<div class="hero-top">
			<div class="hero-logo">{siteTitle}</div>
			{#if navItems.length}
				<nav class="hero-nav">
					{#each navItems as item}
						<a href={item.url}>{item.title}</a>
					{/each}
				</nav>
			{/if}
		</div>
		<div class="hero-content">
			<h1>
				<span class="red">{heroFirst}</span>
				<span class="yellow">{heroSecond}</span>
				<span class="blue">{heroThird}</span>
			</h1>
			<p class="hero-subtitle">
				{#if heroTail}{heroTail}. {/if}{siteDescription}
			</p>
		</div>
	</div>

	<!-- Info Cards -->
	<div class="bento-card info-card">
		<div class="card-content">
			<div class="info-label">Location</div>
			<div class="info-value">{location || 'REMOTE'}</div>
		</div>
	</div>

	<div class="bento-card info-card">
		<div class="card-content">
			<div class="info-label">Author</div>
			<div class="info-value">{site.author || siteName}</div>
		</div>
	</div>

	<div class="bento-card info-card">
		<div class="card-content">
			<div class="info-label">Status</div>
			<div class="info-value">OPEN</div>
		</div>
	</div>

	<!-- Work Cards -->
	<div class="bento-card work-card">
		<div class="work-preview">
			<span class="work-number">01</span>
			⚡
		</div>
		<div class="work-info">
			<h3>VOLT ENERGY</h3>
			<p>Brand Identity / Packaging</p>
		</div>
	</div>

	<div class="bento-card work-card">
		<div class="work-preview">
			<span class="work-number">02</span>
			🎭
		</div>
		<div class="work-info">
			<h3>THEATER HAUS</h3>
			<p>Visual Identity / Print</p>
		</div>
	</div>

	<div class="bento-card work-card">
		<div class="work-preview">
			<span class="work-number">03</span>
			🏗️
		</div>
		<div class="work-info">
			<h3>CONCRETE CO</h3>
			<p>Website / Digital</p>
		</div>
	</div>

	<!-- Services Card -->
	<div class="bento-card services-card">
		<div class="card-content">
			<h3>Services</h3>
			<div class="services-list">
				{#each services as service}
					<button
						class="service-item"
						type="button"
						onclick={() => (activeService = service)}
					>
						<span class="service-name">{service.name}</span>
						<span class="service-arrow">→</span>
					</button>
				{/each}
			</div>
		</div>
	</div>

	<!-- Stats Row -->
	<div class="bento-card stats-row">
		<div class="stat-item">
			<div class="stat-number">150+</div>
			<div class="stat-label">Projects</div>
		</div>
		<div class="stat-item">
			<div class="stat-number">7</div>
			<div class="stat-label">Years</div>
		</div>
		<div class="stat-item">
			<div class="stat-number">30+</div>
			<div class="stat-label">Awards</div>
		</div>
		<div class="stat-item">
			<div class="stat-number">∞</div>
			<div class="stat-label">Coffee</div>
		</div>
	</div>

	<!-- Skills Card -->
	<div class="bento-card skills-card">
		<div class="card-content">
			<h3>Expertise</h3>
			<div class="skill-bars">
				<div class="skill-bar">
					<span class="skill-label">Branding</span>
					<div class="bar-container"><div class="bar-fill"></div></div>
				</div>
				<div class="skill-bar">
					<span class="skill-label">Web Design</span>
					<div class="bar-container"><div class="bar-fill"></div></div>
				</div>
				<div class="skill-bar">
					<span class="skill-label">Typography</span>
					<div class="bar-container"><div class="bar-fill"></div></div>
				</div>
				<div class="skill-bar">
					<span class="skill-label">Motion</span>
					<div class="bar-container"><div class="bar-fill"></div></div>
				</div>
			</div>
		</div>
	</div>

	<!-- Clients Card -->
	<div class="bento-card clients-card">
		<div class="card-content">
			<h3>Clients</h3>
			<div class="clients-list">
				{#each clients as client}
					<button class="client-item" type="button" onclick={() => (activeClient = client)}>
						{client.name}
					</button>
				{/each}
			</div>
		</div>
	</div>

	<!-- Social Cards -->
	{#if socialItems.length}
		{#each socialItems as item}
			<a class="bento-card social-mini-card" href={item.url} rel="noreferrer" target="_blank">
				<div class="card-content social-item">
					<div class="social-icon">{item.icon}</div>
					<div class="social-name">{item.name}</div>
				</div>
			</a>
		{/each}
	{:else}
		<div class="bento-card social-mini-card">
			<div class="card-content social-item">
				<div class="social-icon">💬</div>
				<div class="social-name">Social links</div>
			</div>
		</div>
	{/if}

	<!-- Footer -->
	<div class="bento-card footer">
		<div class="footer-logo">{siteTitle}</div>
		<div class="footer-text">© {currentYear} / {siteName}</div>
	</div>
</div>

{#if activeService}
	<div
		class="modal-overlay"
		role="button"
		aria-label="Close modal"
		tabindex="0"
		onclick={() => (activeService = null)}
		onkeydown={closeOnKey}
	>
		<div
			class="modal-card"
			role="dialog"
			aria-modal="true"
			tabindex="0"
			onclick={(event) => event.stopPropagation()}
			onkeydown={(event) => event.stopPropagation()}
		>
			<button class="modal-close" type="button" aria-label="Close" onclick={() => (activeService = null)}>
				×
			</button>
			<div class="modal-content">
				<div class="modal-label">Service</div>
				<h3 class="modal-title">{activeService.name}</h3>
				<div class="modal-section">
					<div class="modal-heading">Offering</div>
					<p>{activeService.offering}</p>
				</div>
				<div class="modal-section">
					<div class="modal-heading">Price</div>
					<p>{activeService.price}</p>
				</div>
				{#if contactEmail}
					<a class="contact-btn modal-cta" href={`mailto:${contactEmail}`}>
						Contact → {contactEmail}
					</a>
				{:else}
					<button class="contact-btn modal-cta" type="button">
						Contact →
					</button>
				{/if}
			</div>
		</div>
	</div>
{/if}

{#if activeClient}
	<div
		class="modal-overlay"
		role="button"
		aria-label="Close modal"
		tabindex="0"
		onclick={() => (activeClient = null)}
		onkeydown={closeOnKey}
	>
		<div
			class="modal-card"
			role="dialog"
			aria-modal="true"
			tabindex="0"
			onclick={(event) => event.stopPropagation()}
			onkeydown={(event) => event.stopPropagation()}
		>
			<button class="modal-close" type="button" aria-label="Close" onclick={() => (activeClient = null)}>
				×
			</button>
			<div class="modal-content">
				<div class="modal-label">Client</div>
				<h3 class="modal-title">{activeClient.name}</h3>
				<p class="modal-description">{activeClient.description}</p>
				<div class="modal-image-grid">
					{#each activeClient.images as image}
						<div class="modal-image" aria-hidden="true">
							<span>{image}</span>
						</div>
					{/each}
				</div>
				<div class="modal-section">
					<div class="modal-heading">Project path</div>
					<p>{activeClient.breadcrumb}</p>
				</div>
				<div class="modal-section">
					<div class="modal-heading">Project story</div>
					<div class="modal-story">
						{#each activeClient.story as paragraph}
							<p>{paragraph}</p>
						{/each}
					</div>
				</div>
				{#if contactEmail}
					<a class="contact-btn modal-cta" href={`mailto:${contactEmail}`}>
						Contact → {contactEmail}
					</a>
				{:else}
					<button class="contact-btn modal-cta" type="button">
						Contact →
					</button>
				{/if}
			</div>
		</div>
	</div>
{/if}

<style>
	.bento-container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 1rem;
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		gap: 0.5rem;
		background: var(--color-background);
		color: var(--color-foreground);
	}

	.bento-card {
		background: var(--color-card);
		border: 3px solid var(--color-border);
		position: relative;
		overflow: hidden;
		transition: all 0.2s ease;
	}

	.bento-card:hover {
		transform: translate(-4px, -4px);
		box-shadow: 8px 8px 0 var(--color-border);
	}

	.card-content {
		padding: 1.5rem;
	}

	/* Hero Card */
	.hero-card {
		grid-column: span 12;
		min-height: 450px;
		background: var(--color-border);
		color: #ffffff;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.hero-card:hover {
		transform: none;
		box-shadow: none;
	}

	.hero-top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		padding: 2rem;
	}

	.hero-logo {
		font-size: 2rem;
		letter-spacing: 4px;
		border: 2px solid #ffffff;
		padding: 0.5rem 1rem;
	}

	.hero-nav {
		display: flex;
		gap: 2rem;
	}

	.hero-nav a {
		color: #ffffff;
		text-decoration: none;
		font-size: 0.85rem;
		text-transform: uppercase;
		letter-spacing: 2px;
		padding-bottom: 2px;
		border-bottom: 2px solid transparent;
		transition: border-color 0.2s;
	}

	.hero-nav a:hover {
		border-color: var(--color-primary);
	}

	.hero-content {
		padding: 2rem;
	}

	.hero-content h1 {
		font-size: 12rem;
		line-height: 0.85;
		letter-spacing: -4px;
	}

	.hero-content h1 .red {
		color: var(--color-primary);
	}

	.hero-content h1 .yellow {
		color: var(--color-accent);
	}

	.hero-content h1 .blue {
		color: var(--color-secondary);
	}

	.hero-subtitle {
		font-size: 1.2rem;
		margin-top: 2rem;
		max-width: 600px;
		line-height: 1.6;
	}

	/* Info Card */
	.info-card {
		grid-column: span 4;
		background: var(--color-accent);
	}

	.info-card:hover {
		box-shadow: 8px 8px 0 var(--color-border);
	}

	.info-label {
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 2px;
		margin-bottom: 0.5rem;
		opacity: 0.6;
	}

	.info-value {
		font-size: 2.5rem;
		letter-spacing: 2px;
	}

	/* Work Cards */
	.work-card {
		grid-column: span 4;
		cursor: pointer;
		min-height: 350px;
		display: flex;
		flex-direction: column;
	}

	.work-card:nth-of-type(4):hover {
		box-shadow: 8px 8px 0 var(--color-primary);
	}

	.work-card:nth-of-type(5):hover {
		box-shadow: 8px 8px 0 var(--color-secondary);
	}

	.work-card:nth-of-type(6):hover {
		box-shadow: 8px 8px 0 var(--color-accent);
	}

	.work-preview {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 8rem;
		border-bottom: 3px solid var(--color-border);
		position: relative;
	}

	.work-card:nth-of-type(4) .work-preview {
		background: var(--color-primary);
		color: #ffffff;
	}

	.work-card:nth-of-type(5) .work-preview {
		background: var(--color-secondary);
		color: #ffffff;
	}

	.work-card:nth-of-type(6) .work-preview {
		background: var(--color-accent);
	}

	.work-number {
		position: absolute;
		top: 1rem;
		left: 1rem;
		font-size: 3rem;
	}

	.work-info {
		padding: 1.5rem;
	}

	.work-info h3 {
		font-size: 2rem;
		letter-spacing: 2px;
		margin-bottom: 0.5rem;
	}

	.work-info p {
		font-size: 0.85rem;
	}

	/* Services Card */
	.services-card {
		grid-column: span 12;
	}

	.services-card h3 {
		font-size: 2rem;
		letter-spacing: 2px;
		margin-bottom: 1.5rem;
	}

	.services-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.service-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem;
		border: 2px solid var(--color-border);
		cursor: pointer;
		transition: all 0.2s;
		background: transparent;
		width: 100%;
		text-align: left;
	}

	.service-item:hover {
		background: var(--color-border);
		color: #ffffff;
		padding-left: 1.5rem;
	}

	.service-name {
		font-size: 0.9rem;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.service-arrow {
		font-size: 1.2rem;
		transition: transform 0.2s;
	}

	.service-item:hover .service-arrow {
		transform: translateX(8px);
	}

	.contact-btn {
		display: inline-block;
		padding: 1rem 2rem;
		background: var(--color-primary);
		color: #ffffff;
		text-decoration: none;
		font-size: 0.9rem;
		text-transform: uppercase;
		letter-spacing: 2px;
		border: none;
		cursor: pointer;
		transition: all 0.2s;
	}

	.contact-btn:hover {
		background: #ffffff;
		color: var(--color-border);
	}

	/* Stats Row */
	.stats-row {
		grid-column: span 12;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		border: 3px solid var(--color-border);
	}

	.stats-row:hover {
		box-shadow: 8px 8px 0 var(--color-border);
	}

	.stat-item {
		padding: 2rem;
		text-align: center;
		border-right: 3px solid var(--color-border);
		transition: background 0.2s;
	}

	.stat-item:last-child {
		border-right: none;
	}

	.stat-item:hover {
		background: var(--color-accent);
	}

	.stat-number {
		font-size: 4rem;
		letter-spacing: 2px;
	}

	.stat-label {
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 2px;
	}

	/* Skills Card */
	.skills-card {
		grid-column: span 4;
	}

	.skills-card h3 {
		font-size: 2rem;
		letter-spacing: 2px;
		margin-bottom: 1.5rem;
	}

	.skill-bars {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.skill-bar {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.skill-label {
		font-size: 0.8rem;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.bar-container {
		height: 20px;
		background: var(--color-background);
		border: 2px solid var(--color-border);
		position: relative;
		overflow: hidden;
	}

	.bar-fill {
		height: 100%;
		background: var(--color-border);
		transition: width 1s ease;
	}

	.skill-bar:nth-child(1) .bar-fill {
		width: 95%;
	}

	.skill-bar:nth-child(2) .bar-fill {
		width: 90%;
	}

	.skill-bar:nth-child(3) .bar-fill {
		width: 85%;
	}

	.skill-bar:nth-child(4) .bar-fill {
		width: 88%;
	}

	/* Clients Card */
	.clients-card {
		grid-column: span 4;
		background: var(--color-secondary);
		color: #ffffff;
	}

	.clients-card:hover {
		box-shadow: 8px 8px 0 var(--color-border);
	}

	.clients-card h3 {
		font-size: 2rem;
		letter-spacing: 2px;
		margin-bottom: 1.5rem;
	}

	.clients-list {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.client-item {
		font-size: 0.9rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.3);
		background: transparent;
		border-left: none;
		border-right: none;
		border-top: none;
		text-align: left;
		color: inherit;
		font-family: inherit;
		cursor: pointer;
		position: relative;
		padding-right: 1.5rem;
	}

	.client-item:hover {
		color: #ffffff;
		background: rgba(255, 255, 255, 0.12);
		padding-left: 0.5rem;
	}

	.client-item::after {
		content: '→';
		position: absolute;
		right: 0;
		top: 0;
		opacity: 0;
		transform: translateX(-4px);
		transition: all 0.2s ease;
	}

	.client-item:hover::after {
		opacity: 1;
		transform: translateX(0);
	}

	.client-item:last-child {
		border-bottom: none;
	}

	/* Social Cards */
	.social-mini-card {
		grid-column: span 2;
	}

	.social-mini-card .card-content {
		padding: 0.75rem;
	}

	.social-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		min-height: 90px;
		text-align: center;
		text-decoration: none;
		color: inherit;
	}

	.social-mini-card:hover .social-item {
		background: var(--color-border);
		color: #ffffff;
	}

	.social-icon {
		font-size: 1.5rem;
		margin-bottom: 0.25rem;
	}

	.social-name {
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	/* Footer */
	.footer {
		grid-column: span 12;
		padding: 2rem;
		background: var(--color-border);
		color: #ffffff;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border: 3px solid var(--color-border);
	}

	.footer:hover {
		transform: none;
		box-shadow: none;
	}

	.footer-logo {
		font-size: 1.5rem;
		letter-spacing: 3px;
	}

	.footer-text {
		font-size: 0.8rem;
		opacity: 0.6;
	}

	/* Modal */
	.modal-overlay {
		position: fixed;
		inset: 0;
		background: rgba(10, 10, 10, 0.7);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		z-index: 50;
	}

	.modal-card {
		background: var(--color-card);
		border: 3px solid var(--color-border);
		box-shadow: 10px 10px 0 var(--color-border);
		width: min(820px, 100%);
		position: relative;
	}

	.modal-content {
		padding: 2rem;
	}

	.modal-description {
		font-size: 1rem;
		margin-bottom: 1.5rem;
	}

	.modal-image-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
		gap: 0.75rem;
		margin-bottom: 1.5rem;
	}

	.modal-image {
		height: 160px;
		border: 3px solid var(--color-border);
		background:
			linear-gradient(135deg, rgba(10, 10, 10, 0.85), rgba(10, 10, 10, 0.2)),
			repeating-linear-gradient(
				-45deg,
				transparent,
				transparent 12px,
				rgba(255, 255, 255, 0.08) 12px,
				rgba(255, 255, 255, 0.08) 24px
			);
		display: flex;
		align-items: center;
		justify-content: center;
		color: #ffffff;
		text-transform: uppercase;
		letter-spacing: 1px;
		font-size: 0.7rem;
		padding: 0.5rem;
	}

	.modal-close {
		position: absolute;
		top: 0.75rem;
		right: 0.75rem;
		background: transparent;
		border: 2px solid var(--color-border);
		width: 2.25rem;
		height: 2.25rem;
		font-size: 1.5rem;
		line-height: 1;
		cursor: pointer;
	}

	.modal-label {
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 2px;
		opacity: 0.6;
		margin-bottom: 0.5rem;
	}

	.modal-title {
		font-size: 2.5rem;
		letter-spacing: 2px;
		margin-bottom: 1.5rem;
	}

	.modal-section {
		margin-bottom: 1.25rem;
	}

	.modal-heading {
		font-size: 0.85rem;
		text-transform: uppercase;
		letter-spacing: 1px;
		margin-bottom: 0.5rem;
	}

	.modal-story {
		display: grid;
		gap: 0.75rem;
	}

	.modal-cta {
		margin-top: 0.5rem;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
	}

	@media (max-width: 1024px) {
		.bento-container {
			grid-template-columns: repeat(6, 1fr);
		}

		.hero-card,
		.stats-row,
		.footer {
			grid-column: span 6;
		}

		.hero-content h1 {
			font-size: 6rem;
		}

		.info-card,
		.work-card,
		.skills-card,
		.clients-card,
		.social-mini-card {
			grid-column: span 3;
		}

		.services-card {
			grid-column: span 6;
		}

		.stats-row {
			grid-template-columns: repeat(2, 1fr);
		}

		.stat-item:nth-child(2) {
			border-right: none;
		}
	}

	@media (max-width: 768px) {
		.bento-container {
			grid-template-columns: 1fr;
		}

		.bento-card {
			grid-column: span 1 !important;
		}

		.hero-content h1 {
			font-size: 4rem;
		}

		.hero-nav {
			display: none;
		}

		.stats-row {
			grid-template-columns: 1fr;
		}

		.stat-item {
			border-right: none;
			border-bottom: 3px solid var(--color-border);
		}

		.stat-item:last-child {
			border-bottom: none;
		}
	}
</style>
