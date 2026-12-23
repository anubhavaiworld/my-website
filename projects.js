/* Selected by Anubhav. Paths are relative for GitHub Pages and Vercel. */
const projects = [
  {
    "id": "quiet",
    "name": "The Shape of Quiet",
    "kind": "Simulator",
    "icon": "❧",
    "file": "quiet.html",
    "preview": "previews/quiet.jpg",
    "description": "Golden light, drifting dust and a small bird. Adjust the atmosphere.",
    "camera": false
  },
  {
    "id": "crossing",
    "name": "The Crossing",
    "kind": "Simulator",
    "icon": "❧",
    "file": "crossing.html",
    "preview": "previews/crossing.jpg",
    "description": "Shape routes and watch a herd cross a living wildlife sandbox.",
    "camera": false
  },
  {
    "id": "lights",
    "name": "Draw the Lights",
    "kind": "Simulator",
    "icon": "❧",
    "file": "lights.html",
    "preview": "previews/lights.jpg",
    "description": "Draw pixels to wake the rooms in a hundred-window city.",
    "camera": false
  },
  {
    "id": "fish",
    "name": "Fish Tracking",
    "kind": "Simulator",
    "icon": "❧",
    "file": "fish.html",
    "preview": "previews/fish.jpg",
    "description": "Explore a colourful fish school. Optional eye tracking steers with your gaze.",
    "camera": true
  },
  {
    "id": "ants",
    "name": "Ant Colony",
    "kind": "Simulator",
    "icon": "❧",
    "file": "ants.html",
    "preview": "previews/ants.jpg",
    "description": "Feed a colony, place chalk paths and watch the sandbox come alive.",
    "camera": false
  },
  {
    "id": "koi",
    "name": "Japanese Koi Garden",
    "kind": "Simulator",
    "icon": "❧",
    "file": "koi.html",
    "preview": "previews/koi.jpg",
    "description": "Feed the koi and explore a procedural Japanese garden.",
    "camera": false
  },
  {
    "id": "coast",
    "name": "Coastkeeper",
    "kind": "Simulator",
    "icon": "❧",
    "file": "coast.html",
    "preview": "previews/coast.jpg",
    "description": "Plan coastal defenses, simulate waves and coordinate recovery.",
    "camera": false
  },
  {
    "id": "seaplane",
    "name": "Halcyon Bay — Seaplane",
    "kind": "Simulator",
    "icon": "❧",
    "file": "seaplane.html",
    "preview": "previews/seaplane.jpg",
    "description": "Pilot a floatplane through Halcyon Bay, with missions and changing weather.",
    "camera": false
  },
  {
    "id": "window",
    "name": "Beyond — A Window That Fogs",
    "kind": "Creative corner",
    "icon": "❀",
    "file": "window.html",
    "preview": "previews/window.jpg",
    "description": "Fog and clear a video window with camera-driven breath and hand controls.",
    "camera": true
  },
  {
    "id": "snap",
    "name": "Snap Ignition",
    "kind": "Creative corner",
    "icon": "❀",
    "file": "snap.html",
    "preview": "previews/snap.jpg",
    "description": "Fingertip fire and Ghost Rider effects using hand and face tracking.",
    "camera": true
  },
  {
    "id": "type",
    "name": "Type Garden",
    "kind": "Creative corner",
    "icon": "❀",
    "file": "type.html",
    "preview": "previews/type.jpg",
    "description": "Plant words, grow flowers and compose botanical letterforms.",
    "camera": false
  },
  {
    "id": "storm",
    "name": "Storm Winch",
    "kind": "Game",
    "icon": "✣",
    "file": "storm.html",
    "preview": "previews/storm.jpg",
    "description": "Monochrome helicopter rescue across thirty sectors.",
    "camera": false
  },
  {
    "id": "tank",
    "name": "Tank Battle — Ironfield",
    "kind": "Game",
    "icon": "✣",
    "file": "tank.html",
    "preview": "previews/tank.jpg",
    "description": "Choose a chassis and defend your ground in Ironfield.",
    "camera": false
  },
  {
    "id": "beacon",
    "name": "Beacon — Lighthouse Keeper",
    "kind": "Game",
    "icon": "✣",
    "file": "beacon.html",
    "preview": "previews/beacon.jpg",
    "description": "Guide ships past the shoals as a lighthouse keeper.",
    "camera": false
  },
  {
    "id": "abyss",
    "name": "Abyssal Echo",
    "kind": "Game",
    "icon": "✣",
    "file": "abyss.html",
    "preview": "previews/abyss.jpg",
    "description": "A twenty-dive submarine rescue campaign in the dark.",
    "camera": false
  },
  {
    "id": "asteroid",
    "name": "Endless Asteroid Run",
    "kind": "Game",
    "icon": "✣",
    "file": "asteroid.html",
    "preview": "previews/asteroid.jpg",
    "description": "Pilot an interceptor through an endless asteroid field.",
    "camera": false
  },
  {
    "id": "galactic",
    "name": "Galactic Overdrive — 60 Sectors",
    "kind": "Game",
    "icon": "✣",
    "file": "galactic.html",
    "preview": "previews/galactic.jpg",
    "description": "A sixty-sector space combat campaign.",
    "camera": false
  },
  {
    "id": "dustline",
    "name": "Dustline Mobile",
    "kind": "Game",
    "icon": "✣",
    "file": "dustline.html",
    "preview": "previews/dustline.jpg",
    "description": "Build a defense across four fronts and sixteen missions.",
    "camera": false
  },
  {
    "id": "swamp",
    "name": "Swamp Hunter — Bloodlines",
    "kind": "Game",
    "icon": "✣",
    "file": "swamp.html",
    "preview": "previews/swamp.jpg",
    "description": "Explore the delta through a crocodile family’s life.",
    "camera": false
  },
  {
    "id": "flag",
    "name": "Capture the Flag 3D",
    "kind": "Game",
    "icon": "✣",
    "file": "flag.html",
    "preview": "previews/flag.jpg",
    "description": "Choose a player and team or watch a paintball match with automatic cameras and capture replays.",
    "camera": false
  },
  {
    "id": "night",
    "name": "Night Water",
    "kind": "Game",
    "icon": "✣",
    "file": "night.html",
    "preview": "previews/night.jpg",
    "description": "Pilot coastal rescue missions through the night.",
    "camera": false
  },
  {
    "id": "starforge",
    "name": "Starforge — Salvage Squadron",
    "kind": "Game",
    "icon": "✣",
    "file": "starforge.html",
    "preview": "previews/starforge.jpg",
    "description": "Build a ship, fight and salvage across a branching expedition.",
    "camera": false
  },
  {
    "id": "lantern-festival",
    "name": "Floating Lantern Festival",
    "kind": "Repo & Prompts Creator",
    "icon": "✣",
    "file": "lantern-festival.html",
    "preview": "previews/lantern-festival.jpg",
    "description": "Watch floating lanterns in a cinematic scene.",
    "camera": false
  },
  {
    "id": "magic-portal",
    "name": "Magic Portal",
    "kind": "Repo & Prompts Creator",
    "icon": "✣",
    "file": "magic-portal.html",
    "preview": "previews/magic-portal.jpg",
    "description": "Explore a low-poly portal at night.",
    "camera": false
  },
  {
    "id": "lantern-strait",
    "name": "Lantern Strait",
    "kind": "Repo & Prompts Creator",
    "icon": "✣",
    "file": "lantern-strait.html",
    "preview": "previews/lantern-strait.jpg",
    "description": "Open the standalone Lantern Strait experience.",
    "camera": false
  },
  {
    "id": "h-crab",
    "name": "07-YD H-CRAB",
    "kind": "Repo & Prompts Creator",
    "icon": "✣",
    "file": "h-crab.html",
    "preview": "previews/h-crab.jpg",
    "description": "View the interactive 3D model.",
    "camera": false
  },
  {
    "id": "howrah-fireworks",
    "name": "Howrah Bridge Fireworks",
    "kind": "Repo & Prompts Creator",
    "icon": "✣",
    "file": "howrah-fireworks.html",
    "preview": "previews/howrah-fireworks.jpg",
    "description": "Watch generative fireworks over Howrah Bridge.",
    "camera": false
  },
  {
    "id": "ever",
    "name": "ever. — A Collection of Us",
    "kind": "Couple",
    "icon": "✣",
    "file": "ever.html",
    "preview": "previews/ever.jpg",
    "description": "Explore a digital collection of shared memories.",
    "camera": false
  },
  {
    "id": "discs-studio",
    "name": "DISCS Studio",
    "kind": "Couple",
    "icon": "✣",
    "file": "discs-studio.html",
    "preview": "previews/discs-studio.jpg",
    "description": "Browse an editorial carousel gallery.",
    "camera": false
  },
  {
    "id": "orbit-studio",
    "name": "Orbit Studio",
    "kind": "Couple",
    "icon": "✣",
    "file": "orbit-studio.html",
    "preview": "previews/orbit-studio.jpg",
    "description": "Explore an interactive music discovery experience.",
    "camera": false
  },
  {
    "id": "basketball-live",
    "name": "Isometric Basketball Live",
    "kind": "Non Stop Simulator",
    "icon": "✣",
    "file": "basketball-live.html",
    "preview": "previews/basketball-live.jpg",
    "description": "Watch a 16-bit isometric basketball simulation.",
    "camera": false
  },
  {
    "id": "pixelsport-football",
    "name": "PixelSport Live Football",
    "kind": "Non Stop Simulator",
    "icon": "✣",
    "file": "pixelsport-football.html",
    "preview": "previews/pixelsport-football.jpg",
    "description": "Watch a live football simulation.",
    "camera": false
  },
  {
    "id": "garden-5",
    "name": "Love Garden",
    "kind": "Couple",
    "icon": "✣",
    "file": "garden-5.html",
    "preview": "previews/garden-5.jpg",
    "description": "Spend time in an interactive golden-hour garden.",
    "camera": false
  }
];
