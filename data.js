/* ============================================================
   ALL CONTENT IS HERE. Edit this file to change the website.
   A film needs three files in work/:  id.mp4  id-loop.mp4  id.jpg
   ============================================================ */
const FILMS = {
  footballs: { name: 'Hero kick', who: 'Product film' },
  lamp: { name: 'Night drive', who: 'Product film', z: '1.28 50% 52%' },
  oil: { name: 'Cold start', who: 'Product film', z: '1.28 50% 52%' },
  air: { name: '1976 vs 2026', who: '2D explainer', z: '1.15 50% 100%' },
  s22: { name: 'Burgundy', who: 'Phone reel' },
  toast: { name: 'Boring toast', who: 'Product reel' },
  buildzap: { name: 'Sand in 30 minutes', who: 'Presenter reel', z: '1.15 50% 100%' },
  ps5: { name: 'Level up', who: 'Product film' },
  switch2: { name: 'Game on', who: 'Product film' },
  victus: { name: 'Neon desk', who: 'Product film' },
  omnibook: { name: 'Flip it', who: 'Product film' },
  macair: { name: 'Strikingly thin', who: 'Product film' },
  macneo: { name: 'Except the price', who: 'Offer reel' },
  applefest: { name: 'Seven in twenty', who: 'Offer reel' },
  iphoneduo: { name: 'Unfold it', who: 'Phone reel' },
  xiaomi: { name: 'Every nit counts', who: 'Product film' },
  rayban: { name: 'Made to stand out', who: 'Product reel' },
  sunglasses: { name: 'The spotlight', who: 'Fashion reel' },
  note20: { name: 'Mystic bronze', who: 'Phone reel' },
  app: { name: 'The whole store', who: 'App film' },
  bondtite: { name: 'Fast and clear', who: 'Presenter reel', z: '1.15 50% 100%' },
  havells: { name: 'Lights to site', who: 'Presenter reel', z: '1.15 50% 100%' },
  lumax_ny: { name: 'Zero to 2027', who: 'New Year reel', z: '1.28 50% 52%' },
  moscure: { name: 'No buzzing', who: 'Product reel', z: '1.15 50% 100%' },
  o2_film1: { name: 'One good day', who: '2D explainer', z: '1.15 50% 100%' },
  o2_film2: { name: 'Missing one thing', who: '2D explainer', z: '1.15 50% 100%' },
  o2_dust: { name: 'Wipe, repeat', who: '2D explainer', z: '1.15 50% 100%' },
  o2_breath: { name: 'Breathe in', who: '2D explainer', z: '1.15 50% 100%' },
  o2_hold: { name: 'Hold your breath', who: 'Awareness reel', z: '1.15 50% 100%' },
  char00: { name: 'Risk and reward', who: 'Character film', ar: 16 / 9, z: '1.22 0% 100%' },
  char02: { name: 'Banking from anywhere', who: 'Character film', ar: 16 / 9, z: '1.24 50% 90%' },
  char03: { name: 'The family banker', who: 'Character film', ar: 16 / 9, z: '1.22 0% 100%' },
  char04: { name: 'The correct path', who: 'Safety training', ar: 16 / 9 },
  char05: { name: 'Night shift', who: 'Character film', ar: 16 / 9 },
  char07: { name: 'The wake-up call', who: 'Character loop', ar: 1, z: '1.34 50% 45%' },
  char08: { name: 'A day at the office', who: 'Character film', ar: 16 / 9, z: '1.3 10% 55%' },
  expl00: { name: 'Key to the cloud', who: '2D explainer', ar: 16 / 9 },
  expl01: { name: 'A home abroad', who: '2D explainer', ar: 16 / 9, z: '1.3 50% 100%' },
  expl03: { name: 'A round of golf', who: '2D explainer', ar: 16 / 9, z: '1.22 0% 100%' },
  expl04: { name: 'Orders in order', who: 'Software explainer', ar: 16 / 9, z: '1.16 100% 0%' },
  expl05: { name: 'Power to the campus', who: '2D explainer', ar: 16 / 9 },
  expl06: { name: 'Projects on track', who: 'Software explainer', ar: 16 / 9, z: '1.16 0% 0%' },
  expl07: { name: 'Back to business', who: 'Software explainer', ar: 16 / 9 },
  expl08: { name: 'Every ride', who: '2D explainer', ar: 16 / 9 },
  motion00: { name: 'The diamond', who: '2D explainer', ar: 16 / 9 },
  motion01: { name: 'One line', who: 'Line icon film', ar: 16 / 9 },
  motion02: { name: 'Food truck night', who: '2D story', ar: 16 / 9, z: '1.24 0% 100%' },
  motion03: { name: 'Delivered', who: '2D story', ar: 16 / 9, z: '1.22 0% 100%' },
  motion04: { name: 'Off the sofa', who: '2D story', ar: 16 / 9, z: '1.3 50% 100%' },
  motion06: { name: 'Give dreams wings', who: '2D promo', ar: 16 / 9 },
  motion07: { name: 'Out of the box', who: '2D promo', ar: 16 / 9 },
  motion09: { name: 'Local network', who: '2D promo', ar: 16 / 9 },
  motion10: { name: 'Fans who follow', who: '2D story', ar: 16 / 9 },
  motion11: { name: 'Climbing the chart', who: '2D story', ar: 16 / 9, z: '1.24 50% 100%' },
  logo00: { name: 'Falling into place', who: '3D logo reveal', ar: 16 / 9 },
  logo01: { name: 'Letters in motion', who: '2D logo reveal', ar: 1 },
  logo02: { name: 'Out of the dark', who: 'Logo opener', ar: 1 },
  logo03: { name: 'Shield and stripe', who: '2D logo reveal', ar: 16 / 9 },
  mark_anuj: { name: 'Ease in, ease out', who: 'My own logo reveal', ar: 16 / 9 },
  mark_foldwing: { name: 'Foldwing', who: 'Concept logo reveal', ar: 16 / 9 },
  mark_daycup: { name: 'Daycup', who: 'Concept logo reveal', ar: 16 / 9 },
  mark_moonpost: { name: 'Moonpost', who: 'Concept logo reveal', ar: 16 / 9 },
  mark_build: { name: 'Built on a grid', who: 'Logo construction film', ar: 16 / 9 },
  vec_trip: { name: 'Round trip', who: 'Vector film', ar: 16 / 9 },
  vec_lines: { name: 'Five lines', who: 'Vector film', ar: 16 / 9 },
  vec_tiles: { name: 'Quarter turn', who: 'Vector pattern film', ar: 16 / 9 },
  social00: { name: 'Eid greeting', who: 'Festival loop', ar: 1 },
  social05: { name: 'Study abroad', who: 'Social loop', ar: 1, z: '1.14 0% 100%' },
  social06: { name: 'Book an appointment', who: 'Social loop', ar: 1, z: '1.16 100% 40%' },
  social08: { name: 'One year on', who: 'Social loop', ar: 1, z: '1.18 50% 100%' }
};
/* Previews are zoomed a little (z: 'scale x% y%') so corner logos stay out of frame. */
const zoom = id => { const [s, x, y] = (FILMS[id].z || (FILMS[id].ar ? '1 50% 50%' : '1.15 50% 100%')).split(' '); return `transform:scale(${s});transform-origin:${x} ${y}`; };
/* Tall films without a z lose only a thin strip at the top (their brand line), so headlines are never cut at the sides. */
const shape = id => FILMS[id].ar || (FILMS[id].z ? 9 / 16 : .605);
const fit = id => FILMS[id].ar || FILMS[id].z ? zoom(id) : 'object-position:50% 100%';

