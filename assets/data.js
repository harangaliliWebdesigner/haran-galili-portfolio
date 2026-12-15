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
                fit: "contain" shows the whole frame (for videos on black).
     blocks   : the case study, in order. Types:
                { h:"Heading", p:["paragraph", ...] }
                { imgs:["img/a.webp", ...], cols:1|2|3, caption:"" }
                { stats:[["75%","label"], ...] }
                { quotes:[["“quote”","name","role"], ...] }
                { palette:[["#hex","label"], ...] }
                { list:["item", ...] }
                { video:"youtubeId", caption:"" }
                { pull:"A pull quote" }
================================================================= */

window.PROJECTS = [
{
  slug: "chargeflow",
  name: "Chargeflow",
  tag: "SaaS marketing site · Webflow · GSAP",
  line: "Took over a complex, bug-heavy Webflow site, stabilised it, then built its most ambitious, animation-heavy pages.",
  color: "#000000", ink: "light", accent: "#2cf51a",
  cover: "", youtube: "W3CwyWPkSKQ",
  video: "video/chargeflow.mp4", poster: "video/chargeflow-poster.jpg", fit: "contain",
  link: "https://www.chargeflow.io/",
  meta: { role: "Web developer · Creative developer · Motion", scope: "~30 pages", launched: "2025" },
  blocks: [
    { h: "Building a complex SaaS marketing experience", p: [
      "Chargeflow helps businesses recover revenue lost to payment disputes and chargebacks.",
      "I joined after its marketing site had gone through a long, highly iterative build with an established agency. The result was a sophisticated but increasingly fragile Webflow project: layers of custom code, interactions and functionality, and a long list of bugs and inconsistencies.",
      "My first job was to get under the hood. I traced how the components and interactions fit together, found the sources of the issues, and systematically fixed and stabilised the site. From there my role grew into ongoing ownership: new pages and experiences, complex interactions, animation, and the systems behind Chargeflow's marketing operation."] },
    { h: "My role", list: [
      "Developing and maintaining a complex Webflow environment",
      "Reverse-engineering and debugging an inherited codebase",
      "Building new pages from concept through launch, including Careers, Brand and key Product pages",
      "Custom interactions and animation with GSAP and ScrollTrigger",
      "Reusable components and CMS-driven experiences",
      "Connecting forms, tracking, CRM and automation workflows"] },
    { h: "From static design to a living experience", p: [
      "A big part of the work was turning visual concepts into experiences that respond, move and behave: how an element enters the viewport, how a section reacts to scroll, how interactions hold up across breakpoints, and how to make ambitious ideas work in a real production environment."] },
    { h: "Prevent", p: [
      "One of the larger initiatives was Prevent, a product marketing experience that combined detailed product storytelling with custom interactions, animation and marketing functionality. I owned the Webflow implementation, interactions and animation, working closely with the wider team through many iterations."] },
    { video: "eW_7JDNOe84", caption: "Making of the Black Friday campaign page" },
    { h: "The stack", p: ["Webflow · JavaScript · GSAP · ScrollTrigger · Webflow CMS · Make · APIs · Google Tag Manager · CRM integrations · Analytics"] },
    { pull: "Reverse engineering → Stabilisation → Development → Motion & interaction → Automation → Launch" },
    { h: "The outcome", p: [
      "A website that had become hard to maintain turned into a platform that could keep evolving with the business, with me taking increasing ownership of its technical execution and ongoing development."] }
  ]
},
{
  slug: "root-io",
  name: "root.io",
  tag: "Product demo + marketing pages · Motion",
  line: "An interactive demo platform that introduces a cybersecurity product, plus pages for its marketing site.",
  color: "#101a2e", ink: "light", accent: "#14d9ec",
  cover: "img/root-cover.webp", youtube: "eTS3XXvo6qo",
  video: "video/root-io.mp4", poster: "video/root-io-poster.jpg",
  link: "https://root.io",
  meta: { role: "Web developer · Motion designer", scope: "~10 pages", launched: "2024" },
  blocks: [
    { h: "The brief", p: [
      "root.io is a cybersecurity startup with a sophisticated B2B product. They needed a way to show what the product does before a sales call: clearly, quickly, and with some polish."] },
    { h: "What I built", p: [
      "A demo platform that walks visitors through the product's capabilities, built with refined interactions so each step feels like using the real app. I also designed and developed several pages for their marketing website."] }
  ]
},
{
  slug: "totem",
  name: "TOTEM",
  tag: "AI-built web experience · Three.js · Webflow MCP",
  line: "48 spirit animals, each a rotating 3D star constellation. Designed and built in conversation with AI.",
  color: "#07071a", ink: "light", accent: "#f2c014",
  cover: "", cover_style: "stars",
  link: "https://totem-6a3a4d.webflow.io",
  meta: { role: "Concept, design & AI-assisted development", scope: "48 animals · 19 sessions", launched: "2026" },
  blocks: [
    { h: "The spark", p: [
      "It started at the zoo. My daughter was mesmerised by the wolves, and I was thinking about spirit animals: how cultures around the world gave meaning to the creatures around them. What if there were a place to discover your spirit animal through something more intentional than a quiz?",
      "TOTEM became a collection of 48 spirit animals, each with spiritual content, personality traits and, at its centre, a unique 3D constellation you can rotate and explore: stars forming the animal's silhouette against a dark sky."] },
    { h: "The stack: Webflow CMS meets Three.js", p: [
      "Webflow's CMS holds the animal data: names, traits, meanings, compatibility. Custom Three.js code powers the 3D viewer on each animal's page. 48 animals meant 48 unique star models, each needing coordinates for stars, connecting lines and mesh surfaces."] },
    { pull: "AI didn't just help me code faster. It collapsed the distance between having an idea and seeing it live on the page." },
    { h: "AI as a creative partner", p: [
      "I built TOTEM with Claude connected to Webflow through MCP, so it could read and change the project directly: create pages, edit styles, fill CMS items and write custom code, all through conversation. Structuring the CMS collection, which would normally take an hour of manual setup, happened in a single turn."] },
    { h: "The bug that nearly broke everything", p: [
      "Halfway through, every constellation stopped rendering. No console errors, just blank canvases. After hours of debugging, the cause turned out to be Webflow's rich-text editor silently encoding arrow functions. The fix meant rewriting every arrow function across all 48 models, and that refactor ran across every CMS item in one session."] },
    { h: "A new workflow", p: [
      "The traditional loop is think, plan, open tools, execute, review, iterate. Here it became think, describe, review. Content that would take weeks took hours, with a consistent voice across the whole collection.",
      "It's not magic, and it doesn't replace creativity. It's a collaborator that never gets tired, remembers every detail, and turns rough ideas into working code while you're still explaining them."] }
  ]
},
{
  slug: "jukboxx",
  name: "Jukboxx",
  tag: "Product design · Web app",
  line: "A music social network that pops the algorithm bubble, with recommendations from real people instead of a feed.",
  color: "#111111", ink: "light", accent: "#ff4f9a",
  cover: "img/jukboxx-cover.webp",
  link: "https://www.jukboxx.co/",
  meta: { role: "UX/UI designer · Web developer", scope: "Web app", launched: "Beta" },
  blocks: [
    { p: ["Jukboxx is a social network where music lovers play music, share their opinions about it, and discover new music through people and influencers instead of algorithms."] },
    { imgs: ["img/jukboxx-app.webp"], cols: 1 },
    { imgs: ["img/jukboxx-4.webp", "img/jukboxx-3.webp", "img/jukboxx-2.webp"], cols: 3 },
    { h: "The vision", p: [
      "I've loved music since I was a kid in the 90s and lived through every way of listening: CDs from Tower Records, mp3s on Napster, and now endless streaming.",
      "Against my expectations, having everything available didn't make me listen more widely. I gave in to convenience and let the algorithm choose. I think most music fans are now stuck in a bubble the algorithm builds for them. To check whether I was alone in feeling this, I ran a survey."] },
    { h: "What the survey showed", stats: [
      ["75%", "get music recommendations from friends"],
      ["55%", "want to share the music they discover"],
      ["70%+", "listen on Spotify and/or YouTube"]] },
    { list: [
      "People find music through streaming, social networks and radio, but still rely on personal recommendations.",
      "More than half want to share their thoughts about music.",
      "Focus the product on Spotify and YouTube integration."] },
    { h: "From a blog to a community", p: [
      "For several years, while teaching myself HTML, CSS, Sass and WordPress, I tried to start a blog where I could write about music. The first finished version went live in 2019, with wonderful illustrations by my partner Nadir Gil Harlap.",
      "I published articles for about a year and got great responses, but it felt lonely. I wanted more people writing alongside me and the blog to become a community. That was the starting point for the Jukboxx app."] },
    { imgs: ["img/jukboxx-blog-1.webp", "img/jukboxx-blog-2.webp", "img/jukboxx-blog-3.webp", "img/jukboxx-blog-4.webp", "img/jukboxx-blog-5.webp", "img/jukboxx-blog-6.webp"], cols: 3 },
    { h: "The app", p: [
      "A colourful interface with playable playlist links and full articles written by users. A Mix button at the top brings up a fresh set of random articles and videos recommended by the influencers you follow."] },
    { imgs: ["img/jukboxx-blog-7.webp", "img/jukboxx-blog-8.webp"], cols: 2 }
  ]
},
{
  slug: "nisha-gardens",
  name: "Nisha Gardens",
  tag: "Web design · Webflow",
  line: "A clean, architectural website for a landscape design studio whose clients include architecture firms.",
  color: "#e9eee3", ink: "dark", accent: "#4f6b3a",
  cover: "img/nisha-cover.webp", youtube: "G-qEROhPAEY",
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
    { imgs: ["img/nisha-site-1.webp", "img/nisha-site-2.webp", "img/nisha-site-3.webp"], cols: 3, caption: "Designed and built in Webflow" }
  ]
},
{
  slug: "faceai",
  name: "FaceAI",
  tag: "Brand language · Website",
  line: "A new visual language and site for a security-tech company with cutting-edge tech that was hard to explain.",
  color: "#0b1b3d", ink: "light", accent: "#14d9ec",
  cover: "img/faceai-cover.webp", youtube: "787lDKdQLf0",
  link: "https://www.faceai.ai/",
  meta: { role: "UX/UI designer · Web developer", scope: "One-pager", launched: "2025" },
  blocks: [
    { h: "The challenge", p: [
      "FaceAI builds face-recognition technology for retail. The product was advanced, but the company struggled to present it clearly."] },
    { h: "What I did", p: [
      "I developed a new visual language alongside the site build, with futuristic animations that reflect how sophisticated the product is, and a one-page structure that gets to the point fast."] },
    { imgs: ["img/faceai-2.webp"], cols: 1 }
  ]
},
{
  slug: "bidud-360",
  name: "Bidud 360",
  tag: "Rebrand · Website",
  line: "A familiar-yet-futuristic rebrand and website for an ecological insulation materials company.",
  color: "#e7f5ec", ink: "dark", accent: "#1f9d55",
  cover: "img/bidud-cover.webp",
  link: "https://www.bidud360.co.il/",
  meta: { role: "UX/UI designer · Web developer", scope: "~25 pages", launched: "2024" },
  blocks: [
    { h: "The project", p: [
      "Bidud 360 supplies ecological construction and insulation materials. I redesigned the brand and the website, building a visual language that feels familiar to the construction world but looks ahead, and a modern site that quickly became a favourite with their customers."] },
    { imgs: ["img/bidud-logo.webp"], cols: 1 }
  ]
},
{
  slug: "bonopro",
  name: "BonoPro",
  tag: "Brand language · UX/UI · Illustration",
  line: "A light, playful brand for a philanthropy startup that made giving part of every online purchase.",
  color: "#f684a2", ink: "dark", accent: "#17b8a0",
  cover: "img/bonopro-cover.webp",
  meta: { role: "Brand designer · UX/UI designer", scope: "Brand language, shop dashboard, landing page", launched: "Unreleased" },
  blocks: [
    { h: "Giving, at checkout", p: [
      "BonoPro was a philanthropy startup with a simple idea: make donating as easy as shopping. Its add-on sat inside online shops, so a customer could add a small donation to a cause right at checkout, and the shop could see the good its customers were doing.",
      "Charity is usually presented as heavy and serious. The founders wanted the opposite: giving that feels light, joyful and a little bit fun."] },
    { imgs: ["img/bonopro-landing.webp"], cols: 1, caption: "Landing page: a donation step that lives inside the checkout" },
    { h: "Building the brand language with the founders", p: [
      "I worked closely with the founders to find a visual language for that lightness. We landed on hand-drawn hands as the brand's main character: a peace sign, an OK, a wave, each one a small gesture of doing good, drawn loose and expressive rather than corporate.",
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
  slug: "swipe",
  name: "Swipe",
  tag: "Branding · Mini-app · Pitch materials",
  line: "A brand, digital business-card mini-app and pitch materials that helped a solar-tech startup raise funds.",
  color: "#0f2a4a", ink: "light", accent: "#2fbf4a",
  cover: "img/swipe-cover.webp",
  meta: { role: "Team lead · Branding & marketing", scope: "Brand kit", launched: "2018" },
  blocks: [
    { h: "Where it started", p: [
      "Swipe is an engineering startup in solar energy. When I joined, it went by the generic abbreviation AFR and had no visual language at all."] },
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
  slug: "giventake",
  name: "Giventake",
  tag: "Product concept · Mobile app",
  line: "A local market app for small communities, with an optional community coin.",
  color: "#1a1033", ink: "light", accent: "#a78bfa",
  cover: "img/giventake-cover.webp",
  meta: { role: "Product designer", scope: "Mobile app concept", launched: "Ongoing" },
  blocks: [
    { p: ["Giventake is my ongoing effort to design a local market app that's easy to use and supports a wider range of transactions within a small community, encouraging local commerce, personal freedom and sustainability from the bottom up."] },
    { imgs: ["img/giventake-1.webp"], cols: 1 },
    { h: "The vision", p: [
      "Books about economics and sustainability got me thinking differently. Money only has value because we trust it, and the game rarely favours ordinary people.",
      "What if we embraced \"producerism\" instead: trusting a local, closed community coin that isn't tied to the global system, and producing, selling and buying with it, so wealth and power stay close to home?"] },
    { imgs: ["img/giventake-2.webp", "img/giventake-3.webp"], cols: 2 },
    { h: "Many iterations", p: ["Over a couple of years I built many versions and tested them with users, looking for something that works for very different kinds of people."] },
    { imgs: ["img/giventake-it-1.webp", "img/giventake-it-2.webp", "img/giventake-it-3.webp"], cols: 3 },
    { h: "User testing", quotes: [
      ["“I like the idea of an exchange app in a local coin, but you have to support regular money too, or no one will use it.”", "Ron Galili", "Senior Product Manager, Gilead Sciences"],
      ["“Why would people make something and sell it for a coin you just invented? You need to create a motivation to use it.”", "Yaron Sagi", "CEO, Plonter"],
      ["“Make it as easy as possible. When people are hungry, they want their food fast, with no fuss.”", "Ron Madar-Halevi", "Project Manager, Fuel Choices"]] },
    { h: "The app", p: [
      "For beginners it works like a regular delivery app, with all the community's food and service providers in one place. Experienced users unlock a second layer: the local coin, goods exchange, and community contests with prizes."] },
    { imgs: ["img/giventake-app-1.webp", "img/giventake-app-2.webp"], cols: 2 }
  ]
}
];

/* Music & soundtracks (YouTube ids, or "vimeo:ID") */
window.MUSIC = ["vimeo:285451842", "NGUPmVQR0gg", "q_FYNmmLft4", "0r7EiFC_6zI", "hHYiRud0-AI", "E_NcSLj2g0M", "wIAQCPQs_Gk"];
