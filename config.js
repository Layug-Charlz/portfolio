/* =====================================================================
   ✏️  EDIT EVERYTHING HERE — the whole site is built from this object.
   Media types: "image", "video", "audio", "youtube", "gallery"
   Swap the src URLs for your own files (e.g. "media/my-video.mp4").
   ===================================================================== */
// gallery helper: media("track-10/concept-shoot", ["abi", ...]) -> .webp paths
const media = (dir, names) => names.map(n => `assets/projects-media/${dir}/${n}.webp`);

const CONFIG = {
  // --- Identity & Branding ---
  brand: "zlrahc.",                    // wordmark in the nav + footer
  signature: "철수",                   // Hangul signature in the footer (set "" to hide)
  logoSound: true,                     // metallic clang when the floating About logo is clicked
  name: "Charlz Layug",
  role: "IT Student · Self-taught Multimedia Creative",
  tagline: "Graphic design, photography, videography and motion graphics, from concept shoots to final publication.",

  // --- Assets & Hero Media ---
  heroVideo: "",                       // optional: a video URL plays over the hero background
  logoMark: "assets/logo-mark.webp",   // flat transparent mark, recolored by CSS (nav, contact)
  logoBevel: "assets/logo-bevel.webp", // beveled red mark, big in the hero

  // --- About Section ---
  about: [
    "I'm an IT student and a self-taught multimedia creative, skilled in graphic design, photography, videography and motion graphics.",
    "Almost everything I know I learned hands-on as a creative in Lasallian Pointes N' Flexes Dance Company; managing its social media and building event branding, from concept shoots to final publication."
  ],

  // grouped skills shown in the About section; all of them also scroll in the red ticker
  skillGroups: [
    {
      group: "Design & Visual Identity",
      items: [
        "Graphic design",
        "Logo and poster design",
        "Publication materials",
        "Event branding",
        "Merchandise and apparel design"
      ]
    },
    {
      group: "Photography & Videography",
      items: [
        "Concept and portrait photoshoots",
        "Video shoots",
        "Camera operation",
        "Shoot planning and direction"
      ]
    },
    {
      group: "Post-Production & Motion",
      items: [
        "Photo editing",
        "Video editing",
        "Motion graphics",
        "LED AVPs"
      ]
    },
    {
      group: "Social Media",
      items: [
        "Content planning and management",
        "Account handling",
        "Publication scheduling"
      ]
    },
    {
      group: "Software",
      items: [
        "Adobe After Effects",
        "Adobe Premiere Pro",
        "Photoshop",
        "Illustrator",
        "Lightroom"
      ]
    }
  ],

  stats: [
    { value: "2×", label: "Social Media Manager terms" },
    { value: "2", label: "Event identities led" },
    { value: "2", label: "Seasonal specials shot & edited" }
  ],

  // --- Portfolio Projects ---
  // One card per event. "folders" become tabs inside the viewer; each folder is
  // { name, type, src, desc? } (desc falls back to the project's).
  // A project without folders just uses its own type/src. Card thumbs live in thumbs/.
  // size: how big the card is in the grid. Leave it out for a normal card, or:
  //   "wide" = 2 columns, "tall" = 2 rows, "large" = 2x2 (best for your headline work)
  // Card order = order in this list.
  projects: [
    {
      title: "Dance Series Track 10",
      size: "large",
      category: "Event Branding",
      thumb: "assets/projects-media/thumbs/track10-pubs.jpg",
      desc: "Media and Planning Committee, 2026. Main logo, main poster and most publication materials, concept and display-photo shoots, motion publications and the official event shirt, from pre-event to post-event.",
      folders: [
        { name: "Publications", type: "gallery", src: media("track-10/publications", ["main-publication", "banner", "banner-v2", "profile", "autonomicass-crew", "bawz", "pcds-sample"]) },
        { name: "Concept Shoot", type: "gallery", src: media("track-10/concept-shoot", ["charlz", "abi", "ana", "elle", "erielle", "leanna", "lyka", "migo", "yoshi", "zianne"]) },
        { name: "Display Photos", type: "gallery", src: media("track-10/display-photos", ["charlz", "abi", "ana", "elle", "erielle", "leanna", "lyka", "migo", "yoshi", "zianne"]) },
        { name: "Guests Teaser", type: "video", src: "assets/projects-media/track-10/guests-teaser.mp4" },
        { name: "Official Event Shirt", type: "image", src: "assets/projects-media/track-10/shirt-mockup.webp" }
      ]
    },
    {
      title: "Bawa’t Piyesa: Volume III",
      size: "tall",
      category: "Event Branding",
      thumb: "assets/projects-media/thumbs/bawat-pubs.jpg",
      desc: "Creatives Committee Head, 2025. Led the visual identity: main logo, main poster and most publication materials, the concept and display-photo shoots, and motion publications in After Effects and Premiere Pro.",
      folders: [
        { name: "Publications", type: "gallery", src: media("bawat-piyesa-3/publications", ["bawat-piyesa-volume-iii-4x5", "cover-photo", "profile-photo", "application-form-4-x-5", "registration-form-4-x-5", "choreo-class", "judges-teaser-4-x-5", "tickets-publication"]) },
        { name: "Display Photos", type: "gallery", src: media("bawat-piyesa-3/display-photos", ["charlz", "abi", "ana", "ara", "elle", "erielle", "gher", "josh", "kaida", "keisha", "kirby", "leanna", "lexie", "lyka", "mgee", "migo", "mikay", "nikki", "pie", "ria", "yoshi", "zianne"]) },
        { name: "Judges Reveal", type: "video", src: "assets/projects-media/bawat-piyesa-3/judges-reveal.mp4" }
      ]
    },
    {
      title: "LPNFDC Rebranding",
      category: "Photography",
      thumb: "assets/projects-media/thumbs/rebrand-a.jpg",
      desc: "Organized and directed the photo shoots for the dance company's rebranding each semester, behind the camera and through post-processing.",
      folders: [
        { name: "1st Semester", type: "gallery", src: media("lpnfdc/rebranding/1st-semester", ["charlz", "abi", "ana", "ara", "elle", "erielle", "gher", "josh", "kaida", "keisha", "kirby", "leanna", "lexie", "lyka", "mgee", "migo", "mikay", "nikki", "pie", "ria", "yanyan", "yell", "yoshi"]) },
        { name: "2nd Semester", type: "gallery", src: media("lpnfdc/rebranding/2nd-semester", ["charlz", "abi", "aisha", "ana", "ara", "cj", "elle", "erielle", "finn", "gher", "josh", "keisha", "kirby", "leanna", "lyka", "mgee", "migo", "mikay", "pie", "teacher-mon", "thirdy", "yanyan", "yoshi"]) }
      ]
    },
    {
      title: "LPNFDC Seasonal Specials",
      category: "Video",
      thumb: "assets/projects-media/thumbs/valentines.jpg",
      desc: "All camera work and post-production, shot and edited for release on the company's social media.",
      folders: [
        { name: "Valentine's Special", type: "video", src: "assets/projects-media/lpnfdc/specials/valentines-special-2026.mp4", desc: "February 2026. All camera work and post-production, shot and edited for release on the company's social media." },
        { name: "Christmas Special", type: "video", src: "assets/projects-media/lpnfdc/specials/christmas-special-2025.mp4", desc: "December 2025. All camera work and post-production, shot and edited for release on the company's social media." }
      ]
    },
    {
      title: "Wang x Snow",
      category: "Video",
      type: "video",
      src: "assets/projects-media/wang-x-snow/wang-x-snow.mp4",
      thumb: "assets/projects-media/thumbs/wang-x-snow.jpg",
      desc: "Dance video, shot and edited." // TODO: add a proper description
    }
  ],

  // --- Experience Timeline ---
  experience: [
    {
      year: "2025 — 2027",
      title: "Social Media Manager",
      place: "Lasallian Pointes N’ Flexes Dance Company",
      desc: "Appointed for two consecutive terms (2025–2026 and 2026–2027). I hold and manage the company's official accounts and oversee everything published on its platforms. I organized and directed the photo and video shoots for the company's rebranding, working behind the camera and handling post-processing and editing, and I design its graphic publications, including recruitment materials."
    },
    {
      year: "2026",
      title: "Media and Planning Committee",
      place: "Dance Series Track 10",
      desc: "Designed the event's main logo, main poster and most of its publication materials. Directed the concept photoshoots and members' display-photo shoots, produced static and motion publications and LED AVPs from pre-event to post-event, and designed the official event shirt."
    },
    {
      year: "Dec 2025 & Feb 2026",
      title: "Camera & Post-Production",
      place: "LPNFDC Christmas & Valentine's Specials",
      desc: "Handled all camera work and post-production, shooting the footage and editing the final content for release on the company's social media."
    },
    {
      year: "2025",
      title: "Creatives Committee Head",
      place: "Bawa’t Piyesa: Volume III",
      desc: "Led the event's visual identity: main logo, main poster and most publication materials. Directed the concept and display-photo shoots, produced static and motion publications in After Effects and Premiere Pro across pre-event, event-proper and post-event, and created the LED AVPs shown during the performance."
    },
    {
      year: "2024 — 2025",
      title: "Social Media Committee Member",
      place: "Lasallian Pointes N’ Flexes Dance Company",
      desc: "Joined the social media committee, the start of my work on the company's content and platforms."
    }
  ],

  // --- Contact & Social Links ---
  email: "charlz.layug@gmail.com",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/zlrahc_" },
    { label: "LinkedIn", url: "#" } // placeholder: replace with your LinkedIn URL
  ]
};