/* Still designs live in img/design/id.webp ; ar = width / height */
const DESIGNS = {
  'mark-anuj': { name: 'Ease in, ease out', who: 'My own logo', ar: 1.5 },
  'mark-foldwing': { name: 'Foldwing', who: 'Concept logo', ar: 1.5 },
  'mark-daycup': { name: 'Daycup', who: 'Concept logo', ar: 1.5 },
  'mark-moonpost': { name: 'Moonpost', who: 'Concept logo', ar: 1.5 },
  'logo-wall': { name: 'Six marks', who: 'Logo collection', ar: 1024 / 1536 },
  'bonicks-logo': { name: 'Good dog', who: 'Pet treat logo', ar: 1.5 },
  'klofur-tags': { name: 'Stitched', who: 'Fashion wordmark', ar: 1100 / 828 },
  'bonicks-box': { name: 'Treat box', who: 'Packaging', ar: 1.5 },
  'bonicks-dieline': { name: 'Box dieline', who: 'Print-ready packaging', ar: 1100 / 730 },
  'klofur-swing': { name: 'Swing tags', who: 'Fashion branding', ar: 1100 / 786 },
  'klofur-denim': { name: 'Denim label', who: 'Fashion branding', ar: 1.5 },
  'klofur-shirt': { name: 'Neck label', who: 'Fashion branding', ar: 1100 / 1650 },
  'stationery': { name: 'Stationery set', who: 'Print', ar: 950 / 620 },
  'gift-box': { name: 'Gift box', who: 'Packaging', ar: 950 / 620 },
  'paper-bag': { name: 'Paper bag', who: 'Packaging', ar: 950 / 620 },
  'lost-spirit': { name: 'The Lost Spirit', who: 'Book cover', ar: 1100 / 730 },
  'travertine': { name: 'Hot feet outside?', who: 'Product story', ar: 1100 / 1376 },
  'pumpkins': { name: 'Happy Halloween', who: 'Festival post', ar: 1 },
  'outdoors': { name: 'Built for the outdoors', who: 'Outdoor campaign', ar: 1100 / 1376 },
  'boo': { name: 'Boo!', who: 'Festival post', ar: 1 },
  'poolside': { name: 'Years after years', who: 'Outdoor campaign', ar: 1100 / 1376 },
  'shivratri': { name: 'Maha Shivratri', who: 'Festival post', ar: 1 },
  'good-friday': { name: 'Good Friday', who: 'Festival post', ar: 1 },
  'jewellery': { name: 'The finest jewellery', who: 'Jewellery post', ar: 1 },
  'every-piece': { name: 'Every piece tells a story', who: 'Jewellery post', ar: 1 },
  'new-year': { name: 'New Year sale', who: 'Offer post', ar: 1 },
  'new-collection': { name: 'New collection', who: 'Fashion post', ar: 1100 / 1162 }
};

