/*
  ============================================================
  PROJECTS — edit this file to fill in your portfolio.
  ============================================================
  Each project becomes a card on the home page and its own
  case-study page at project.html?id=<id>.

  Fields:
    id         short, unique, no spaces (used in the URL)
    title      project name
    tagline    one-line pitch shown on the card
    studio     studio you made it with
    period     when you worked on it, e.g. "Aug 2025 – Oct 2026"
    role       your role / job title on the project
    tools      list of engines / tools
    platform   e.g. "PC", "Web", "Mobile"
    cover      image path or URL (leave "" for a neutral placeholder)
    coverFit   "cover" (default, fills the frame) or "contain"
               (centres a logo/icon on a plain background)
    tags       short labels shown on the card
    links      buttons on the case study: { label, url }
    overview   paragraph(s) introducing the game
    sections   case-study sections: { heading, body, image? }
               body can be a string or a list of strings (paragraphs)
    gallery    extra images: { src, caption }
    stamp      the game's postage stamp (see js/stamps.js):
               { emblem, color, accent, label, logo }
               logo puts the game's logo on the stamp; emblem is the
               drawn fallback when there's no logo

  Cover images in assets/images/ were taken from the official
  store pages (Google Play, Steam, YouTube trailer). Swap them
  for your own screenshots whenever you like.
*/

