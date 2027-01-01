/* =================================================================
   CONTENT — edit this file to update the site. No build step.

   PROJECTS: order here = order on the home page.
   Each project gets a page at project.html#<slug>.
     cover    : image in /img (or a full URL). Leave empty for a
                designed cover in the project colour.
     color    : the project's accent colour (cards + page header).
     ink      : "light" if text on that colour should be white.
     meta     : role / scope / launched.
     youtube  : optional YouTube id, shown as a video on the page.
     video    : optional short muted MP4 (in /video) that loops on the
                card instead of the cover; poster = its still frame;
                fit: "contain" shows the whole frame (for videos on black);
     isNew    : optional; true shows a NEW badge on the card and the page.
     blocks   : the case study, in order. Types:
                { h:"Heading", p:["paragraph", ...] }
                { imgs:["img/a.webp", ...], cols:1|2|3, caption:"",
                  alt:["what each picture shows", ...] }
                { stats:[["75%","label"], ...] }
                { quotes:[["“quote”","name","role"], ...] }
                { palette:[["#hex","label"], ...] }
                { list:["item", ...] }
                { video:"youtubeId", poster:"img.jpg", caption:"" }
                { loop:"video/x.mp4", poster:"video/x.jpg", caption:"" }
                { pull:"A pull quote" }
================================================================= */

