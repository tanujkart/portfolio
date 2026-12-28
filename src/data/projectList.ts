// The cards on /projects. Adding a project to the list = adding one object here, in display
// order (newest first by end date; when dates overlap, the longer project goes on top). `slug` ties a card to its entry in projects.ts, which still owns the
// /projects/[slug] page; a project flagged `hidden` there is skipped. Text is rendered
// exactly as written below.

export type ListLinkKind =
  | "site"
  | "github"
  | "video"
  | "devpost"
  | "doc"
  | "journal"
  | "presentation";

export type ListLink = { kind: ListLinkKind; href: string };

/** fe purple, be green, hw coral, ai pink, db blue, sci teal. */
export type SkillCategory = "fe" | "be" | "hw" | "ai" | "db" | "sci";

export type Skill = { label: string; category: SkillCategory };

export type ListImage = {
  /** Under public/, /projects/<slug>.<ext>. */
  src: string;
  alt: string;
  /** Pixel size. Only needed for images in a row with extraImages, so each gets its own width. */
  width?: number;
  height?: number;
};

export type ListedProject = {
  slug: string;
  name: string;
  date: string;
  /** One-line description shown under the name on the collapsed row. */
  tagline: string;
  /** 2 to 3 bullets. */
  bullets: string[];
  skills: Skill[];
  /** Cover image. Without one the card draws a tinted placeholder. */
  image?: ListImage;
  /** More screenshots. With these, the cover and extras sit in one row, each as wide as its aspect ratio needs (give every image a width and height). */
  extraImages?: ListImage[];
  /** Placeholder tint when it should differ from the most common skill colour. */
  placeholderColor?: SkillCategory;
  /** Fill colour for the bars around a "contain"-fitted image. Default #f1efe9. */
  imageBg?: string;
  /** Zoom, default 1. Above 1 enlarges the image inside the clipped frame. */
  imageScale?: number;
  /** CSS object-position, default "center". Shifts the image, most useful once scaled. */
  imagePosition?: string;
  links: ListLink[];
};

// Card images are fitted whole (object-fit: contain) into a 16:9 frame, so nothing is ever
// cropped. Three optional per-project fields tune how an image sits in that frame:
//   imageBg        solid colour behind the image, shown as bars where the aspect ratio does not
//                  match 16:9. Match it to the image's own background so the bars disappear.
//   imageScale     1 = whole image. Try 1.1 to 1.2 for a small subject; anything the scale
//                  pushes past the frame is clipped, so check the edges after changing it.
//   imagePosition  object-position, e.g. "center 30%" or "left center". Shifts the image
//                  inside the frame; it only shows once the image is scaled up.
// Projects with no `image` draw a tinted placeholder and ignore all three.

