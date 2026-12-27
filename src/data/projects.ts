export interface CaseStudySection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  year: string;
  kind: string;
  accent: "blue" | "green" | "orange";
  stack: string[];
  summary: string;
  sections: CaseStudySection[];
  metrics: Metric[];
  future: string[];
  links?: { label: string; href: string }[];
  /**
   * Preview capture filename in /public (e.g. "connect-4.png"). Referenced via
   * BASE_URL at render time so it resolves at both root and a subpath deploy.
   * Omit for projects without a capture — the UI falls back to a placeholder.
   */
  image?: string;
  /** Set true to keep the data but hide it from all UI (lists, routes, palette). */
  hidden?: boolean;
}

export const projects: Project[] = [
  {
    id: "aem-platform",
    // Temporarily hidden from the UI. Flip to false (or delete) to show again.
    hidden: true,
    name: "Enterprise AEM Platform",
    tagline:
      "Keeping dozens of independently-owned packages fast, consistent, and shippable — inside enterprise AEM",
    year: "Present",
    kind: "Professional · Auriga IT",
    accent: "orange",
    stack: [
      "AEM",
      "React",
      "TypeScript",
      "Micro Frontends",
      "Shared Component Library",
      "Critical CSS",
      "Dispatcher",
      "Akamai",
    ],
    summary:
      "My day-to-day at Auriga IT: building and maintaining production Adobe Experience Manager applications where many teams ship independently yet compose into one coherent, fast experience. What follows is the engineering shape of the work.",
    sections: [
      {
        heading: "Problem",
        body: "At enterprise scale, an AEM front end isn't one app — it's dozens of independently-owned packages that have to render as a single, consistent page. Every team wants to move on its own schedule, but the user sees one product: one design language, one performance budget, one broken component away from a support ticket. The problem is coordination without a bottleneck — letting teams stay independent while the composed experience stays coherent and quick.",
      },
      {
        heading: "Architecture",
        body: "A micro-frontend estate where independently-deployed packages compose into AEM-authored pages, with a shared component library acting as the contract every team builds against. Rendering spans server and client, so the SSR/hydration boundary is a first-class surface; delivery spans Dispatcher and Akamai, so caching is reasoned about per layer rather than as an afterthought.",
        bullets: [
          "Shared component library as the single source of UI truth — teams consume it instead of re-implementing, so consistency is structural, not enforced by review.",
          "Cross-package composition: features span multiple packages and must land without breaking downstream consumers.",
          "Layered caching — Dispatcher and Akamai — where the right response is served from the right layer and invalidated when it should be.",
        ],
      },
      {
        heading: "Interesting Decisions",
        body: "Treating the shared library like a public API. A change there ripples across every consumer at once, so it's versioned and reasoned about the way you'd reason about a breaking API change — not a casual edit. And treating the hydration boundary as a contract: the server render is a promise the first client render has to honour byte-for-byte before it's allowed to change.",
        bullets: [
          "Version the shared library like an API — breaking changes are deliberate and communicated, not discovered in production.",
          "Critical CSS on authored pages so first paint isn't blocked on the full stylesheet.",
          "Cache strategy chosen per layer — what belongs at the edge (Akamai) versus the Dispatcher versus the app.",
        ],
      },
      {
        heading: "Challenges",
        body: "The hard problems are the ones that only show up at scale: a cross-package change that quietly breaks a consumer three teams away, an SSR/hydration mismatch where server markup and client render disagree, and cache invalidation that serves stale content — or misses the cache entirely. Each one is a debugging problem before it's a fix: find the exact boundary that drifted, then make it not drift.",
        bullets: [
          "Trace hydration mismatches to the precise input that differed between server and client, not the component that logged the warning.",
          "Ship cross-package changes with a story for how they land, so 'independent' teams don't become silently coupled.",
          "Tune Dispatcher and Akamai so caching helps rather than hides bugs — correct invalidation over aggressive caching.",
        ],
      },
      {
        heading: "Outcome",
        body: "A platform where teams ship independently and the composed experience still reads as one product — consistent because the shared library makes it so, and fast because performance is treated as a feature at every layer from critical CSS to the edge cache. The work is ongoing; the shape holds because the contracts hold.",
      },
      {
        heading: "Lessons Learned",
        body: "At scale, contracts beat coordination — a stable shared interface lets more people move safely than any amount of process. Performance is a feature you design for, not a cleanup pass. And the most valuable debugging skill is finding the exact boundary where two things that should agree stopped agreeing — in hydration, in caching, in a shared component's API.",
      },
    ],
    metrics: [
      { value: "1", label: "Shared library — the contract every team builds on" },
      { value: "MFE", label: "Independently-deployed packages, one composed page" },
      { value: "Edge", label: "Cached at the right layer — Dispatcher to Akamai" },
    ],
    future: [
      "Design tokens beneath the shared library so theming changes propagate without touching component internals.",
      "Automated visual regression on the shared components to catch cross-package breakage before it ships.",
      "Explicit performance budgets in CI so time-to-interactive can't quietly regress.",
    ],
  },
  {
    id: "connect-4",
    name: "Connect 4",
    tagline: "A childhood classic, rebuilt as a live multiplayer game for up to eight",
    year: "2025",
    kind: "Realtime Multiplayer Game",
    accent: "blue",
    image: "connect-4.png",
    stack: [
      "React",
      "TypeScript",
      "Firebase Firestore",
      "Anonymous Auth",
      "Framer Motion",
    ],
    summary:
      "Create a room, share a six-letter code, and you're playing — no sign-up, no install. Behind that simplicity is a realtime system that keeps every player on the same board, and lets them rewrite the rules: bigger grids, more players, longer winning lines.",
    sections: [
      {
        heading: "Problem",
        body: "Turn-based games look trivial until several people play them at once. The moment each browser trusts its own copy of the board, they drift — and suddenly two players disagree about who won. I wanted a game anyone could open and play with friends in seconds, with no account, no lobby, and no disagreement about the score.",
      },
      {
        heading: "Architecture",
        body: "Each match is a single Firestore document holding the board, players, turn, rules, and result. Every client subscribes to that document and renders from it, so the interface is a projection of shared state rather than a competing version of it. A move updates the document; everyone converges on the outcome.",
        bullets: [
          "Room-based matchmaking: a unique six-letter code is all anyone needs to join.",
          "Anonymous authentication gives each player an identity without asking for an email or password.",
          "Session handling covers the full lifecycle — joining, leaving, replaying, and cleaning up empty rooms.",
        ],
      },
      {
        heading: "Interesting Decisions",
        body: "Making the rules data instead of code. Board size, player count, and win length live in the room itself, so one engine powers the classic 6×7 duel and a 10×10 free-for-all alike — and everyone in the room is always playing by the same rules.",
        bullets: [
          "State-first, not message-first: a write describes the board as it now is, not an event to replay.",
          "Win detection searches outward from the latest piece, so it adapts to any board size or win length.",
          "Winning cells are saved with the result, so every player sees the same line light up.",
        ],
      },
      {
        heading: "Challenges",
        body: "The hard parts were at the edges: players leaving mid-game, someone tapping out of turn, and making a piece feel like it falls without letting the animation get ahead of the truth.",
        bullets: [
          "Each move re-reads the room and checks the turn, column, and game status before it's written.",
          "Returning players re-subscribe and see the current board — no replay or catch-up log.",
          "Framer Motion animates pieces from shared state, so motion adds feel without owning logic.",
        ],
      },
      {
        heading: "Outcome",
        body: "A polished multiplayer game that's live today: open it, share a code, and play across devices with a responsive UI, sound, and smooth motion. It runs on a managed backend, with no server to operate.",
      },
      {
        heading: "Lessons Learned",
        body: "The cleanest realtime systems share as little as possible and make that shared thing authoritative. And configurability is cheapest when it's designed in from the start — once the rules were data, every new way to play came almost for free.",
      },
    ],
    metrics: [
      { value: "2–8", label: "Players in a single live room" },
      { value: "10×10", label: "Largest board, with custom win lengths" },
      { value: "0", label: "Sign-ups between you and a game" },
    ],
    future: [
      "Firestore transactions around each move, to close the last gap on simultaneous writes.",
      "Spectator mode as a read-only subscription to the room.",
      "Optimistic move rendering for a snappier feel on slow connections.",
    ],
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/kdev307/connect-4'
      },
      {
        label: 'Live Demo',
        href: 'https://connect-4-game-online.vercel.app/'
      }
    ]
  },
  {
    id: "woody",
    name: "Woody",
    tagline: "A complete furniture store, from first browse to tracked delivery",
    year: "2024 – 25",
    kind: "E-commerce Platform",
    accent: "green",
    image: "woody.png",
    stack: ["React", "Redux", "Django", "DRF", "PostgreSQL"],
    summary:
      "The whole shop, not just the shop window. Woody takes a customer from verified sign-up through search, cart, and checkout to tracking the order — and gives the store its own tools to manage products and dispatch. I built every layer, from the database schema to the interface.",
    sections: [
      {
        heading: "Problem",
        body: "Plenty of demo stores stop at a product grid and a cart icon. Real commerce starts after that: verified accounts, prices that can be trusted at checkout, orders that move through stages, and customers who want to know where their furniture is. I set out to build the entire journey.",
      },
      {
        heading: "Architecture",
        body: "A Django REST Framework API over PostgreSQL owns users, addresses, products, orders, and reviews. A React frontend with Redux handles the shopping experience, with state split by feature — catalog, cart, profile, orders, admin — so each part can grow without tangling the others.",
        bullets: [
          "REST APIs cover the catalog, accounts, checkout, order history, and dispatch.",
          "New accounts are activated by email, and token authentication protects customer routes.",
          "A relational schema connects customers, addresses, orders, line items, and reviews.",
        ],
      },
      {
        heading: "Interesting Decisions",
        body: "Never trusting the browser with money. The cart sends only products and quantities; the server looks up each price and calculates the subtotal, tax, shipping, and total itself. The interface can be as fluid as it likes, because the number that matters is computed where it can't be edited.",
        bullets: [
          "Each line item records its price at purchase, so past orders stay accurate when prices change.",
          "Cart state lives in Redux for immediate feedback as shoppers add, adjust, and remove items.",
          "Search, category filters, and sorting run in the browser for instant results on the catalog.",
        ],
      },
      {
        heading: "Challenges",
        body: "An order touches almost everything: a customer, an address, several products, a status, and a trail of notifications. Keeping that coherent across two codebases meant treating the API as a firm contract and giving every stage of an order a clear home.",
        bullets: [
          "Order status carries through from checkout to dispatch, with tracking for shipped orders.",
          "Email updates keep customers informed as their orders and account details change.",
          "Separate customer and admin flows share one set of order data.",
        ],
      },
      {
        heading: "Outcome",
        body: "An end-to-end commerce platform: customers can search, filter, buy, review, follow shipments, and manage their profile from a personal dashboard, while the store manages products and dispatches orders from its own side.",
      },
      {
        heading: "Lessons Learned",
        body: "Decide early which side owns the truth. Letting the server own prices and orders, and the client own the experience, settled a lot of design questions before they became bugs. Building every layer also made me a better frontend engineer: I design interfaces knowing what they ask of the system behind them.",
      },
    ],
    metrics: [
      { value: "Full-stack", label: "Interface, API, and database, built end to end" },
      { value: "Server", label: "Every price and total calculated where it's trusted" },
      { value: "2", label: "Experiences: customer dashboard and store admin" },
    ],
    future: [
      "A persistent cart that follows customers across refreshes and devices.",
      "Server-side search and pagination as the catalog grows.",
      "A caching layer for catalog reads to cut repeat query load.",
    ],
    links: [
      {
        label: 'Source Code',
        href: 'https://github.com/kdev307/django-react-ecommerce-app'
      }
    ]
  },
  {
    id: "word-search",
    name: "Words of Wonder",
    tagline: "A calm little word hunt with serious engineering under the grid",
    year: "2026",
    kind: "Interactive Word Game",
    accent: "green",
    image: "word-search-puzzle.png",
    stack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Context + Reducer",
      "sessionStorage",
      "Vite",
    ],
    summary:
      "Drag across a 14×14 grid, uncover words hidden in eight directions, and call in a hint when you're stuck. It's designed to feel effortless — which is where the engineering went: puzzle generation, precise drag selection, and progress that survives a refresh.",
    sections: [
      {
        heading: "Problem",
        body: "A word search looks simple until you build one. It needs a fresh puzzle every game, a drag that understands what the player meant, highlights that look right at every angle, and help that's useful without giving everything away. Get any of those slightly wrong and a relaxing game becomes an irritating one.",
      },
      {
        heading: "Architecture",
        body: "One reducer, shared through React Context, holds the entire game: grid, words, selection, score, hints, and reveals. Progress is saved to `sessionStorage` automatically and restored on load. There's no backend; the whole game runs in the browser.",
        bullets: [
          "A single source of truth makes every game action predictable and easy to trace.",
          "The board, found words, and score are saved automatically, so a refresh doesn't end the game.",
          "Generation, selection, and search live in small, focused utilities outside the UI.",
        ],
      },
      {
        heading: "Interesting Decisions",
        body: "Making the drag forgiving but never ambiguous. The first move locks a direction, and the selection only extends along that line — so a trace is always a valid word path, never a zigzag. Each find then renders as one clean capsule, whether it runs across, down, or diagonally.",
        bullets: [
          "Directional locking keeps selections straight in all eight directions.",
          "Traced letters are checked against the word list on release, not on every cell.",
          "Hints and reveals cost points, so getting help is a choice with a trade-off.",
        ],
      },
      {
        heading: "Challenges",
        body: "Every new board is a placement problem: fit each word at a random position and direction, let words cross only where their letters agree, then fill the gaps. Revealing a solution is the reverse — a search across the grid for the word's exact path. Diagonals made both the selection and the highlighting harder than the straight cases.",
        bullets: [
          "Randomized 8-directional placement checks bounds and collisions before committing a word.",
          "Reveal uses a depth-first search to find a word's exact path before highlighting it.",
          "Diagonal selection and highlighting needed their own geometry, not just row and column logic.",
        ],
      },
      {
        heading: "Outcome",
        body: "A complete game that's live to play now: fresh puzzles, scoring, hints, solution reveals, and an end-of-game summary of score, time, and assists. It loads in the browser and gets out of the way.",
      },
      {
        heading: "Lessons Learned",
        body: "Polish is an engineering problem. Players never notice the locking, the search, or the geometry; they notice that it feels right. A single reducer with persistence made the game easy to reason about, and that left room to spend time on the details people actually feel.",
      },
    ],
    metrics: [
      { value: "14×14", label: "Freshly generated grid for every game" },
      { value: "8", label: "Directions a word can hide in" },
      { value: "0", label: "Backend — progress is saved in the browser" },
    ],
    future: [
      "Selectable difficulty via grid size and word count.",
      "Daily puzzle seeded from the date so everyone plays the same board.",
      "Accessible keyboard selection as an alternative to click-and-drag.",
    ],
    links: [
      {
        label: "Source Code",
        href: "https://github.com/kdev307/word-search-puzzle",
      },
      {
        label: "Live Demo",
        href: "https://kdev307.github.io/word-search-puzzle/",
      },
    ],
  },
];

// Display order for the case-study list — most recent / highest-signal first.
// Newest, most current-thinking work leads (2025), older full-stack depth
// follows. Any visible project not listed here is appended in source order.
const displayOrder = [
  "word-search", // 2026 · complete, live demo
  "connect-4", // 2025 · realtime systems
  "woody", // 2024 · full-stack depth
];

// What the UI renders — everything not explicitly hidden, in `displayOrder`.
// Toggle a project's `hidden` flag above to add/remove it without touching any
// component; reorder by editing `displayOrder`.
export const visibleProjects = projects
  .filter((p) => !p.hidden)
  .sort((a, b) => {
    const ai = displayOrder.indexOf(a.id);
    const bi = displayOrder.indexOf(b.id);
    // Unlisted ids sort after listed ones, keeping their relative order.
    return (ai === -1 ? Infinity : ai) - (bi === -1 ? Infinity : bi);
  });
