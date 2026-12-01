/** Work detail pages (Work 10a). Bracketed values are placeholders — do not invent facts or link URLs. */

export type WorkLink = { label: string; href: string };

export type BodyBlock =
  | { type: "text"; title: string; paragraphs: string[] }
  | { type: "line"; title: string; items: string[] }
  | { type: "img"; file: string; alt: string; cap?: string }
  | { type: "pair"; files: [string, string]; alts?: [string, string]; cap?: string }
  /** 1–3 images in one row, matching the original Website multi-image rows. */
  | { type: "row"; files: string[]; alts?: string[]; cap?: string }
  | {
      type: "vid";
      vimeo: string;
      poster: string;
      title: string;
      duration: string;
      cap?: string;
      /** Play muted on hover / pause on leave (scroll + drone on Saṃsāra). */
      hoverPlay?: boolean;
    }
  | {
      type: "nine";
      items: { file: string; vimeo: string; label: string; n: string }[];
    };

export type WorkPage = {
  title?: string;
  medium?: string;
  cover?: string;
  coverAlt?: string;
  lead: string;
  spec: [string, string][];
  credits: string;
  links?: WorkLink[];
  blocks?: BodyBlock[];
  history: [string, string, string][];
};

export const workPages: Record<string, WorkPage> = {
  samsara: {
    title: "Saṃsāra",
    medium: "digital video, public art",
    cover: "samsara-cover.jpg",
    coverAlt:
      "Saṃsāra at night: nine glowing video panels framed by gilded columns across the Hyde Park Art Center facade",
    lead:
      "Saṃsāra questions our technological faith by revealing the algorithmic systems designed to trap us in endless cycles of creation and consumption. It symbolizes the digital temples we’ve built around technologies we’ve learned to worship but never to understand.",
    spec: [
      ["Year", "2025"],
      ["Medium", "digital video, public art"],
      ["Dimensions", "54 feet wide"],
      ["Commissioned by", "Hyde Park Art Center"],
      ["Duration", "30 seconds"],
    ],
    credits: "Curator: Teresa Silva\nInstallation: Liang He\nPhotography: Jonathan Michael Castillo\n3D Modeling: Max Toaster\nConcept & Direction: Amay Kataria\nUnreal Engine Programming: Amay Kataria",
    // Placeholder hrefs only — real URLs not supplied yet.
    links: [
      { label: "Inquire", href: "mailto:studio@amaykataria.com?subject=Inquiry%3A%20Samsara" },
    ],
    blocks: [
      {
        type: "text",
        title: "The work",
        paragraphs: [
          "The project is inspired by the nine genesis paintings by Michaelangelo in the Sistine Chapel vault. His narrative of creation, fall, and aftermath told through monumental architecture became an inspiration to create a new story: humanity’s relationship with nature and technology across past, present, and a speculative future.",
          "Nine video panels tell a story of “separation” - a movement from the past to a speculative future, a disembodiment of humanity from its surroundings and from itself. Nine is spiritually significant across traditions — nine months of gestation, nine circles, nine virtues. It represents completion before renewal, the perfect number for cycles. The architecture housing them fuses server racks with Corinthian columns revealing the digital infrastructure behind our virtual existence.",
        ],
      },
      {
        type: "img",
        file: "samsara-sistine-chapel.jpg",
        alt: "The nine Genesis paintings of the Sistine Chapel vault, laid out in a row",
        cap: "View of the Sistine Chapel vault: Michelangelo’s nine Genesis paintings",
      },
      {
        type: "pair",
        files: ["samsara-detail-1.jpg", "samsara-detail-2.jpg"],
        alts: [
          "Two Saṃsāra panels framed by gilded Corinthian columns",
          "Two more Saṃsāra panels: a burning city under drones and an overgrown landscape with a crashed aircraft",
        ],
        cap: "Saṃsāra, detail views",
      },
      {
        type: "vid",
        vimeo: "1150568543",
        poster: "samsara-poster-scroll.jpg",
        title: "Saṃsāra (scroll)",
        duration: "1:00",
        hoverPlay: true,
      },
      {
        type: "vid",
        vimeo: "1163403449",
        poster: "samsara-poster-aerial.jpg",
        title: "Saṃsāra (drone footage)",
        duration: "0:44",
        hoverPlay: true,
      },
      {
        type: "line",
        title: "The nine panels",
        items: [
          "Emergence",
          "Integration",
          "Awakening",
          "Expansion",
          "Interconnection",
          "Immersion",
          "Reckoning",
          "Collapse",
          "Renewal",
        ],
      },
      {
        type: "nine",
        items: [
          { n: "01", label: "Emergence", file: "samsara-01-emergence.webp", vimeo: "1150573959" },
          { n: "02", label: "Integration", file: "samsara-02-integration.webp", vimeo: "1150578844" },
          { n: "03", label: "Awakening", file: "samsara-03-awakening.webp", vimeo: "1150578873" },
          { n: "04", label: "Expansion", file: "samsara-04-expansion.webp", vimeo: "1150578901" },
          { n: "05", label: "Interconnection", file: "samsara-05-interconnection.webp", vimeo: "1150578929" },
          { n: "06", label: "Immersion", file: "samsara-06-immersion.webp", vimeo: "1150578958" },
          { n: "07", label: "Reckoning", file: "samsara-07-reckoning.webp", vimeo: "1150578985" },
          { n: "08", label: "Collapse", file: "samsara-08-collapse.webp", vimeo: "1150579018" },
          { n: "09", label: "Renewal", file: "samsara-09-renewal.webp", vimeo: "1150579042" },
        ],
      },
      {
        type: "text",
        title: "Two forms",
        paragraphs: [
          "Two forms are created for this work. Video Facade is A 40-foot wide, custom designed, site specific video piece with all nine panels in parallel, contained within a living architecture displayed as a large-scale public art project.",
          "Video Installation is nine sequential panels in an architectural frame, where parallel narratives becoming one linear journey in time.",
        ],
      },
      {
        type: "vid",
        vimeo: "1150572872",
        poster: "samsara-poster-portrait.jpg",
        title: "Saṃsāra (Portrait Installation)",
        duration: "0:30",
        hoverPlay: true,
      },
    ],
    history: [
      ["2028", "Saṃsāra, Mana Highlights Feature (upcoming)", "Chicago, IL"],
      ["2025", "Saṃsāra, Mutuality — Center Program Biennial Exhibition, Hyde Park Art Center", "Chicago, IL"],
    ],
  },
  shadowsoftime: {
    medium: "digital video",
    // Lead comes from works.json paragraphs via the page fallback when omitted — keep real project copy.
    lead:
      "This work is an evolution of my video work from the past called Janus Study (2020). For this work, the Timegrapher (2024) sculpture is repositioned in a meticulously crafted, hyper-realistic virtual world.",
    spec: [
      ["Year", "2024"],
      ["Medium", "digital video"],
      ["Dimensions", "1920 × 1080"],
      ["Commissioned by", "South Asia Institute"],
      ["Duration", "3 minutes 18 seconds"],
    ],
    credits:
      "Installation: Sydney Barofsky\nPhotography: Jonathan Michael Castillo\nConcept & Direction: Amay Kataria\nUnreal Engine Programming: Amay Kataria",
    blocks: [
      {
        type: "text",
        title: "About the work",
        paragraphs: [
          "In the first scene, a majestic sculpture stands atop a water stream with its heads resting on cliffs, overlooked by snow-capped mountains, trees, and birds. In contrast, a mystical hourglass is positioned within the aura of a cave, marking the passage of time with its luminescent sand. The video dances through the day in three movements: morning, afternoon, and evening, while oscillating between these two scenes.",
        ],
      },
      {
        type: "img",
        file: "gallery-01.jpg",
        alt: "Shadows of Time installation view",
        cap: "Shadows of Time installation view",
      },
      {
        type: "vid",
        vimeo: "972425893",
        poster: "cover.jpg",
        title: "Shadows of Time",
        duration: "3:18",
        hoverPlay: true,
      },
      {
        type: "pair",
        files: ["gallery-02.gif", "gallery-03.gif"],
        alts: ["External World versus Internal World", "External World versus Internal World"],
        cap: "External World versus Internal World",
      },
      {
        type: "img",
        file: "gallery-04.jpg",
        alt: "Daytime view",
        cap: "Daytime view",
      },
      {
        type: "img",
        file: "gallery-05.jpg",
        alt: "Afternoon view",
        cap: "Afternoon view",
      },
      {
        type: "img",
        file: "gallery-06.jpg",
        alt: "Evening view",
        cap: "Evening view",
      },
    ],
    history: [
      ["2026", "Simulacra and Simulation", "Bogota, Columbia"],
      ["2025", "Noise Festival", "Istanbul, Turkey"],
      ["2024", "What is Seen and Unseen: Mapping South Asian American Art in Chicago", "Chicago, IL"],
    ],
  },
  timegrapher: {
    lead:
      "This work was originally conceived as a 3D model during my collaboration with Phillip Mulliken for Janus Study (2020), where we reimagined the Janus heads by pulling them apart and intertwining them using computational tools. This created a poignant confrontation between the past and the future, with the present stretched out in a poetic display.",
    spec: [
      ["Year", "2024"],
      ["Medium", "Sculpture"],
      ["Dimensions", "[Dimensions]"],
      ["Materials", "[Materials]"],
    ],
    credits: "Photos: Jonathan Michael Castillo",
    history: [["2025", "Shadows of Time and Timegrapher, Noise Festival", "Istanbul, Turkey"]],
  },
  tug: {
    medium: "Sculpture, net art",
    lead:
      "The Tug is an artistic intervention that reinterprets the iconic lions at the Art Instituteof Chicago. Instead of being segregated in two corners of North & South, the sculpture confronts them together on a broken cross-section of a street bringing a new perspective to the symbolism.",
    spec: [
      ["Year", "2024"],
      ["Medium", "Sculpture, net art"],
      ["Dimensions", "[Dimensions]"],
      ["Materials", "[Materials]"],
    ],
    credits: "Collaborator: Braxton Myles",
    history: [["[Year]", "[Exhibition], [Venue]", "[City]"]],
  },
};