export const PROJECT_LIST: ListedProject[] = [
  {
    slug: "onbrdy",
    name: "Onbrdy",
    date: "may to dec 2026",
    tagline: "Company brain that builds a personalized ramp plan for each new hire",
    bullets: [
      "Company brain that connects to a team's tools (GitHub, Slack, Notion, Google Workspace) and builds a personalized ramp plan for each new hire",
      "Digs through real work like code, past discussions, and incident history, so new hires get the context they need to start contributing",
      "Running with three pilot companies, after conversations with 30+ startups",
      "Backed by the 1789 Student Venture Fund, Visible Ventures, and NVIDIA Inception Program",
    ],
    skills: [
      { label: "next.js", category: "fe" },
      { label: "python", category: "be" },
      { label: "fastapi", category: "be" },
      { label: "supabase", category: "db" },
      { label: "pgvector", category: "db" },
      { label: "claude api", category: "ai" },
      { label: "knowledge graph", category: "ai" },
    ],
    image: {
      src: "/projects/onbrdy.jpg",
      alt: "Screenshot of the onbrdy landing page: \"Your company brain for onboarding\"",
    },
    links: [{ kind: "site", href: "https://onbrdy.com" }],
  },
  {
    slug: "decipher",
    name: "Decipher",
    date: "dec 2026",
    tagline: "Translation safety checker for medication and discharge instructions",
    bullets: [
      "Web app that translates English medication and discharge instructions into Spanish and Vietnamese, then flags risky translations for human interpreter review",
      "Back-translates each result and compares it to the original in plain Python with no LLM judgment, catching dose, unit, frequency, drug, and duration mismatches",
      "Logs every decision in a hash-chained audit trail; built with IBM Bob for a hackathon, on synthetic data only and not clinically validated",
    ],
    skills: [
      { label: "python", category: "be" },
      { label: "fastapi", category: "be" },
      { label: "react", category: "fe" },
      { label: "llm pipelines", category: "ai" },
      { label: "healthcare safety", category: "sci" },
    ],
    image: {
      src: "/projects/decipher.jpg",
      alt: "Screenshot of the Decipher landing page: \"Doctor's orders, decoded.\"",
    },
    imageBg: "#f6f5f0",
    links: [
      { kind: "site", href: "https://decipher-ibm.vercel.app/" },
      { kind: "video", href: "https://youtu.be/mACEgmTKiMQ" },
      { kind: "github", href: "https://github.com/tanujkart/decipher" },
    ],
  },
  {
    slug: "synced",
    name: "Synced",
    date: "sep to nov 2026",
    tagline: "NFC keychain tag that gives first responders a patient's health profile",
    bullets: [
      "NFC keychain tag linked to an encrypted, patient-controlled health profile that first responders can pull up in an emergency",
      "Tag works without wifi or cell service, and the profile updates as new health information comes in",
      "Designed for uninsured, migrant, and unstably housed patients; pitched at the UNC Gillings School competition with a working prototype",
    ],
    skills: [
      { label: "nfc", category: "hw" },
      { label: "encryption", category: "be" },
      { label: "front end", category: "fe" },
    ],
    // Temporary: a video thumbnail. Replace with a prototype photo at /projects/synced.jpg.
    image: {
      src: "/projects/synced.jpg",
      alt: "Frame from the Synced pitch video: a team member on a sofa with a connected-document graphic overlaid",
    },
    links: [{ kind: "video", href: "https://youtu.be/NOHQLEZcKQA" }],
  },
  {
    slug: "registar",
    name: "RegiSTAR",
    date: "nov 2026",
    tagline: "Semester scheduler and 4-year planner built on real UNC Class Search and catalog data",
    bullets: [
      "Builds semester schedules from about 13,000 real Spring 2027 sections, with filters for earliest start time, no Fridays, open seats and credit range",
      "Plans all four years with prerequisite checks parsed from catalog text, fall-only and spring-only offering warnings, and study abroad terms",
      "Tracks progress toward the major, IDEAs in Action gen eds and minors, using scraped catalog requirements for the CS, biology and psychology majors and UNC's undergraduate minors",
    ],
    skills: [
      { label: "javascript", category: "fe" },
      { label: "node.js", category: "be" },
      { label: "web scraping", category: "db" },
      { label: "html", category: "fe" },
      { label: "css", category: "fe" },
    ],
    image: {
      src: "/projects/registar-scheduler.jpg",
      alt: "RegiSTAR semester scheduler showing a weekly calendar of a generated Spring 2027 schedule",
      width: 800,
      height: 800,
    },
    extraImages: [
      {
        src: "/projects/registar-progress.jpg",
        alt: "RegiSTAR graduation progress page with a pie chart of requirements completed, in progress and still to go",
        width: 800,
        height: 800,
      },
      {
        src: "/projects/registar-planner.jpg",
        alt: "RegiSTAR 4-year plan with credit totals and the Fall 2026 semester's courses",
        width: 800,
        height: 800,
      },
    ],
    links: [
      { kind: "site", href: "https://registar-unc.vercel.app/" },
      { kind: "github", href: "https://github.com/tanujkart/registar" },
    ],
  },
  {
    slug: "reachcare",
    name: "ReachCare",
    date: "oct 2026",
    tagline: "Picks free mobile clinic sites and texts residents in their own language",
    bullets: [
      "Scores 2,637 census tracts on health need and transportation barriers, then picks free mobile clinic sites with a greedy coverage algorithm",
      "Reruns site selection across seven need versus access weightings so planners can see which recommendations hold up",
      "Texts nearby residents when a clinic is scheduled and replies to texts and voice notes in their own language",
    ],
    skills: [
      { label: "python", category: "be" },
      { label: "numpy", category: "ai" },
      { label: "node.js", category: "be" },
      { label: "javascript", category: "fe" },
      { label: "gemini api", category: "ai" },
      { label: "voice ai", category: "ai" },
      { label: "geospatial analysis", category: "sci" },
    ],
    image: {
      src: "/projects/reachcare.jpg",
      alt: "reachcare simulation result: a map of census tracts around a hospital with three suggested clinic sites",
    },
    imageBg: "#ffffff",
    imageScale: 1.12,
    links: [
      { kind: "site", href: "https://reachcare.vercel.app/" },
      { kind: "github", href: "https://github.com/jimmxchen/ReachCare" },
      { kind: "video", href: "https://youtu.be/Fim365-ljyM" },
      { kind: "devpost", href: "https://devpost.com/software/reach-17fimz" },
    ],
  },
  {
    slug: "confluence",
    name: "Confluence",
    date: "oct 2026",
    tagline: "Finds federal grants NC state agencies can actually win, with the evidence shown",
    bullets: [
      "Matches each open federal grant against an agency's strategic plan, project needs and past awards, and quotes the exact eligibility rules and blockers",
      "In a replay of 2024 and 2025, flagged 67 of the 103 grants nine NC agencies later won before the awards were made",
      "Lets staff claim grants, get deadline alerts and a pre-filled OSBM notification draft, and tunes its ranking from their votes",
    ],
    skills: [
      { label: "python", category: "be" },
      { label: "streamlit", category: "fe" },
      { label: "scikit-learn", category: "ai" },
      { label: "tf-idf", category: "ai" },
      { label: "azure", category: "be" },
      { label: "grants.gov api", category: "db" },
      { label: "usaspending api", category: "db" },
    ],
    image: {
      src: "/projects/confluence-evidence.jpg",
      width: 1100,
      height: 619,
      alt: "Slide from the Confluence presentation: 67 grants the agencies later won, flagged in advance",
    },
    imageBg: "#ffffff",
    extraImages: [
      {
        src: "/projects/confluence-demo.jpg",
        alt: "Slide from the Confluence presentation showing a grant match checked on five criteria",
        width: 1100,
        height: 619,
      },
    ],
    links: [
      { kind: "journal", href: "/projects/confluence/Confluence_Field_Notes.pdf" },
      {
        kind: "presentation",
        href: "/projects/confluence/Confluence_Presentation.pdf",
      },
      { kind: "github", href: "https://github.com/tanujkart/confluence/" },
    ],
  },
  {
    slug: "hotspot",
    name: "HOTSPOT",
    date: "jan 2025 to may 2026",
    tagline: "Early warning for harmful algal blooms from satellite data",
    bullets: [
      "Combines MODIS Aqua satellite data with World Ocean Atlas phosphate records to flag harmful algal bloom conditions early",
      "Ensemble of logistic regression and random forest, scored with spatially blocked cross-validation and a penalty that treats a missed bloom as five times worse than a false alarm",
      "Mentored by Dr. Daniel Egger at Duke; presented at the NCSSM Research Symposium",
    ],
    skills: [
      { label: "python", category: "be" },
      { label: "remote sensing", category: "sci" },
      { label: "time-series modeling", category: "sci" },
      { label: "machine learning", category: "ai" },
    ],
    image: {
      src: "/projects/hotspot.jpg",
      width: 1024,
      height: 1024,
      alt: "hotspot cover illustration: a surface with red peaks above translucent grid columns",
    },
    imageBg: "#ffffff",
    imageScale: 1.05,
    extraImages: [
      {
        src: "/projects/hotspot-map.jpg",
        alt: "Map of the world split into 10 by 10 degree blocks, red for training regions and blue for testing regions, used for spatially blocked cross-validation",
        width: 1400,
        height: 699,
      },
    ],
    links: [
      { kind: "doc", href: "https://tanujk.com/research/hotspot-paper.pdf" },
    ],
  },
  {
    slug: "4-bit-adder-subtractor",
    name: "4-bit Adder/Subtractor",
    date: "apr to may 2026",
    tagline: "Physical circuit that adds and subtracts 4-bit numbers",
    bullets: [
      "Physical circuit that adds and subtracts two 4-bit numbers, switching modes with a single toggle",
      "Subtraction uses XOR gates to invert the second input plus a carry-in of 1, implementing two's complement",
      "Results show on LEDs and seven-segment displays, built from TTL logic chips for an electrical engineering final project",
    ],
    skills: [
      { label: "digital logic", category: "hw" },
      { label: "circuit design", category: "hw" },
      { label: "hardware debugging", category: "hw" },
    ],
    image: {
      src: "/projects/4-bit-adder-subtractor.jpg",
      alt: "4-bit adder/subtractor circuit built on breadboards with seven-segment displays",
    },
    imageBg: "#484f51",
    imageScale: 1.12,
    links: [
      {
        kind: "doc",
        href: "https://tanujk.com/projects/4-bit-adder-subtractor.pdf",
      },
    ],
  },
  {
    slug: "nemo",
    name: "NEMO",
    date: "mar 2026",
    tagline: "Small sensor submarine with a live 3D ocean dashboard",
    bullets: [
      "Small submarine carrying temperature, turbidity, and pH sensors on an ESP32, sending readings with GPS location and time",
      "Live dashboard maps readings on a 3D and 2D globe with ocean color mapping and click-to-measure",
      "Built at SMathHacks 2026 as a prototype; sensor calibration is the next step",
    ],
    skills: [
      { label: "embedded systems", category: "hw" },
      { label: "c++", category: "hw" },
      { label: "iot", category: "hw" },
      { label: "3d printing", category: "hw" },
      { label: "data visualization", category: "fe" },
    ],
    image: {
      src: "/projects/nemo.jpg",
      width: 1280,
      height: 806,
      alt: "nemo mini submarine prototype on a table",
    },
    imageBg: "#c9b595",
    extraImages: [
      {
        src: "/projects/nemo-site.jpg",
        alt: "Screenshot of the NEMO dashboard: a 3D globe colored by ocean temperature with the float trajectory",
        width: 1280,
        height: 720,
      },
    ],
    links: [
      { kind: "site", href: "https://nemo-brown.vercel.app/" },
      { kind: "github", href: "https://github.com/tanujkart/nemo" },
      { kind: "video", href: "https://youtu.be/F3uLsprVWcY" },
      { kind: "devpost", href: "https://devpost.com/software/nemo-7vrum0" },
    ],
  },
  {
    slug: "thinkclear",
    name: "ThinkClear",
    date: "jul to dec 2025",
    tagline: "Smart glasses that recognize faces for people with memory loss",
    bullets: [
      "Smart glasses on a Raspberry Pi that recognize faces and surface who someone is for people with memory loss",
      "Companion caregiver dashboard backed by a Flask API",
      "Started at Penn's Management and Technology Summer Institute; reached 400K+ web interactions in 7 days",
    ],
    skills: [
      { label: "computer vision", category: "ai" },
      { label: "embedded systems", category: "hw" },
      { label: "python", category: "be" },
      { label: "flask", category: "be" },
      { label: "next.js", category: "fe" },
    ],
    image: {
      src: "/projects/thinkclear.jpg",
      width: 640,
      height: 360,
      alt: "Slide from the thinkclear video showing the smart glasses and their camera module",
    },
    extraImages: [
      {
        src: "/projects/thinkclear-site.jpg",
        alt: "Screenshot of the ThinkClear companion app dashboard with Familiar Faces, Memory Game, Journal and Progress",
        width: 1100,
        height: 928,
      },
    ],
    links: [
      { kind: "video", href: "https://youtu.be/kr45kQ00uWc" },
      { kind: "devpost", href: "https://devpost.com/software/thi-k-clear" },
    ],
  },
  {
    slug: "memo",
    name: "Memo",
    date: "aug to dec 2025",
    tagline: "Wearable recorder that turns speech into structured notes",
    bullets: [
      "Wearable recorder built on a Raspberry Pi that captures speech and turns it into structured notes",
      "Paired with a React Native companion app",
      "Funded by the NCSSM Colopy Entrepreneurship Fund",
    ],
    skills: [
      { label: "embedded systems", category: "hw" },
      { label: "speech-to-text", category: "ai" },
      { label: "react native", category: "fe" },
      { label: "product design", category: "fe" },
    ],
    image: {
      src: "/projects/memo-home.jpg",
        width: 648,
        height: 1336,
      alt: "Screenshot of the Memo app home screen running in a browser",
    },
    extraImages: [
      {
        src: "/projects/memo-agents.jpg",
        width: 648,
        height: 1336,
        alt: "Screenshot of the Memo app's Agents tab, where you ask questions about your memos",
      },
      {
        src: "/projects/memo-usecase.jpg",
        width: 1280,
        height: 720,
        alt: "Memo use case diagram: capture a moment, save it, process it with AI, then search it later",
      },
    ],
    links: [],
  },
  {
    slug: "tagopt",
    name: "TagOpt",
    date: "nov to dec 2025",
    tagline: "AI hashtag optimization tool for social posts",
    bullets: [
      "AI hashtag optimization tool that reads platform algorithms and post intent to recommend high-signal tags",
      "Full-stack web app with authentication and a Postgres database, deployed on Vercel",
    ],
    // No github link: the repo is still private.
    skills: [
      { label: "next.js", category: "fe" },
      { label: "typescript", category: "fe" },
      { label: "nlp", category: "ai" },
      { label: "postgres", category: "db" },
      { label: "authentication", category: "be" },
    ],
    image: {
      src: "/projects/tagopt.jpg",
      alt: "Screenshot of the TagOpt landing page: \"Reach more people. Rewrite nothing.\"",
    },
    links: [{ kind: "site", href: "https://tagopt.com" }],
  },
  {
    slug: "engage360",
    name: "Engage360",
    date: "oct 2024 to jan 2025",
    tagline: "Civic engagement app and 2024 Congressional App Challenge winner",
    bullets: [
      "Mobile app with daily civic quizzes, local events with RSVP, civic news, and a community feed",
      "Built with React Native and Expo",
      "Winner of the 2024 Congressional App Challenge for South Carolina's 4th district",
    ],
    skills: [
      { label: "react native", category: "fe" },
      { label: "expo", category: "fe" },
      { label: "mobile development", category: "fe" },
    ],
    image: {
      src: "/projects/engage360-home.jpg",
        width: 648,
        height: 1336,
      alt: "Screenshot of the Engage360 app home screen running in a browser",
    },
    extraImages: [
      {
        src: "/projects/engage360-events-tab.jpg",
        width: 648,
        height: 1336,
        alt: "Screenshot of the Engage360 Events tab with a voter registration drive and RSVP button",
      },
      {
        src: "/projects/engage360-news-tab.jpg",
        width: 648,
        height: 1336,
        alt: "Screenshot of the Engage360 News tab with civic news cards",
      },
    ],
    links: [
      {
        kind: "site",
        href: "https://www.congressionalappchallenge.us/24-sc04/",
      },
      { kind: "github", href: "https://github.com/tanujkart/engage360" },
    ],
  },
  {
    slug: "patent-11610482",
    name: "Patent 11610482",
    date: "granted mar 2023",
    tagline: "Pedestrian warning light for traffic signals",
    bullets: [
      "Adds a white warning light to existing traffic signals that tells approaching drivers a pedestrian is crossing",
      "Syncs with the standard signal and walk light, staying off for normal green traffic and flashing while pedestrians cross",
      "Filed March 2021 and granted March 2023; one of six named inventors",
    ],
    skills: [
      { label: "systems design", category: "hw" },
      { label: "intellectual property", category: "sci" },
    ],
    links: [
      { kind: "doc", href: "https://patents.justia.com/patent/11610482" },
    ],
  },
];