window.PROJECTS = [
{
  slug: "chargeflow",
  name: "Chargeflow",
  tag: "SaaS marketing site · JavaScript · GSAP",
  line: "Development, motion and the technical upkeep of a complex marketing site: fixing it, building new pages on it, and wiring up the APIs and tracking behind them.",
  color: "#000000", ink: "light", accent: "#2cf51a",
  cover: "", youtube: "W3CwyWPkSKQ",
  video: "video/chargeflow.mp4", poster: "video/chargeflow-poster.jpg", fit: "contain",
  link: "https://www.chargeflow.io/",
  meta: { role: "Web developer · Motion", scope: "~30 pages", launched: "May 2025 – Feb 2026" },
  blocks: [
    { h: "Keeping a complex site running", p: [
      "Chargeflow helps e-commerce businesses recover revenue lost to payment disputes and chargebacks.",
      "I joined after an established agency had built its marketing site over many rounds. It was sophisticated but fragile: layers of custom code and interactions, and a long list of bugs.",
      "I started by tracing how everything fitted together, finding where the problems came from and fixing them. From there I took on the site's ongoing development and maintenance."] },
    { h: "Pages I built", p: [
      "The designs came from Chargeflow's design team. My part was mainly development and motion: building the pages, animating them, and connecting the forms, APIs and tracking behind them."] },
    { imgs: ["img/cf-og-prevent.webp", "img/cf-og-careers.webp", "img/cf-og-brand.webp", "img/cf-og-automation.webp", "img/cf-og-alerts.webp", "img/cf-og-demo.webp", "img/cf-og-integration.webp", "img/cf-og-security.webp", "img/cf-og-customers.webp"], cols: 3, caption: "A selection of the product, campaign and company pages" },
    { h: "My role", list: [
      "Development: product and marketing pages, including Careers, Pricing, Swag, campaign pages, webinar templates and a knowledge centre",
      "Motion and interaction with GSAP, Lottie and Three.js, including a 3D experience on the Prevent page with a fallback",
      "Maintenance: keeping the company's live site working, debugging it and untangling existing code",
      "APIs and integrations: lead flows through Make and HubSpot, and a multi-step quiz on the Automation page",
      "Tracking: GA4 events, Google Tag Manager and UTM handling",
      "Forms that behave, with no duplicate submissions, and QA across screen sizes"] },
    { h: "Prevent", p: [
      "Prevent was one of the larger projects: a product page with a detailed story, custom interactions and a lot of animation. I developed it and worked on its motion through many iterations."] },
    { video: "eW_7JDNOe84", poster: "video/cf-blackfriday-poster.jpg", caption: "Making of the Black Friday campaign page" },
    { h: "Swag page", p: ["A playful page for Chargeflow's merch: product shots that float, react and open in a lightbox."] },
    { imgs: ["img/cf-swag-glove.webp", "img/cf-swag-keychain.webp"], cols: 2 },
    { h: "The stack", p: ["JavaScript · GSAP · ScrollTrigger · Lottie · Three.js · CMS · Make · HubSpot · Google Tag Manager · GA4"] },
    { h: "The outcome", p: [
      "A site that had become hard to maintain turned into one the company could keep building on."] }
  ]
},
{
  slug: "bonopro",
  name: "BonoPro",
  tag: "Brand language · UX/UI · Illustration",
  line: "A light, playful brand for a philanthropy startup that made giving part of every online purchase.",
  color: "#f684a2", ink: "dark", accent: "#17b8a0",
  cover: "img/bonopro-cover.webp",
  layers: [["img/bonopro-banner-recycling.webp", 25, 8, 54, -3], ["img/bonopro-banner-kittens.webp", 17, 35, 54, 2.5], ["img/bonopro-banner-ranked.webp", 27, 64, 54, -3]],
  meta: { role: "Brand designer · UX/UI designer", scope: "Brand language, shop dashboard, landing page", launched: "Unreleased" },
  blocks: [
    { h: "Giving, at checkout", p: [
      "BonoPro was a philanthropy startup with a simple idea: make donating as easy as shopping. Its add-on sat inside online shops, so a customer could add a small donation to a cause right at checkout, and the shop could see the good its customers were doing.",
      "Charity is usually presented as heavy and serious. The founders wanted the opposite: giving that feels light, joyful and a little bit fun."] },
    { imgs: ["img/bonopro-landing.webp"], cols: 1, caption: "Landing page: a donation step that lives inside the checkout" },
    { h: "Building the brand language with the founders", p: [
      "I worked closely with the founders to find a visual language for that lightness. We built the brand around hand gestures as its main character: a peace sign, an OK, a wave, each one a small gesture of doing good, in a loose, expressive illustration style rather than a corporate one.",
      "The copy follows the same spirit. Instead of reports, shops get little moments of celebration: \"OMG!\", \"YAY!\", \"Hmmmm…\""] },
    { imgs: ["img/bonopro-banner-ranked.webp", "img/bonopro-banner-kittens.webp", "img/bonopro-banner-recycling.webp", "img/bonopro-banner-womens-day.webp"], cols: 2, caption: "In-app banners that turn data into good news and gentle nudges" },
    { h: "Colour", p: ["A fresh teal for trust and calm, a warm pink for care, a sunny yellow for the hands and the joy, and a deep blue to keep the product grounded."] },
    { palette: [["#17b8a0", "Teal: calm, trust"], ["#f684a2", "Pink: care, warmth"], ["#ffcd0a", "Yellow: joy, the hands"], ["#344d8f", "Deep blue: product, action"]] },
    { h: "A dashboard that feels like good news", p: [
      "For shop owners I designed a dashboard that makes impact easy to read: total donations, how the giving splits across causes, average donation per cart, where the shop ranks, and which cause to highlight next. Numbers that could feel dry show up with the same playful voice as the rest of the brand."] },
    { imgs: ["img/bonopro-dashboard.webp"], cols: 1 },
    { imgs: ["img/bonopro-landing-2.webp"], cols: 1, caption: "Landing page: bridging the gap between organisations, brands and consumers" },
    { imgs: ["img/bonopro-signup.webp"], cols: 1, caption: "Sign-up modal: the hands follow you all the way in" },
    { h: "Where it ended", p: [
      "The startup didn't go ahead, for reasons that had nothing to do with the design work. The brand language stays one of my favourite projects: proof that a serious mission can still feel light."] }
  ]
},
{
  slug: "jukboxx",
  name: "Jukboxx",
  tag: "Product design · Web app",
  line: "A music social network that pops the algorithm bubble, with recommendations from real people instead of a feed.",
  color: "#111111", ink: "light", accent: "#ff4f9a",
  cover: "img/jukboxx-cover.webp",
  video: "video/jukboxx.mp4", poster: "video/jukboxx-poster.jpg",
  link: "https://jukboxx.vercel.app/",
  meta: { role: "UX/UI designer · Web developer", scope: "Web app: channel, chart, wall", launched: "Live" },
  blocks: [
    { p: ["Jukboxx is a place for music lovers to share music, say what they think of it, and discover something new through people instead of algorithms. It has three parts: the channel, the chart and the wall."] },
    { h: "Jukboxx Channel", p: [
      "There used to be a mainstream: songs everyone heard, talked about and argued over. Today it feels like each of us lives in a musical world of our own, shaped by an algorithm. What's missing is a place to meet as a community and watch music videos and recommendations together.",
      "Jukboxx Channel is that place: one shared screen that plays music videos recommended by people, not by a feed. Each video carries who recommended it and the short notes they left, which pop up over the video while it plays. Likes feed a community chart, and \"Surprise me\" jumps to another recommendation."] },
    { loop: "video/jukboxx-channel.mp4", poster: "video/jukboxx-channel-poster.jpg", caption: "Jukboxx Channel: videos recommended by the community, with their notes on screen, then the Recommend form." },
    { h: "How recommending works", list: [
      "Tap + Recommend and paste a YouTube link. A preview of the video appears right away.",
      "Write what you think of it. Your words appear over the video while others watch.",
      "Add your Instagram name, or invent one if you'd rather stay incognito.",
      "Send it. Once it's approved, your pick joins the channel for everyone."] },
    { imgs: ["img/jukboxx-app.webp"], cols: 1 },
    { imgs: ["img/jukboxx-4.webp", "img/jukboxx-3.webp", "img/jukboxx-2.webp"], cols: 3 },
    { h: "Where it came from", p: [
      "I've loved music since I was a kid in the 90s and lived through every way of listening: CDs from Tower Records, mp3s on Napster, and now endless streaming.",
      "Against my expectations, having everything available didn't make me listen more widely. I gave in to convenience and let the algorithm choose. I think most music fans are now stuck in a bubble the algorithm builds for them. To check whether I was alone in feeling this, I ran a survey."] },
    { h: "What the survey showed", stats: [
      ["75%", "get music recommendations from friends"],
      ["55%", "want to share the music they discover"],
      ["70%+", "listen on Spotify and/or YouTube"]] },
    { list: [
      "People find music through streaming, social networks and radio, but still rely on personal recommendations.",
      "More than half want to share their thoughts about music.",
      "Most already listen on YouTube or Spotify, so that is where the product had to connect. The channel now runs on YouTube links."] },
    { h: "From a blog to a community", p: [
      "For several years, while teaching myself HTML, CSS, Sass and WordPress, I tried to start a blog where I could write about music. The first finished version went live in 2019, with wonderful illustrations by my partner Nadir Gil Harlap.",
      "I published articles for about a year and got great responses, but it felt lonely. I wanted more people writing alongside me and the blog to become a community. That was the starting point for Jukboxx."] },
    { imgs: ["img/jukboxx-blog-1.webp", "img/jukboxx-blog-2.webp", "img/jukboxx-blog-3.webp", "img/jukboxx-blog-4.webp", "img/jukboxx-blog-5.webp", "img/jukboxx-blog-6.webp"], cols: 3 },
    { h: "From the first design to the wall", p: [
      "I first designed Jukboxx as a colourful board of playlists, videos and full articles written by its users, with a Mix button at the top for a fresh set of random picks.",
      "That idea lives on today in the wall: articles, playlists and videos by people who love the music, with the same Mix button."] },
    { imgs: ["img/jukboxx-blog-7.webp", "img/jukboxx-blog-8.webp"], cols: 2 }
  ]
},
{
  slug: "faceai",
  name: "FaceAI",
  tag: "Brand language · Website",
  line: "A new visual language and site for a security-tech company with cutting-edge tech that was hard to explain.",
  color: "#0b1b3d", ink: "light", accent: "#14d9ec",
  cover: "img/faceai-cover.webp", youtube: "787lDKdQLf0",
  video: "video/faceai.mp4", poster: "video/faceai-poster.jpg",
  link: "https://www.faceai.ai/",
  meta: { role: "UX/UI designer · Web developer", scope: "One-pager", launched: "2025" },
  blocks: [
    { h: "The challenge", p: [
      "FaceAI builds face-recognition security for retail. The product was advanced, but the company struggled to present it clearly, and buyers had to understand several systems at once."] },
    { h: "A lot to explain on one page", list: [
      "Facial recognition that flags known offenders the moment they walk in, turning passive security into active security",
      "Face recognition combined with licence-plate recognition, buying the security team critical minutes",
      "Cross-camera tracking, so a team doesn't have to scrub hours of footage from 100+ cameras",
      "Time attendance by face, with no buddy punching",
      "Forbidden-entry alerts sent to a phone in real time, outside working hours",
      "Everything delivered as a cloud SaaS, for one branch or a whole chain"] },
    { h: "From wireframe to brand", p: [
      "I started with a one-page wireframe that orders the story: what it is, how it works, the services, then proof. Alongside the build I developed a new visual language, with deep blues, a teal accent and futuristic motion that reflects how sophisticated the product is."] },
    { imgs: ["img/faceai-wireframe.webp", "img/faceai-attendance.webp"], cols: 2, caption: "One-page wireframe, and a visual for the time-attendance service" },
    { imgs: ["img/faceai-brand.webp"], cols: 1 },
    { h: "Detect → Respond → Act", p: ["The \"How it works\" section tells the whole system in three beats, each with its own image."] },
    { imgs: ["img/faceai-detect.webp", "img/faceai-response.webp", "img/faceai-action.webp"], cols: 3 }
  ]
},
{
  slug: "root-io",
  name: "root.io",
  tag: "Product site · Dashboards · Motion",
  line: "Design and front-end for a cybersecurity startup: marketing site, interactive product demo and data-heavy dashboards.",
  color: "#13261f", ink: "light", accent: "#c8f169",
  cover: "img/root-cover.webp", youtube: "eTS3XXvo6qo",
  video: "video/root-io.mp4", poster: "video/root-io-poster.jpg",
  link: "https://root.io",
  meta: { role: "Web designer & front-end developer · Motion", scope: "root.io + open.root.io", launched: "Aug 2024 – Jan 2025" },
  blocks: [
    { h: "The brief", p: [
      "root.io builds automated vulnerability remediation for container images: it finds the security issues in the open-source layers your software runs on and patches them for you.",
      "The technology was strong but hard to picture. The site had to make a complex, invisible process feel simple, and show the product working before anyone booked a call."] },
    { h: "Three steps, one idea", p: ["The whole story was built around one flow: assess the image, triage what matters, resolve it automatically."] },
    { imgs: ["img/root-process.webp"], cols: 1 },
    { h: "Making the data readable", p: [
      "For the public images area I designed structured dashboards: how many vulnerabilities each image had, how many Root removed, and what to do next. Big numbers first, details on demand."] },
    { imgs: ["img/root-dashboard-1.webp", "img/root-dashboard-2.webp"], cols: 2 },
    { h: "Showing what's connected", p: ["Dependency diagrams show how one popular image links to the libraries underneath it, and where the risk sits."] },
    { imgs: ["img/root-diagram-1.webp", "img/root-diagram-2.webp"], cols: 2 },
    { h: "Triage centre", p: ["Product screens for the triage flow: progress at a glance, findings by severity, and a focused view for assessing a single vulnerability."] },
    { imgs: ["img/root-triage.webp", "img/root-triage-2.webp"], cols: 2 },
    { h: "My role", list: [
      "End-to-end design and front-end development for root.io and open.root.io",
      "A custom design system for the marketing site and product pages",
      "Complex interactive animations, including the product demo platform",
      "Structured dashboards that support onboarding and brand positioning"] },
    { imgs: ["img/root-mockup.webp"], cols: 1 }
  ]
},
{
  slug: "totem",
  name: "TOTEM",
  tag: "AI-built web experience · Three.js · Claude API",
  line: "It began with an old book on shamanism from Berlin and a habit of drawing a spirit animal for each period of life. Now it is a ring of 48 cards, and each one opens into an animal made of stars.",
  color: "#000000", ink: "light", accent: "#f2c014",
  cover: "", cover_style: "stars",
  video: "video/totem.mp4", poster: "video/totem-poster.jpg",
  link: "https://totem-beige.vercel.app/",
  meta: { role: "Concept, design & AI-assisted development", scope: "48 animals · English + Hebrew", launched: "2026" },
  blocks: [
    { h: "A book from Berlin", p: [
      "My partner and I bought an old book on shamanism in Berlin, and it drew us in. It reminded me of the opening of The Clan of the Cave Bear, where a tribe of hunter-gatherers reaches a new place to sleep and its shaman chooses a new spirit animal for them.",
      "So I started drawing one for myself. In every period I picked an animal at random, read what kind of character I got, and carried it with me. Somehow it gave me an emotional and spiritual frame for whatever I was going through at the time. There is something deep in that."] },
    { h: "When the book stopped surprising me", p: [
      "Over time I got to know the book too well. I knew where each animal was and where it sat in the list, so I could no longer really pick at random.",
      "I began to think about making an index of my own, and a game that would give me the randomness back. That is how TOTEM was born: 48 spirit animals, each with its own reading, its own character and its own constellation."] },
    { h: "Let your animal find you", p: [
      "The home page is a ring of 48 face-down cards, slowly turning around a ray of light under a moving night sky. Touch a card, or let the star choose for you.",
      "The ring drifts apart, the chosen card comes forward and turns over, and your animal appears as a live 3D constellation. Then the card opens into the animal's own page."] },
    { imgs: ["img/totem-ring.webp"], cols: 1, caption: "The home page: the letters and corner stars light up on the card you point at" },
    { imgs: ["img/totem-mobile-ring.webp", "img/totem-mobile-card.webp", "img/totem-mobile-page.webp"], cols: 3, caption: "On a phone the cards form two rings that turn against each other" },
    { h: "48 constellations", p: ["Every animal is a hand-tuned set of stars, lines and translucent surfaces, rendered live with Three.js against a night sky."] },
    { imgs: ["img/totem-wolf.webp", "img/totem-eagle.webp", "img/totem-bear.webp", "img/totem-peacock.webp", "img/totem-butterfly.webp", "img/totem-cheetah.webp"], cols: 3, caption: "Wolf, eagle, bear, peacock, butterfly and cheetah" },
    { h: "Ask your totem", p: [
      "Every animal page has a question field. Claude answers in that animal's voice, drawing on its meaning in TOTEM and replying in the language you asked in. Each time you visit, the animal also greets you with a new invitation to ask."] },
    { imgs: ["img/totem-ask.webp"], cols: 1 },
    { pull: "I knew where every animal was. I needed a game that could surprise me again." },
    { h: "It grew up alongside AI", p: [
      "TOTEM was built over the same period in which AI tools kept changing, and each version of it was made in a different way."] },
    { list: [
      "Copy and paste. I learned to work with Three.js through conversations with an AI chat, copying code from the chat into the site and back again.",
      "Claude inside the site builder. Through MCP, Claude could work directly on the site in the visual builder I was using, without me carrying code back and forth.",
      "Code. I migrated the whole site out of the builder and into code, and carried on building it with Claude.",
      "The Claude API. The newest layer is the conversation itself: AI is no longer only how TOTEM is made, it is also the voice of the animals."] },
    { h: "The stack", p: ["HTML · CSS · JavaScript · Three.js · Claude API · Vercel"] }
  ]
},
{
  slug: "nisha-gardens",
  name: "Nisha Gardens",
  tag: "Web design · Development",
  line: "A clean, architectural website for a landscape design studio whose clients include architecture firms.",
  color: "#e9eee3", ink: "dark", accent: "#4f6b3a",
  cover: "img/nisha-cover.webp", youtube: "G-qEROhPAEY",
  video: "video/nisha.mp4", poster: "video/nisha-poster.jpg",
  link: "https://www.nisha-gardens.com/",
  meta: { role: "UX/UI designer · Web developer", scope: "~10 pages", launched: "2024" },
  blocks: [
    { h: "The story", p: [
      "Adi from Nisha Gardens came to me after a long search for someone who could present the studio's stunning projects and the special nature of the business.",
      "Beyond private homeowners, Nisha's main audience is architecture firms, so a clean, minimal site with an architectural character mattered a lot."] },
    { h: "Two directions", p: [
      "I researched successful sites in the field and narrowed the best approaches down to two design directions. Together we chose one."] },
    { imgs: ["img/nisha-dir-1.webp", "img/nisha-dir-2.webp", "img/nisha-dir-3.webp", "img/nisha-dir-4.webp"], cols: 2 },
    { h: "A more architectural brand language", p: [
      "I kept the design language they already had, removed the elements that felt too decorative, and chose two new typefaces: one that conveys quality and one that connects to the land. The result is more modern and architectural without losing the warm, personal character that represents them so well."] },
    { pull: "“OMG, this is so accurate!” — Adi, on first seeing the site" },
    { imgs: ["img/nisha-site-1.webp", "img/nisha-site-2.webp", "img/nisha-site-3.webp"], cols: 3, caption: "Designed and built by me" },
  ]
},
{
  slug: "bidud-360",
  name: "Bidud 360",
  tag: "Rebrand · Website · Hebrew RTL",
  line: "A familiar-yet-futuristic rebrand and website for an ecological insulation materials company.",
  color: "#e7f5ec", ink: "dark", accent: "#1f9d55",
  cover: "img/bidud-cover.webp",
  video: "video/bidud.mp4", poster: "video/bidud-poster.jpg",
  link: "https://www.bidud360.co.il/",
  meta: { role: "UX/UI designer · Web developer", scope: "~25 pages", launched: "2024" },
  blocks: [
    { h: "The project", p: [
      "Bidud 360 supplies ecological construction and insulation materials. I redesigned the brand and the website, building a visual language that feels familiar to the construction world but looks ahead, and a modern Hebrew site that quickly became a favourite with their customers."] },
    { h: "Starting on paper", p: ["Before any pixels, I sketched the key pages by hand to agree on structure and priorities with the client."] },
    { imgs: ["img/bidud-sketch-1.webp", "img/bidud-sketch-2.webp", "img/bidud-sketch-3.webp"], cols: 3, caption: "Hand-drawn wireframes" },
    { h: "Structure, then design", p: ["A site map for around 25 pages, then high-fidelity designs for the home page and the A+ building system."] },
    { imgs: ["img/bidud-sitemap.webp", "img/bidud-hifi-1.webp", "img/bidud-hifi-2.webp"], cols: 3, caption: "Site map and hi-fi page designs" },
    { h: "Explaining how it's built", p: ["The site needed to speak to contractors and architects too, so it presents the building systems in clear construction-detail drawings."] },
    { imgs: ["img/bidud-detail-1.webp", "img/bidud-detail-2.webp"], cols: 2 },
    { h: "The brand in use", p: ["The new language carried into social media and into the story of the circular economy behind the products."] },
    { imgs: ["img/bidud-social.webp", "img/bidud-circular.webp"], cols: 2 }
  ]
},
{
  slug: "swipe",
  name: "Swipe",
  tag: "Branding · Mini-app · Pitch materials",
  line: "A brand, digital business-card mini-app and pitch materials that helped a solar-tech startup raise funds.",
  color: "#0f2a4a", ink: "light", accent: "#2fbf4a",
  cover: "img/swipe-cover.webp",
  meta: { role: "Team lead · Branding & marketing", scope: "Brand kit", launched: "2018" },
  blocks: [
    { h: "Where it started", p: [
      "When I joined this solar-energy engineering startup, it went by the generic abbreviation AFR and had no visual language at all."] },
    { imgs: ["img/swipe-before.webp"], cols: 1, caption: "Before" },
    { p: [
      "A team of engineers didn't see why design and visibility mattered, until raising money got hard. Together with business consultant Yaron Sagi, I rebuilt how the company presented itself."] },
    { h: "Logo and colour", p: ["I designed a logo and chose colours that say professional and reliable, but also clean and modern."] },
    { palette: [["#2fbf4a", "Green: innovation, nature"], ["#0f2a4a", "Dark blue: trustworthy, smart"], ["#111111", "Black: serious, professional"], ["#f2c014", "Yellow: energy, the sun"]] },
    { imgs: ["img/swipe-logo.webp", "img/swipe-app.webp"], cols: 2 },
    { h: "A kit for the pitch", p: [
      "To help them present in meetings with investors and customers, I made a brand kit that included a mini-app working as a digital business card for each team member, plus presentations and videos that explain the system simply to non-experts."] },
    { imgs: ["img/swipe-pres-1.webp", "img/swipe-pres-2.webp", "img/swipe-pres-3.webp"], cols: 3 },
    { p: ["I also designed printed business cards, stickers and signage for the offices and meetings."] },
    { imgs: ["img/swipe-print.webp"], cols: 1 }
  ]
},
{
  slug: "better-body",
  name: "Better Body Butter",
  tag: "Branding · Packaging · Labels",
  line: "From a label the founder tried to make in Canva to a packaging system for six jars.",
  color: "#b5d092", ink: "dark", accent: "#384e34",
  cover: "img/bbb-jars.webp", video: "video/better-body.mp4", poster: "video/better-body-poster.jpg", coverAlt: "Six Better Body Butter jars, two stacked on four, in rose, cream, sand and green",
  meta: { role: "Brand & packaging designer", scope: "Six labels, one system", launched: "2026" },
  blocks: [
    { h: "It started in Canva", p: [
      "The founder of Better Body Butter came to me with a label he had tried to design himself in Canva.",
      "I could have tidied up his file. Instead I took him through a deeper creative process, and kept it quick, the way AI now makes possible."] },
    { imgs: ["img/bbb-start.webp"], alt: ["The starting label: bright pink with white type, a repeating Grip stripe, three round badges and a Hebrew slogan"], cols: 1, caption: "The label he came with" },
    { h: "Questions first", p: [
      "I wrote a questionnaire for him and did a deep round of research of my own before designing anything.",
      "One idea shaped everything that followed: this is a professional tool, not a lifestyle cosmetic. It is a massage butter in two textures. Grip gives control for precise work, Glide gives long, flowing strokes. The two had to look like one family.",
      "Next to the answers I built a wall of references: packaging, colour and type that felt close to where this could go."] },
    { imgs: ["img/bbb-refs.webp"], alt: ["Reference wall of eleven pictures: boxes, bottles, tubes and colour swatches by other brands"], cols: 1, caption: "Part of my reference wall. All work shown here is by other brands and studios" },
    { h: "Four directions", p: [
      "I fed everything we had learned into Claude and used it to try out design languages I liked. Each direction carried the same product and the same information, so we could compare the character of each one and not just the colours."] },
    { imgs: ["img/bbb-dir-1.webp", "img/bbb-dir-2.webp", "img/bbb-dir-3.webp", "img/bbb-dir-4.webp"], alt: ["First direction: bright blocks of lime, orange, purple and blue with heavy type", "Second direction: green and terracotta blocks with a stacked name and a white details panel", "Third direction: neon green on near-black, with outlined letters", "Fourth direction: quiet cream labels with a thin green or blue stripe"], cols: 2, caption: "Playful and bold, editorial colour block, dark and sporty, quiet and natural" },
    { h: "Back and forth", p: [
      "The first feedback changed the task. None of the four directions said which scent was in the jar, and that had to be on the front and lead the colour.",
      "So the editorial colour block became the base: a big stacked name, a narrow stripe for the series, a calm panel for the details, and now a formula name with colours of its own. The softer, earthier palette came from the quiet cream direction. Two directions became one."] },
    { imgs: ["img/bbb-round-1.webp", "img/bbb-round-2.webp", "img/bbb-round-3.webp"], alt: ["First colour round: purple, near-black green and dark brown", "Second colour round: sage, dark green and brown with warmer stripes", "Third colour round: rose, green and peach"], cols: 3, caption: "Same layout, three rounds of colour" },
    { h: "Finding the green", p: [
      "The light green for Restore took a few tries. It started as a mint, went through an olive lime and a greyer sage, and landed on a fresh green that sits well beside the rose and the sand."] },
    { imgs: ["img/bbb-greens.webp"], alt: ["Four Restore Grip fronts: mint, olive lime, grey sage and the final fresh green"], cols: 1, caption: "Mint, olive lime, sage, and the final green" },
    { pull: "Same layout, same type, same hierarchy. Only the colour changes." },
    { h: "One system, six jars", p: [
      "There are three formulas: Bloom, with lavender and geranium. Restore, with peppermint and eucalyptus. Bare, with no scent at all. Each one comes in Glide and in Grip.",
      "Every formula has its own pair of colours, and the two series swap them between the stripe and the front. You can tell which jar you're reaching for, and they still belong together."] },
    { imgs: ["img/bbb-jars-bloom.webp", "img/bbb-jars-restore.webp", "img/bbb-jars-bare.webp"], alt: ["Two Bloom jars, Glide in rose and Grip in cream", "Two Restore jars, Glide in deep green and Grip in fresh green", "Two Bare jars, Glide in sand and Grip in cream"], cols: 3, caption: "Bloom, Restore and Bare (3D renders of the final labels)" },
    { imgs: ["img/bbb-label-bloom-glide.webp", "img/bbb-label-bloom-grip.webp", "img/bbb-label-restore-glide.webp", "img/bbb-label-restore-grip.webp", "img/bbb-label-bare-glide.webp", "img/bbb-label-bare-grip.webp"], alt: ["Bloom Glide label: rose front with cream type, details panel with a lavender drawing", "Bloom Grip label: cream front with terracotta type and a rose stripe", "Restore Glide label: deep green front with light green type", "Restore Grip label: light green front with deep green type", "Bare Glide label: sand front with cream type and a calendula drawing", "Bare Grip label: cream front with sand type and a sand stripe"], cols: 2, caption: "The six wrap-around labels: Glide first, then Grip" },
    { palette: [["#c27171", "Rose: Bloom"], ["#384e34", "Deep green: Restore"], ["#b5d092", "Fresh green: Restore"], ["#c4b58f", "Sand: Bare"], ["#fbf8f3", "Cream: the shared base"]] },
    { h: "A plant for each formula", p: ["One small engraving-style plant sits on the information panel, a different one for each formula.",
      "The drawings followed the recipe. Restore started with a mango branch and ended with mint, and Bare got its calendula late in the process."] },
    { imgs: ["img/bbb-plant-lavender.webp", "img/bbb-plant-marjoram.webp", "img/bbb-plant-calendula.webp"], alt: ["Engraving-style drawing of lavender", "Engraving-style drawing of mint", "Engraving-style drawing of calendula"], cols: 3, caption: "Lavender for Bloom, mint for Restore, calendula for Bare" },
    { h: "One lid for all", p: ["I tried carrying the colours and the plants up onto the lid. In the end it went quiet: one cream lid with the logo, shared by all six jars, so the label does the talking."] },
    { imgs: ["img/bbb-lids.webp"], alt: ["Three round lid studies in rose and cream with a pale lavender shape"], cols: 1, caption: "Lid studies that didn't make it" },
    { imgs: ["img/bbb-jars.webp"], alt: ["Six Better Body Butter jars, two stacked on four, in rose, cream, sand and green"], cols: 1, caption: "The whole family (3D render)" },
    { h: "What I did", list: [
      "Questionnaire and research",
      "Four design directions, explored with Claude",
      "A label system for two series and three formulas",
      "Jar renders and label files"] }
  ]
},
{
  slug: "focal-point",
  name: "Focal Point",
  isNew: true,
  tag: "Product design · Web app · Claude API",
  line: "A calm focus app for busy, easily distracted minds. Tell it everything you need to do, and it hands it back one small step at a time.",
  color: "#f4ecdc", ink: "dark", accent: "#4f5bbd",
  cover: "", video: "video/focal-point.mp4", poster: "video/focal-point-poster.jpg",
  link: "https://www.focalpoint-app.com",
  meta: { role: "Concept, design & AI-assisted development", scope: "Web app · English + Hebrew", launched: "2026" },
  blocks: [
    { h: "Too many options is the problem", p: [
      "Most productivity tools assume you can already plan, prioritise, estimate and choose where to start. For people with ADHD, or anyone who feels overwhelmed, the list itself becomes part of the problem.",
      "Focal Point does the opposite. You write down everything that's on your mind, and it gives you back one small, concrete step. You do it, and then you get the next one."] },
    { pull: "One thing at a time." },
    { h: "One circle, one task", p: [
      "The whole interface is a soft, glowing planet in the middle of the screen. Your eyes have one place to go, and what's there is the only thing you need to do right now.",
      "The planet is also the control. Its ring counts down a short focus interval, five minutes by default, and you turn the point on the ring to change the time. The colour shifts slowly with the state you're in: thinking, focusing, done."] },
    { imgs: ["img/focal-focus.webp", "img/focal-focus-he.webp", "img/focal-steps.webp", "img/focal-gallery.webp"], cols: 4, caption: "Focus in English and Hebrew, today's steps, and the gallery (sample tasks)" },
    { h: "AI you never have to think about", p: [
      "Claude turns the brain dump into steps of about three to seven minutes. It reads tasks by meaning, keeps names and deadlines, starts with something easy, and answers in the language you wrote in.",
      "The app never talks about AI. If a step still feels too big, \"I'm stuck\" breaks it into smaller ones. If the AI can't be reached, a simple local split takes over, so you're never blocked."] },
    { h: "A reward worth coming back for", p: [
      "No points, no coins and no guilt about the days you miss. When you finish a sequence of steps, another part of a famous painting is uncovered. Completed paintings are kept in your gallery."] },
    { imgs: ["img/focal-reveal.webp"], cols: 1, caption: "The end of a sequence: another part of The Starry Night is revealed" },
    { h: "What I did", list: [
      "Product concept, UX, visual language and motion",
      "Design and development with Claude, from first prototype to live product",
      "A full right-to-left Hebrew version alongside the English one",
      "An installable web app that saves your progress as you go"] },
    { h: "The stack", p: ["Next.js · React · TypeScript · Claude API · Vercel"] }
  ]
}
];

/* Music & soundtracks (YouTube ids, or "vimeo:ID") */
window.MUSIC = ["vimeo:285451842", "NGUPmVQR0gg", "q_FYNmmLft4", "0r7EiFC_6zI", "hHYiRud0-AI", "E_NcSLj2g0M", "wIAQCPQs_Gk"];