/* The home page shows these one by one, in this order. pick = the film (or the still designs) on that slide.
   Each service opens its own page: slug.html. After adding or renaming one, run: python3 build-pages.py */
const SERVICES = [
  { slug: 'reels', pick: ['rayban'], unit: 'reel', name: 'Reels', line: 'Vertical reels for Instagram, from edit to motion graphics.', bg: '#1f0611', fg: '#fbf8f6',
    intro: 'Vertical films for Instagram: products, phones, offers and festivals. I plan the shots, build the visuals, animate the type and finish the edit with sound.',
    films: ['rayban', 'footballs', 'ps5', 'lamp', 'oil', 'toast', 'omnibook', 'switch2', 'buildzap', 'applefest', 's22', 'victus', 'iphoneduo', 'macair', 'xiaomi', 'sunglasses', 'app', 'macneo', 'note20', 'lumax_ny', 'o2_hold', 'bondtite', 'moscure', 'havells'], images: [] },
  { slug: 'motion-graphics', pick: ['vec_trip'], name: 'Motion graphics', line: 'Type, icons and shapes that carry the message.', bg: '#330b1d', fg: '#fbf8f6',
    intro: 'Type, icons and shapes that carry a voice-over. Built from scripts and creative briefs for corporate and marketing campaigns.',
    films: ['vec_trip', 'vec_lines', 'vec_tiles', 'motion01', 'motion09', 'motion07', 'motion00', 'motion06'], images: [] },
  { slug: '2d-animation', pick: ['motion02'], name: '2D animation', line: 'Stories in flat colour and clean line.', bg: '#f6ece4', fg: '#2b0c18',
    intro: 'Small stories in flat colour and clean line. Places, people and props, designed and animated scene by scene.',
    films: ['motion02', 'motion10', 'motion11', 'motion04', 'motion03'], images: [] },
  { slug: 'explainer-videos', pick: ['air'], name: 'Explainer videos', line: 'Hard ideas made clear in a minute or two.', bg: '#1f0611', fg: '#fbf8f6',
    intro: 'Banking, software, health and the air we breathe. I find the one picture that makes the idea clear, then animate everything around it.',
    films: ['air', 'expl07', 'o2_breath', 'expl00', 'o2_film1', 'expl03', 'expl05', 'o2_dust', 'expl08', 'o2_film2', 'expl06', 'expl01', 'expl04'], images: [] },
  { slug: 'character-animation', pick: ['char00'], name: 'Character animation', line: 'People who act, not just move.', bg: '#3d0a1f', fg: '#fbf8f6',
    intro: 'Batsmen, bankers, engineers and night-shift guards. Walks, gestures and faces that tell the story before the words do.',
    films: ['char00', 'char05', 'char03', 'char07', 'char04', 'char08', 'char02'], images: [] },
  { slug: 'logo-animation', pick: ['mark_foldwing'], name: 'Logo animation', line: 'Logos with an entrance of their own.', bg: '#f3ddd4', fg: '#2b0c18',
    intro: 'A logo has about three seconds to make an entrance. Each of these moves the way its brand would.',
    films: ['mark_foldwing', 'mark_anuj', 'logo01', 'mark_moonpost', 'mark_daycup', 'logo00', 'logo03', 'logo02'], images: [] },
  { slug: 'social-animation', pick: ['social00'], name: 'Social media animation', line: 'Short animated posts for the feed.', bg: '#330b1d', fg: '#fbf8f6',
    intro: 'Animated posts for the feed: festival greetings, milestones and campaign messages that make sense on mute.',
    films: ['social00', 'social08', 'social06', 'social05'], images: [] },
  { slug: 'logo-design', pick: ['mark_build'], name: 'Logo design', line: 'Marks drawn to work small, large and moving.', bg: '#f6ece4', fg: '#2b0c18',
    intro: 'Simple shapes with one idea inside, tested small on a visiting card and large on a box.',
    films: ['mark_build'], images: ['mark-foldwing', 'bonicks-logo', 'mark-moonpost', 'logo-wall', 'mark-daycup', 'klofur-tags', 'mark-anuj'] },
  { slug: 'branding', pick: ['bonicks-box', 'klofur-denim', 'gift-box'], name: 'Branding', line: 'Identity, packaging, labels and stationery.', bg: '#3d0a1f', fg: '#fbf8f6',
    intro: 'Brand identity you can hold: packaging, labels, swing tags, book covers and stationery, from first layout to print-ready artwork.',
    films: [], images: ['bonicks-box', 'klofur-swing', 'klofur-shirt', 'klofur-denim', 'bonicks-dieline', 'gift-box', 'lost-spirit', 'stationery', 'paper-bag'] },
  { slug: 'social-creatives', pick: ['new-year', 'jewellery', 'every-piece'], name: 'Social creatives', line: 'Campaign posts and stories, on brand.', bg: '#1f0611', fg: '#fbf8f6',
    intro: 'Festival posts, offers and product stories. One message per frame, consistent with the brand every time.',
    films: [], images: ['travertine', 'pumpkins', 'boo', 'outdoors', 'jewellery', 'shivratri', 'every-piece', 'good-friday', 'new-year', 'poolside', 'new-collection'] }
];