const PROJECTS = [
  {
    id: "ludo-hero",
    stamp: { emblem: "dice", color: "#7B3FE4", accent: "#FFD23F", label: "Ludo Hero", logo: { src: "assets/images/ludo-hero/stamp.png", fit: "slice" } },
    title: "Ludo Hero",
    tagline: "A casual free-to-play board game on mobile, published as Board Hero - Ludo Adventure.",
    studio: "Qila Games",
    period: "Sep 2025 – Oct 2026",
    role: "Senior Game Designer",
    tools: [],
    platform: "Mobile",
    cover: "assets/images/ludo-hero/cover.jpg",
    tags: ["Meta Progression", "LiveOps", "FTUE"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.qilagames.ludohero" },
      { label: "Watch trailer", url: "https://www.youtube.com/watch?v=pz3JBlM31jY" },
    ],
    overview:
      "Senior Game Designer on Ludo Hero, a casual F2P board game on mobile. I owned meta progression, LiveOps and onboarding.",
    sections: [
      {
        heading: "Meta progression",
        body: [
          "Owned meta progression across 20 villages, including layouts, build-cost curves and unlock pacing, and worked on the core loop.",
          "Diagnosed a progression stall at village 4 and retuned surfacing, raising village-5 reach from 40% to 70%.",
        ],
      },
      {
        heading: "LiveOps",
        body: [
          "Owned the LiveOps roadmap (seasonal events, Season Pass tracks and lifecycle-based offers), shipping 2 events per quarter.",
          "Live events lifted event-week DAU by 8% and drove 12% of IAP revenue.",
        ],
      },
      {
        heading: "Onboarding (FTUE)",
        body: "Designed and shipped the FTUE end to end, including a scripted first-roll sequence and config-driven tutorial gates, which raised tutorial completion by 6%.",
      },
    ],
    gallery: [],
  },
  {
    id: "scoop-up",
    stamp: { emblem: "cone", color: "#FF8FB1", accent: "#FFF1C9", label: "Scoop Up!", logo: { src: "assets/images/scoop-up/stamp.png", fit: "slice" } },
    title: "Scoop Up!",
    tagline: "A fast-paced multiplayer game in Meta Horizon Worlds about catching Flavour Monsters as a team.",
    studio: "Freelance",
    period: "Oct 2024 – Aug 2025",
    role: "Game Designer (Freelance)",
    tools: [],
    platform: "Meta Horizon Worlds (Mobile & VR)",
    cover: "assets/images/scoop-up/cover.jpg",
    tags: ["Game Design", "Multiplayer"],
    links: [
      { label: "Meta Horizon", url: "https://horizon.meta.com/world/881392728384664/" },
    ],
    overview:
      "Scoop Up! is a fast-paced multiplayer world in Meta Horizon Worlds where teamwork, timing and accuracy matter: players chase down Flavour Monsters and work together to catch the right ones. I took it from vertical-slice design through production to a playable MVP in a single 4-week cycle.",
    sections: [
      {
        heading: "My role",
        body: "As the freelance game designer, I owned the vertical-slice design and stayed with it through production, all the way to the MVP.",
      },
      {
        heading: "A vertical slice in 4 weeks",
        body: [
          "The whole cycle, from design to a playable MVP, ran in 4 weeks.",
          "The vertical slice set out the core loop of chasing and catching Flavour Monsters as a team, and that loop became the base of the MVP.",
        ],
      },
      {
        heading: "Playtest, change, repeat",
        body: "I ran playtests throughout the cycle and fed the results straight back into the design. Every change that came out of playtesting went into the MVP before the 4 weeks were up.",
      },
    ],
    gallery: [],
  },
  {
    id: "hitwicket",
    stamp: { emblem: "cricket", color: "#0E2A4F", accent: "#F2D49B", label: "Hitwicket", logo: { src: "assets/images/hitwicket/stamp.png", fit: "meet", pad: 2 } },
    title: "Hitwicket",
    tagline: "A cricket strategy game on mobile.",
    studio: "Metasports Media",
    period: "Oct 2023 – Sep 2024",
    role: "Game Designer",
    tools: [],
    platform: "Mobile",
    cover: "assets/images/hitwicket/cover.png",
    tags: ["System Design", "Character Design", "Meta Progression", "LiveOps", "Content Design"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=cricketgames.hitwicket.strategy" },
    ],
    overview: "Game Designer on Hitwicket, working on social systems, live events and Season Pass characters.",
    sections: [
      {
        heading: "Social systems",
        body: "Shipped the game's first player-to-player systems (friend lists, player profiles and co-op mode), lifting D30 retention from 6.2% to 7.6%, validated via A/B test.",
      },
      {
        heading: "Live events",
        body: "Designed 3 new event formats and their reward tables, run on a weekly live rotation with 55% event participation.",
      },
      {
        heading: "Character design",
        body: "Designed 12 cricketer characters and kits across 12 Season Pass seasons, timed to the LiveOps content calendar, with a 3.8% average pass purchase rate among MAU.",
      },
    ],
    gallery: [],
  },
  {
    id: "looney-tunes-world-of-mayhem",
    stamp: { emblem: "bomb", color: "#24509C", accent: "#FFD23F", label: "World of Mayhem", logo: { src: "assets/images/looney-tunes-world-of-mayhem/stamp.png", fit: "meet", pad: 0 } },
    title: "Looney Tunes World of Mayhem",
    tagline: "A turn-based character-collection RPG on mobile.",
    studio: "Scopely",
    period: "Mar 2023 – Jun 2023",
    role: "Associate Designer (Contract)",
    tools: [],
    platform: "Mobile",
    cover: "assets/images/looney-tunes-world-of-mayhem/cover.png",
    tags: ["Character Design", "Combat Design"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.aqupepgames.projectpepe" },
    ],
    overview: "Contract Associate Designer at Scopely on Looney Tunes World of Mayhem, a hero collector RPG, focused on character kits and combat balance.",
    sections: [
      {
        heading: "Combat balance",
        body: "Balanced character kits using spreadsheet damage models, validated through internal playtests.",
      },
      {
        heading: "Character design",
        body: [
          "Reworked 8 legacy characters for the season meta.",
          "Pitched new character kits for upcoming releases.",
        ],
      },
    ],
    gallery: [],
  },
  {
    id: "unannounced-battle-racer",
    stamp: { emblem: "flag", color: "#FF5A1F", accent: "#FFD23F", label: "Battle Racer", logo: { src: "assets/images/unannounced-battle-racer/cover.webp", fit: "slice", crop: [615, 80, 760, 806], size: [2000, 947] } },
    title: "Unannounced Battle Racer",
    tagline: "An unannounced battle racing game on mobile.",
    studio: "Mayhem Studios",
    period: "Jan 2022 – Jan 2023",
    role: "Game Designer II",
    tools: [],
    platform: "Mobile",
    cover: "assets/images/unannounced-battle-racer/cover.webp",
    tags: ["System Design", "Gameplay", "Combat Design", "Character Design"],
    links: [],
    overview: "Game Designer II on an unannounced mobile battle racer, driving core feature and system design from vision docs to playable builds.",
    sections: [
      {
        heading: "Feature & system design",
        body: "Drove core feature and system design end to end, from vision docs to playable builds, working with art, engineering and production.",
      },
      {
        heading: "Playtesting",
        body: "Tuned progression and controls across 30+ playtest rounds to keep a low entry barrier and a high skill ceiling.",
      },
    ],
    gallery: [],
  },
  {
    id: "crimson-tactics",
    stamp: { emblem: "banner", color: "#2B1B1F", accent: "#E9C46A", label: "Crimson Tactics", logo: { src: "assets/images/crimson-tactics/stamp.png", fit: "meet", pad: 5 } },
    title: "Crimson Tactics: The Rise of The White Banner",
    tagline: "A narrative turn-based tactics RPG on PC.",
    studio: "Black March Studios",
    period: "Aug 2021 – Oct 2021",
    role: "Game / Narrative Designer (Contract)",
    tools: [],
    platform: "PC",
    cover: "assets/images/crimson-tactics/cover.jpg",
    tags: ["Narrative Design"],
    links: [
      { label: "Steam", url: "https://store.steampowered.com/app/1480810/Crimson_Tactics_The_Rise_of_The_White_Banner/" },
    ],
    overview: "Contract game and narrative designer at Black March Studios on Crimson Tactics: The Rise of The White Banner, a narrative turn-based tactics RPG.",
    sections: [
      {
        heading: "Narrative",
        body: "Wrote the first 4 acts of the story: about 80,000 words of dialogue.",
      },
      {
        heading: "Gameplay design",
        body: "Designed unit abilities, encounter layouts and mission objectives.",
      },
    ],
    gallery: [],
  },
  {
    id: "daily-themed-crossword",
    stamp: { emblem: "grid", color: "#F5C400", accent: "#1b1b1b", label: "Crossword", logo: { src: "assets/images/daily-themed-crossword/stamp.jpg", fit: "slice" } },
    title: "Daily Themed Crossword",
    tagline: "A casual crossword puzzle game on mobile.",
    studio: "PlaySimple Games",
    period: "Mar 2020 – May 2021",
    role: "Design Trainee",
    tools: [],
    platform: "Mobile",
    cover: "assets/images/daily-themed-crossword/icon.jpg",
    coverFit: "contain",
    tags: ["Content Design", "Feature Design"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=in.crossy.daily_crossword" },
    ],
    overview: "Design Trainee at PlaySimple Games on Daily Themed Crossword, a casual word puzzle game on mobile.",
    sections: [
      {
        heading: "Features",
        body: "Designed engagement features and mini-games.",
      },
      {
        heading: "Content",
        body: "Ran the crossword content pipeline.",
      },
      {
        heading: "Data",
        body: "Tested design changes against retention KPIs.",
      },
    ],
    gallery: [],
  },
  {
    id: "rummy-culture",
    stamp: { emblem: "cards", color: "#0FA3A3", accent: "#ffffff", label: "Rummy Culture", logo: { src: "assets/images/rummy-culture/logo.webp", fit: "meet", pad: 3 } },
    title: "Rummy Culture - Social Revamp",
    tagline: "A social revamp of an online rummy app.",
    studio: "Gameskraft",
    period: "Jul 2019 – Dec 2019",
    role: "Game Researcher & Experience Designer (Intern)",
    tools: [],
    platform: "Mobile",
    cover: "assets/images/rummy-culture/logo.webp",
    coverFit: "contain",
    tags: ["Experience Design", "Feature Design"],
    links: [],
    overview:
      "Rummy Culture is an online rummy game by Gameskraft. As a game researcher and experience design intern, I worked on its social revamp: adding social interaction between players and updating how the game flowed.",
    sections: [
      {
        heading: "Social system structure",
        body: "Built the structure for the game's social system, laying the base for social interaction between players that other social features could build on.",
      },
      {
        heading: "Player profiles",
        body: "Built the whole player profile system from the ground up, giving every player a social identity in the game.",
      },
      {
        heading: "User experience flow",
        body: "Updated the game's old user experience flow, reworking the journey through the game to fit the new social layer.",
      },
    ],
    gallery: [],
  },
];