/* Work history, oldest first. from / to are year + month (2016.8 = October 2016). Used by the timeline and the About section.
   shape = the drawing in the timeline. best = one project from that job (a film or a still design), linked in the About section. */
const JOBS = [
  { co: 'Web Dynamics', from: 2016.75, to: 2020, when: 'Oct 2016 – Dec 2019', role: 'Graphic Designer, Motion Graphics Designer', made: 'Book covers, logos and first promo videos.', shape: 'book', best: 'lost-spirit',
    sum: 'Print and digital marketing materials, including book covers, logos, brochures and social media creatives.',
    did: ['Designed marketing materials, social media posts and print creatives.', 'Developed branding assets, banners and promotional motion graphics videos.'] },
  { co: 'Tech Mahindra', from: 2020, to: 2020.5, when: 'Jan 2020 – Jun 2020', role: 'Graphic Designer', made: 'Social posts and marketing visuals.', shape: 'post',
    sum: 'Social media creatives and marketing assets. Tenure cut short by COVID-19.',
    did: ['Developed visual creatives and branding assets for digital marketing initiatives.'] },
  { co: 'Infusive', full: 'Infusive Pvt. Ltd.', from: 2021.5, to: 2022.08, when: 'Jul 2021 – Jan 2022', role: 'Graphic Designer, Motion Graphics Designer', made: 'Animated characters for social campaigns.', shape: 'square', best: 'char07',
    sum: 'Social media creatives and promotional animations for brands including Tek Inspiration and Bivocal Birds.',
    did: ['Designed marketing creatives and digital advertisements.', 'Created motion graphics for social media campaigns.', 'Edited promotional videos and product showcases.', 'Worked with the creative team to deliver branding materials.'] },
  { co: 'Edrev India', full: 'Edrev India Pvt. Ltd.', from: 2022.25, to: 2023.8, when: 'Apr 2022 – Oct 2023', role: 'Graphic Designer, Motion Graphics Designer', made: 'Explainers that turn lessons into pictures.', shape: 'chart',
    sum: 'Educational videos and motion graphics that made complex concepts simpler for students.',
    did: ['Created educational explainer videos and animations for online learning platforms.', 'Produced typography and infographic animations.', 'Edited educational videos with smooth transitions and visual effects.', 'Maintained brand consistency across all digital content.'] },
  { co: 'Codexitemedia', full: 'Codexitemedia OPC Pvt. Ltd.', from: 2023.85, to: 2025.3, when: 'Nov 2023 – Apr 2025', role: 'Senior Graphic Designer, Motion Graphics Designer', made: 'Animated films for banking and finance.', shape: 'wide', best: 'motion11',
    sum: 'Videos and creative assets for brands including Federal Bank, LIC and Maybelline New York.',
    did: ['Led the creative team, managed project workflows and ensured timely delivery.', 'Delivered creative solutions for international clients, keeping work on brand and on brief.', 'Created motion graphics and animations from scripts and creative briefs.', 'Worked across branding, social media, corporate and marketing campaigns.'] },
  { co: 'Stone Depot', from: 2025.35, to: 2026.55, when: 'May 2025 – Jul 2026', role: 'Visual Designer, Motion Graphics Designer', made: 'Product videos and 2D explainers.', shape: 'laptop', best: 'expl07',
    sum: 'Branding, motion graphics and digital marketing assets for Stone Depot, Stone Centre, Dynamics Square and GemsRoot.',
    did: ['Created motion graphics, product videos and promotional videos.', 'Designed social media creatives, website banners and marketing assets.', 'Produced 2D and product explainer animations for digital campaigns.', 'Edited videos for social media, websites and advertising platforms.', 'Worked closely with the marketing team on brand-focused visual content.', 'Used AI tools and Adobe Creative Suite to improve the design and production workflow.'] },
  { co: 'Hawk Martech', from: 2026.68, to: 2027, when: 'Sep 2026 – Present', role: 'Senior Visual Designer', made: 'Reels and campaign graphics.', shape: 'phone', best: 'footballs',
    sum: 'Reels and campaign graphics for client brands at a digital marketing company.',
    did: ['Create Instagram Reels for brands, from editing to motion graphics.', 'Design graphics for brand campaigns across social media.', 'Adapt campaign creatives for feed, story and reel formats.', 'Work with the marketing team to keep each brand’s visuals consistent.'] }
];

/* ---------- Shared helpers and the film player ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const inOut = t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2;
const out = t => 1 - (1 - t) ** 4;
const count = v => { const n = v.films.length + v.images.length, u = v.unit || (v.images.length ? 'design' : 'film'); return `${n} ${u}${n > 1 ? 's' : ''}`; };

const player = $('#player'), pv = $('#pv'), pi = $('#pi');
const play = id => {
  const f = FILMS[id], ar = f.ar || 9 / 16;
  pv.hidden = false; if (pi) pi.hidden = true;
  pv.style.aspectRatio = ar; pv.style.width = `min(92vw, ${(84 * ar).toFixed(1)}vh)`;
  pv.poster = `work/${id}.jpg`; pv.src = `work/${id}.mp4`;
  $('#pn').textContent = `${f.name}, ${f.who}`; player.showModal(); pv.play().catch(() => {});
};
const show = id => {                                              // open a still design
  const d = DESIGNS[id]; pv.hidden = true; pi.hidden = false; pi.src = `img/design/${id}.webp`; pi.alt = d.name;
  pi.style.aspectRatio = d.ar; pi.style.width = `min(92vw, ${(84 * d.ar).toFixed(1)}vh)`; $('#pn').textContent = `${d.name}, ${d.who}`; player.showModal();
};
$('#px').onclick = () => player.close();
player.onclick = e => { if (e.target === player) player.close(); };
player.addEventListener('close', () => { pv.pause(); pv.removeAttribute('src'); pv.load(); });
