/**
 * Project data — the single source of truth for all portfolio projects.
 * Each project includes metadata for cards AND full case study content.
 */

interface ProjectSummary {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  thumbnail: string;
  featured: boolean;
  year: string;
  links: {
    live?: string;
    /** Secondary runnable build — e.g. an emulator hosting an Android APK. */
    androidDemo?: string;
    github?: string;
    caseStudy?: string;
  };
  /**
   * Shown under the action buttons where there is no public repo to link.
   * The university team repos are internal to RPI's GitHub org, so their URLs
   * 404 for anyone outside it — better to say so than to ship a dead link.
   */
  sourceNote?: string;
}

export interface StandardProject extends ProjectSummary {
  layout?: 'standard';
  problem: string;
  solution: string;
  /**
   * Named layers of the build, rendered as a card grid on the case study.
   * Most projects use frontend / backend / database / infrastructure, but the
   * keys are free-form so a consulting engagement can name its own layers —
   * the heading is the key, title-cased.
   */
  architecture: Record<string, string>;
  /** Overrides the "TECHNICAL ARCHITECTURE" heading where that reads wrong. */
  architectureLabel?: string;
  highlights: string[];
  /** Overrides the "KEY ENGINEERING HIGHLIGHTS" heading. */
  highlightsLabel?: string;
  challenges: string;
  results: string;
  images: string[];
  /**
   * Deliverables a reader can open for themselves, served from /public.
   * Only documents I authored and that carry nothing the client would not
   * want public — no security assessments, no staff names, no credentials.
   */
  documents?: {
    label: string;
    description: string;
    /** Path under /public, opened in a new tab rather than downloaded. */
    file: string;
    /** Short "12 pages · PDF" style line. */
    meta: string;
  }[];
}

/** Renders its own case study component instead of the shared template. */
export interface CustomProject extends ProjectSummary {
  layout: 'custom';
}

export type Project = StandardProject | CustomProject;

export const projects: Project[] = [
  {
    slug: 'tali',
    layout: 'custom',
    title: 'Tali',
    tagline: 'Split a bill from one link: scan the receipt, everyone taps what they had, and tax, tip and payments come out exact to the cent. No accounts, no app.',
    description:
      'A live bill-splitting web app at talisplit.com. Claude reads the receipt and the engine refuses to share one that does not add up; friends claim items from one link with live updates; an integer-cent engine divides tax and tip; a stable planner settles the group in the fewest payments. Capability-link identity instead of accounts, AI spend reserved before every call, 1,797 tests, and an Android app on Google Play.',
    tags: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Drizzle', 'Claude', 'Zod', 'Vitest', 'Playwright', 'Vercel', 'Android'],
    thumbnail: '/images/projects/tali/cover.jpg',
    featured: true,
    year: '2026',
    links: {
      live: 'https://talisplit.com',
    },
    sourceNote: 'The repository is private while Tali is in beta. I am happy to walk through the code on a call.',
  },
  {
    slug: 'algodojo',
    layout: 'custom',
    title: 'AlgoDojo',
    tagline: 'A NeetCode 150 trainer that grades Python for correctness and Big O in isolated microVMs, then brings every solved problem back until it can be written cold.',
    description:
      'Each problem goes through attempt, understand, rebuild and recall, then FSRS-scheduled reviews. Submissions run in Vercel Sandbox microVMs, where a decision table over line counts, memory, recursion depth, CPU time and static analysis decides whether the code meets its time and space bound. 150 problems, each calibrated against planted wrong answers, 832 automated tests, and a guest mode for anyone to try it.',
    tags: ['Next.js', 'React', 'TypeScript', 'Python', 'PostgreSQL', 'Supabase', 'Row-level security', 'Vercel Sandbox', 'Pyodide', 'Claude', 'FSRS', 'Playwright', 'Vitest'],
    thumbnail: '/images/projects/algodojo/home.jpg',
    featured: true,
    year: '2026',
    links: {
      live: 'https://algodojo-nu.vercel.app',
    },
    sourceNote: 'The source is private while I use AlgoDojo for my own interview prep. Every figure here comes from its decision record, test suites and git history.',
  },
  {
    slug: 'clause-review',
    layout: 'custom',
    title: 'Clause Review',
    tagline: 'Six contract-clause classifiers, compared under rules written before the results existed, and a live review tool that serves the two that run locally.',
    description:
      'A contract review aid that flags 33 clause types for a lawyer to check. Behind it: six models compared on CUAD’s lawyer-labeled contracts, scored on 124 held-out contracts with pre-registered rules and contract-level intervals, and a deployment verified to reproduce the evaluated predictions flag for flag. In production, every review is logged to PostgreSQL with Gemini running in shadow beside the served model, and contracts are searchable in Elasticsearch and reachable by AI agents through an MCP server.',
    tags: ['Python', 'PyTorch', 'Hugging Face', 'LLM evaluation', 'Claude', 'Gemini', 'FastAPI', 'PostgreSQL', 'Elasticsearch', 'MCP', 'React', 'Docker', 'Cloud Run', 'GKE', 'GitHub Actions'],
    thumbnail: '/images/projects/clause-review/results.jpg',
    featured: true,
    year: '2026',
    links: {
      live: 'https://clause-review-alpha.vercel.app',
      github: 'https://github.com/Esstar612/cuad-clause-classifier',
    },
  },
  {
    slug: 'the-newspaper',
    layout: 'custom',
    title: 'The Newspaper',
    tagline: 'A front page for the New York Times and the BBC that answers questions with cited sources, measured on a labelled eval before it shipped.',
    description:
      'Ask the news a question and get an answer built only from the coverage, with every claim linked to its article. Retrieval in Pinecone, answers from Claude with citations checked in code, follow-up threads, and a related-stories cutoff chosen on labelled data. Readers can sign in with GitHub to sync a watchlist, and every expired article is archived to S3 before it is deleted. Playwright on three browser engines, an AI review on every pull request, and Datadog monitors that caught a real failure.',
    tags: ['Next.js', 'TypeScript', 'RAG', 'Pinecone', 'Claude', 'MongoDB', 'Auth.js', 'AWS S3', 'Playwright', 'Vitest', 'Datadog', 'UptimeRobot', 'GitHub Actions', 'Vercel'],
    thumbnail: '/images/projects/newspaper/home.jpg',
    featured: true,
    year: '2026',
    links: {
      live: 'https://newspaper-kohl.vercel.app',
      github: 'https://github.com/Esstar612/newspaper',
    },
  },
  {
    slug: 'favorite-places',
    layout: 'custom',
    title: 'Favorite Places',
    tagline: 'Save the places you love, then ask a tool-calling agent to plan an outing from them. Every agent deploy is gated on 192 scored eval runs.',
    description:
      'A Flutter app for Android and the web, rebuilt around an outing planner: a Python agent on FastAPI and LangGraph that runs on Claude or GPT behind one provider interface, reads only your own saved places, checks their live hours with web search on Claude, asks one clarifying question when a request is vague, and shows every tool call it made. An eval suite in LangSmith scores tool use and answers on both providers before every agent deploy.',
    tags: ['Flutter', 'Python', 'LangGraph', 'FastAPI', 'LangSmith', 'Claude', 'OpenAI', 'Gemini', 'Firebase', 'Cloud Run', 'Terraform', 'GitHub Actions'],
    thumbnail: '/images/projects/favorite-places/v2-cover.jpg',
    featured: true,
    year: '2026',
    links: {
      live: 'https://favorite-places-app-94adb.web.app',
      androidDemo: 'https://appetize.io/app/b_3ngeiuwtjjg7qmxhieybnpzq4u',
      github: 'https://github.com/Esstar612/FavoritePlaces',
    },
  },
  {
    slug: 'cathedral-of-all-saints',
    title: 'Cathedral of All Saints',
    tagline:
      'Technical liaison and website lead on a six-person IT modernization of the first Episcopal cathedral in the United States.',
    description:
      'An RPI IT capstone engagement with a working Albany parish whose technology had grown ad hoc for years. I ran the technical requirements conversations with the Cathedral and turned what they wanted into workstreams the team could build, directed the visual design, modelled the system in UML, built the site and CMS, and wrote the cost-benefit analysis and phased roadmap the recommendation rests on.',
    tags: ['HTML/CSS', 'JavaScript', 'Squarespace', 'CMS', 'UML', 'Requirements Analysis', 'Information Architecture', 'Cost-Benefit Analysis'],
    thumbnail: '/images/projects/cathedral/showcase.jpg',
    featured: true,
    year: '2026',
    links: {
      live: 'https://esstar612.github.io/Cathedral_Demo/showcase.html',
      github: 'https://github.com/Esstar612/Cathedral_Demo',
    },
    problem:
      'The Cathedral of All Saints is the first Episcopal cathedral in the United States and a working parish running ESL classes, AA meetings and a Loaves & Fishes partnership out of a National Register building in Albany. Its technology had grown ad hoc rather than by design: a Verizon mobile hotspot carried the worship livestream, files lived across two personal Dropbox accounts, Google Drive and individual staff computers, and online giving ran through four platforms that did not talk to each other. The website was the most visible symptom — ten top-level navigation headings, a homepage that was one long scroll, giving content scattered across three unrelated sections, and more than forty abandoned unlinked pages in the backend. Asked what the single most important thing a visitor should be able to do, the client answered without hesitation: find the upcoming events. The site made that unnecessarily hard. Five employees, two interns, no technical staff, and a governing Great Chapter whose approval every significant expenditure requires.',
    solution:
      'The team assessed six areas and delivered a phased modernization plan. I was the technical liaison to the Cathedral: I ran the requirements conversations with their staff, worked out what they actually wanted built, and translated that into the workstreams and task division the team worked to. From there I owned the site architecture: I researched what the site needed to be — the page inventory, the header, what belonged on each page, and which navigation pattern would actually serve someone hunting for an event — specified it to the designer who built the mockups in Google Stitch, and QA\'d each iteration back against that intent. I modelled the system in UML, built the site and CMS, and wrote the financial case. The recommendation that mattered most was a negative one — not to migrate. WordPress powers roughly 43% of the web and offered a far larger plugin ecosystem, but it would have handed a five-person non-technical staff responsibility for plugin updates, security patching and hosting, and discarded the one administrator\'s existing Squarespace fluency. Staying put meant the redesign could be maintained from the day we left. The site was restructured from ten top-level headings to five, with all six scattered giving destinations consolidated onto a single Give page, a four-link action navbar sitting over a full-screen overlay menu, and a sticky mobile bottom bar injected below 768 pixels. Alongside the Squarespace build I hand-coded a nine-page high-fidelity prototype and a showcase viewer, so the client and the Great Chapter could see and click the entire design system before committing a dollar.',
    architecture: {
      'research & architecture':
        'A structured discovery questionnaire across all six project areas, then the technical conversations with Cathedral staff that turned vague dissatisfaction into buildable scope. The single most useful answer came from asking what one thing a visitor should be able to do — "find the upcoming events" — and that became the constraint everything else was designed against. The four peer sites the client admired were benchmarked for what each got right at the Cathedral\'s scale and what was overbuilt for it: Washington National Cathedral\'s two-tier navigation carries hundreds of pages this parish does not have, St Andrew\'s seven headings reproduce the decision paralysis being fixed, and Trinity Church Wall Street\'s split between four quick actions and a full overlay menu is the pattern the redesign adopts. That research decided the page inventory, where the header sat and what it held, what each page had to contain, and that the site would use a full-screen overlay rather than conventional dropdowns — all specified to the designer who built the mockups in Google Stitch, then checked back against that intent on every iteration.',
      'system modelling':
        'A software design and engineering package defining four use cases — marketing-campaign document access, viewing upcoming events, updating the seasonal schedule, and setting up event ticketing — with "View Upcoming Events" specified in short form down to its alternative flows, including what the page shows when no events exist. Five UML diagrams model the system: use case, activity with swim lanes across user, browser and server, sequence, component and deployment. Written in February against a WordPress stack, which the assessment work later overturned in favour of staying on Squarespace — the models held, the platform underneath them did not.',
      prototype:
        'Nine pages of hand-written HTML, CSS and JavaScript — roughly 8,700 lines, no framework and no build step. A design-token layer in CSS custom properties carries the cream, teal and gold palette and the Cormorant Garamond over DM Sans type pairing across every page. Interactive pieces are real rather than mocked: a full-screen mega-menu that closes on Escape and locks body scroll, a donation widget where preset amounts and a free-text field deselect each other, a livestream player with play/pause and viewer count, and a May 2026 calendar generated in JavaScript with per-day event markers. Breakpoints at 960, 900, 600 and 560 pixels, and 39 aria-labels across the set.',
      'showcase viewer':
        'A self-contained review tool wrapping the nine pages in an iframe, with a sidebar index grouped by section, a desktop/mobile toggle that resizes the frame rather than reloading it, and j/k keyboard navigation between pages. When a link inside the prototype navigates the iframe, a load handler reads the new path and re-syncs the sidebar selection, so the index never lies about what is on screen. Built so the whole design could be reviewed in one place without a deployment.',
      'CMS platform':
        'Squarespace, retained deliberately over WordPress. The Cathedral\'s existing site turned out to run a legacy version of the platform with no section-based editor, so the redesign was built on a new Squarespace instance on the current version and content was migrated by hand — service schedules, event listings, giving links, staff biographies, ministry descriptions and historical content. Events run through the native events collection with a homepage Summary Block pulling the next ones automatically, so staff never duplicate an entry. Giving stays on the Cathedral\'s existing Stripe integration, with Planning Center handling donor records and automated tax receipts.',
      handoff:
        'A CMS handoff guide written for the administrator\'s assessed skill level — step-by-step with screenshots for logging in, adding and editing events, updating the service schedule, managing the giving page and reading analytics, plus troubleshooting for broken links, images that fail to load and form submissions that do not arrive. Shipped with a recorded walkthrough, a brand style guide covering fonts, colour, spacing and image treatment, and documentation of the domain cutover as a minutes-long registrar change.',
    },
    highlights: [
      'Acted as technical liaison to the Cathedral — ran the requirements conversations with their staff, separated what they actually needed from what the team had assumed, and turned it into the week-by-week delivery plan the engagement ran on: every member\'s tasks across the four build weeks, the deliverables each week had to produce, and the explicit calls on what to deprioritise',
      'Owned the site architecture from research through sign-off: benchmarked the four cathedral sites the client admired to settle the page inventory, where the header sat and what it held, what each page had to contain, and which navigation pattern to use — a four-link action bar over a full-screen overlay rather than conventional dropdowns — then specified all of it to the designer who built the mockups in Google Stitch and QA\'d each iteration back against that intent before implementing the approved design',
      'Authored the software design and engineering package and produced every diagram in it: four use cases, a short-form specification of "View Upcoming Events" down to its alternative flows, and five UML models — use case, activity with swim lanes across user, browser and server, sequence, component and deployment',
      'Recommended against a WordPress migration and documented why: with five employees, two interns and no technical staff, ongoing plugin maintenance and security patching was a larger risk than the plugin ecosystem was a benefit, and migrating would have thrown away the one administrator\'s existing platform fluency',
      'Restructured the information architecture from ten top-level headings to five and consolidated six giving destinations — scattered across Music, Cathedral Arts and Advancement — onto a single Give page, with a four-link action navbar over a full-screen overlay and a sticky mobile bottom bar injected through Squarespace code injection below 768px',
      'Discovered mid-build that the Cathedral\'s Squarespace ran a legacy version without the section editor; rebuilt on a new instance on the current platform and migrated content by hand, leaving the original site live and untouched throughout so visitors saw no disruption at any point',
      'Hand-coded a nine-page prototype with no framework, plus a showcase viewer with iframe preview, desktop/mobile toggle and keyboard navigation, so a client who had never seen a staging site could click through the entire design before any commitment',
      'Built the financial case the recommendation rests on — +$34,660 NPV at the required 10% discount rate, a 69.4% IRR against a 10% hurdle, 80.1% ROI on the Cathedral\'s own cash, roughly 15-month payback, and eight risks quantified to $48,000 of expected monetary value, with sensitivity analysis holding NPV positive and IRR above hurdle even at 40% higher costs and 40% lower benefits — and the four-phase implementation roadmap it carries, taking the Cathedral from network and website foundations in 2026 through consolidation and security into ongoing optimisation past 2028, with cost ranges attached to every phase',
    ],
    challenges:
      'The team had no direct access to the Cathedral\'s systems, staff machines or full facilities, so every finding came from a structured discovery questionnaire, a client interview, publicly available resources and the building\'s Matterport LiDAR scan. That shaped what could honestly be claimed, and the assessment is explicit about which conclusions rest on assumption. The platform decision was the real tension: WordPress was the stronger platform on paper and the wrong answer for this client, and arguing for the less impressive option took considerably more justification than recommending the migration would have. The legacy-Squarespace discovery landed mid-build and turned an in-place redesign into a rebuild on a new instance. And the engagement ends at a recommendation — the Great Chapter holds authority over significant expenditure, so the cutover was always the Cathedral\'s decision to make rather than ours to ship.',
    results:
      'Handed to Cathedral leadership at the close of the Spring 2026 semester: a 51-page final report, the redesigned site on a new Squarespace instance, the nine-page prototype and showcase viewer, the CMS handoff guide and recorded walkthrough, a brand style guide, and my software design package and cost-benefit analysis with its phased implementation roadmap. The wider team package added bid-ready network specifications, a Google Drive digital asset management pilot, a security assessment and a systems consolidation roadmap. Consolidating off Servant Keeper, Donorbox, Brown Paper Tickets, Paychex and two Dropbox accounts was projected to save $1,540–$3,420 a year in subscriptions plus $5,200–$10,000 in recovered staff time, against an in-kind contribution valued at $37,500 across roughly 625 team hours at no cost to the Cathedral. cathedralofallsaints.org still runs the original site — pointing the domain is a Great Chapter decision, and what is linked here is the design as it was handed over.',
    images: [
      '/images/projects/cathedral/homepage.jpg',
      '/images/projects/cathedral/events.jpg',
      '/images/projects/cathedral/event-detail.jpg',
      '/images/projects/cathedral/give.jpg',
      '/images/projects/cathedral/music-fund.jpg',
      '/images/projects/cathedral/watch-live.jpg',
    ],
    documents: [
      {
        label: 'Software Design & Engineering',
        description:
          'Four use cases, a short-form specification of "View Upcoming Events", and the five UML models — use case, activity, sequence, component and deployment.',
        file: '/documents/cathedral/software-design-and-engineering.pdf',
        meta: '12 pages · PDF',
      },
      {
        label: 'Cost-Benefit Analysis',
        description:
          'The financial case behind the recommendation to proceed: cost and benefit projections, NPV, IRR and ROI, an eight-risk register priced by expected monetary value, sensitivity analysis, and the phased roadmap.',
        file: '/documents/cathedral/cost-benefit-analysis.pdf',
        meta: '13 pages · PDF',
      },
    ],
  },
  {
    slug: 'upstate-underdog-rescue',
    title: 'Upstate Underdog Rescue',
    tagline: 'A nonprofit rescue site rebuilt on twelve weeks of UX research, then measured against the one it replaced.',
    description:
      'A five-person HCI study of a Capital Region dog rescue whose website generated interest but had never produced a single adoption — every placement came through the founder\'s own connections. I ran the comparative analysis that set the design benchmark, built the brand system the redesign is drawn in, and wrote the A/B instruments that measured the result: sentiment moved from -0.20 to +0.80 and donation confidence from 2.20 to 3.60.',
    tags: ['UX Research', 'A/B Testing', 'Brand System', 'Weebly', 'Sentiment Analysis', 'HCI'],
    thumbnail: '/images/projects/uur/thumbnail.png',
    featured: true,
    year: '2026',
    links: {
      live: 'https://upstateunderdog.weebly.com/',
    },
    problem:
      'Upstate Underdog Rescue places at-risk shelter dogs across the Capital Region of New York, and its website was not helping. Information sat buried, navigation links were broken, and whole features had been started and abandoned — the shop and the events page both led nowhere, so the two revenue streams a small rescue can least afford to lose were quietly dead. The founder interview produced the finding that reframed the project: the site had never converted anyone. Every adoption to date came through the founder\'s personal connections or in-person dog shows, because verifying an adopter face to face was easier than anything the site offered. Adoption also carried a real tension the design had to hold: UUR screens adopters rigorously and should, but a screening-first experience turns away the casual visitor who might have donated or volunteered instead.',
    solution:
      'I ran the engagement as project manager and client liaison — holding the timeline, assigning the work across five people, and acting as the rescue\'s single point of contact. Twelve weeks of structured research under the Double Diamond, then a rebuild on Weebly — deliberately the same platform, so the founder could maintain it unaided after handover. The site collapsed to four pages that carry real weight: Home, About, Adopt and Donate, with a lightweight calendar replacing the feature-heavy events section and every revenue path consolidated behind a single Donate call to action. The adoption flow was split in two: a short, friendly interest form first, with the long questionnaire held back until someone has been screened in. That cuts the effort asked of a casual enquirer and lets a small rescue spend its energy on likely matches. The superhero framing — every dog has a superpower, and its challenges are its kryptonite — came out of card sorting and runs through the whole build, because it makes browsing dogs feel warm rather than transactional while still setting honest expectations about what adoption demands.',
    architectureLabel: 'RESEARCH & DESIGN PROCESS',
    highlightsLabel: 'KEY CONTRIBUTIONS',
    architecture: {
      research:
        'The Double Diamond across twelve weeks. Discover built user portfolios for two audiences — first-time owners and veteran adopters — then user stories tracing each through the site to see where mental models broke. Define ran card sorting, which surfaced the superhero framing already latent in the founder\'s own vocabulary, and the comparative analysis I ran against Every Last One Rescue and New Jersey South Hills Pet Rescue. Those two were chosen as a deliberate high-versus-low pair rather than two good examples: one converts through prominent calls to action and emotionally resonant imagery, the other buries the same mission in informational text. The gap between them set the polish benchmark and decided which pages the rebuild would actually need.',
      'brand system':
        'A five-colour palette replacing the original Underdog Blue, white and black, each colour named to the mission rather than to its hue: Braveheart Blue #3454D1 for the main, the existing Underdog Blue #6ED6FF kept at the core so the brand stayed recognisable, Forever Friend Pink #FF487C, Soft Paws Silver #EFEFEF as an off-white, and Paw Print Navy #19225B standing in for black. Bree Serif carries headings for its bold, playful weight; Poppins takes body copy across several weights for hierarchy. Two graphics extend the superhero idea — a paw print drawn as an outline so type and imagery stay legible over it, and a bone dog-tag pattern acting as each dog\'s emblem, the way the S is to Superman.',
      'site build':
        'Weebly, chosen to match the environment the rescue already knew so the handover needed no retraining, at $13/month. Four core pages with a shared navigation bar and footer carrying contact details, social links and the Best Friends Animal Society partner badge for credibility. The Adopt page presents dogs in a grid that reveals each name on hover, opening onto profiles with vitals, a short narrative and the dog\'s assigned superpower. Donate groups one-time, monthly, Amazon wishlist and in-kind giving as scannable cards rather than a wall of text. Adoption interest routes through a Google Form into a shared drive, so applications land somewhere the rescue can actually triage.',
      evaluation:
        'Two parallel instruments, Hearts for the original site and Diamonds for the redesign, five participants each, capturing free-text experience, five-point Likert ratings across ease of use, navigation, clarity, trustworthiness and donation confidence, plus a direct donation-intent question. Open responses went through AI sentiment classification into positive, neutral and negative with polarity scores, then a manual thematic coding pass to explain why the numbers moved. Triangulating three methods was the point: with five participants per condition no single measure carries weight on its own.',
    },
    highlights: [
      'Served as project manager and client liaison across the twelve weeks, holding the schedule and task allocation for a five-person team while being the single point of contact translating what the rescue needed into work the team could act on',
      'Ran the comparative analysis that set the project\'s design benchmark, picking Every Last One Rescue and New Jersey South Hills Pet Rescue as a deliberate high-versus-low pair — the gap between a site that converts and one that merely informs defined both the target level of polish and which pages the rebuild actually needed',
      'Built the brand system the redesign is drawn in: a five-colour palette that keeps the rescue\'s existing blue at its core while replacing black and white with Paw Print Navy and Soft Paws Silver, Bree Serif over Poppins for heading-to-body hierarchy, and two graphics — an outlined paw print and a bone dog-tag pattern — that carry the superhero framing into every surface',
      'Wrote the A/B instruments and ran the evaluation that produced the project\'s headline numbers: mean sentiment polarity moved from -0.20 to +0.80, donation confidence from 2.20 to 3.60, trustworthiness from 3.00 to 4.00, and willingness to donate from 2 of 5 participants to 4 of 5',
      'Turned the founder interview\'s central finding — that no adoption had ever come through the website — into structural change: every revenue path consolidated behind one Donate call to action, the abandoned shop retired, and the feature-heavy events section reduced to a calendar that still reads as complete when nothing is scheduled',
      'Split the adoption flow into a short interest form ahead of the full questionnaire, so a casual enquirer faces a low-effort first step while the rescue screens early and spends its limited volunteer time on likely matches',
      'Cut task-based usability testing from the final analysis rather than report it: run unmoderated, participants timed themselves inconsistently — some estimated, some kept timing past the task, some completed more than asked — and the data could not support the comparison it was collected for',
    ],
    challenges:
      'The core design tension was screening versus welcome. UUR\'s adoption process is deliberately rigorous, and it should be, but a site that leads with scrutiny turns away the visitor who was never going to adopt and might have donated or volunteered. The superhero framing resolved it: browsing dogs stays warm and specific while the copy is honest that adoption asks for patience and resilience, and separate paths for Adopt, Donate and Volunteer mean no visitor is funnelled somewhere they do not belong. The harder problem was evidentiary. Task-based usability testing was planned, collected, and then excluded, because unmoderated participants did not time themselves in any consistent way — and with only five participants per condition, a handful of malformed responses was enough to make the whole measure meaningless. What survived is self-reported rather than behavioural, drawn from an RPI student sample that is not the rescue\'s real audience, so the findings are triangulated across three methods rather than rested on any one. A live deployment with behavioural analytics is what would actually confirm them.',
    results:
      'A production-ready Weebly site the rescue can maintain itself for $100 a year, improving on the original across every dimension tested. Mean sentiment polarity moved from -0.20 to +0.80, with 80% of responses to the redesign positive against 20% for the original. Ease of use rose 3.80 to 4.75, navigation 4.00 to 4.60, clarity 4.20 to 4.40, trustworthiness 3.00 to 4.00, and donation confidence 2.20 to 3.60 — a 64% gain on the measure that matters most to a rescue funded by small gifts. Willingness to donate went from 2 of 5 participants to 4 of 5, with none unwilling. Qualitative feedback moved from "confusing" and "outdated" to "intuitive", "smooth" and "visually appealing". All figures come from five participants per condition and are reported as directional, not conclusive.',
    images: [
      // Two landscape captures lead so the first row matches; the portraits follow.
      '/images/projects/uur/home.png',
      '/images/projects/uur/get-involved.png',
      '/images/projects/uur/about.png',
      '/images/projects/uur/donate.png',
      '/images/projects/uur/events.png',
    ],
    documents: [
      {
        label: 'Website Redesign: A Usability Study',
        description:
          'The full twelve-week study — Double Diamond methodology, user portfolios and stories, card sorting, the comparative analysis, the brand artifacts, and every results table behind the figures above, including the limitations section. Written with the four other team members; I am listed first author.',
        file: '/documents/upstate-underdog/website-redesign-study.pdf',
        meta: '35 pages · PDF',
      },
      {
        label: 'UX Research Proposal',
        description:
          'The plan the engagement was scoped against, written at the outset: the problem statement, the mixed-methods research design, technical and accessibility constraints, the phased timeline, and the team roles. Worth reading against the study above — the scope narrowed considerably once the founder interview landed.',
        file: '/documents/upstate-underdog/ux-research-proposal.pdf',
        meta: '6 pages · PDF',
      },
    ],
  },
  {
    slug: 'bored',
    title: 'BORED?',
    tagline: 'Personalized activity recommendation platform with Spotify, AI chatbot, and location-aware trip planning.',
    description:
      'A full-stack web application that combats boredom with personalized recommendations across indoor and outdoor activities. Users select interests during onboarding, then explore movies, TV, trivia, games, and Spotify-powered music indoors — or discover outdoor venues via an AI chatbot powered by Google Gemini, FourSquare, and Google Maps with auto-generated trip itineraries.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Spotify API', 'Google Maps', 'Google Gemini AI', 'FourSquare API', 'TMDB API', 'JWT Auth'],
    thumbnail: '/images/projects/bored/thumbnail.png',
    featured: false,
    year: '2024',
    links: {
      live: 'https://esstar612.github.io/bored/',
    },
    sourceNote:
      'Source lives in a private RPI course repository and can be shared on request. The authentication system described below sits on a feature branch there, so the public build runs an earlier version of it.',
    problem:
      'When people are bored, they waste time deciding what to do rather than actually doing something. Generic recommendation engines don\'t account for personal taste, current weather, or location. Users end up cycling through the same activities instead of discovering new ones tailored to their interests and context.',
    solution:
      'BORED? combines multiple data sources to deliver personalized recommendations across indoor and outdoor activities. The app follows a deliberate flow: users register, select their interests (Outdoors, Technology, Food & Drink, Art, etc.), and land on a homepage with weather-aware greetings and quick-access category cards. Indoor activities include six categories — Movies, TV, Trivia, Games, Spotify, and Random — each with its own interactive modal. Spotify OAuth integration analyzes listening history to seed 20 personalized song recommendations with in-app playback and like-to-library functionality. Outdoor activities use a split-panel layout (55% activity cards, 45% chatbot panel). When a user clicks Explore on any outdoor category, the chatbot responds with place recommendations pulled from FourSquare Places API within a 50km radius, filtered through Google Gemini AI based on current weather conditions. Users can favorite places directly from the chat, and the Create Plan feature auto-generates itineraries from favorited places, showing them on a Google Maps embed with driving distance and travel time calculated via Google Distance Matrix API.',
    architecture: {
      frontend: 'React with Bootstrap for responsive design. Axios for API communication. MUI and MUI Joy components for cards, buttons, modals, and navigation. Interest selection onboarding flow that personalizes the experience from the first interaction. Split-panel outdoor layout with 55/45 ratio — activity cards on the left, tabbed chatbot panel on the right.',
      backend: 'Node.js with Express.js handling REST API endpoints. JWT authentication with httpOnly cookies. Bcrypt password hashing. Spotify OAuth 2.0 flow for accessing user listening data. Integration with TMDB, FourSquare, OpenTriviaDB, BoredAPI, and Google Gemini AI. All outdoor recommendations filtered by current weather conditions before being served to the client.',
      database: 'MongoDB for user profiles, interests, liked places, and session data. User schema stores preferences, interests array, and hashed credentials. Liked places persist for return visits and feed into the Create Plan trip-planning feature.',
      infrastructure: 'Google Maps JavaScript API with Distance Matrix for travel time calculations. Google Gemini AI for intelligent outdoor place suggestions based on weather conditions. FourSquare Places API for venue discovery within 50km radius. Spotify Web API for music recommendations seeded from user\'s top tracks and artists. TMDB API for movie/TV suggestions. OpenTriviaDB for trivia questions.',
    },
    highlights: [
      'Built Spotify OAuth 2.0 integration that reads user\'s top 3 tracks and top 2 artists as seeds to generate 20 personalized song recommendations — with in-app playback and like-to-library functionality. Token persistence handled via httpOnly cookies with backend refresh logic.',
      'Implemented weather-aware outdoor recommendations using Gemini AI to suggest the best venues from FourSquare results based on current conditions — e.g. prioritizing indoor-friendly venues on rainy days.',
      'Designed a dual-panel outdoor experience with a tabbed chatbot (General / Create Plan / Liked Places). Clicking Explore on any outdoor card triggers the chatbot to fetch and display place cards with one-click favoriting.',
      'Created the Create Plan feature that takes favorited places, displays them with reasoning for each suggestion, embeds a Google Map with markers, and calculates driving distance and duration via Distance Matrix API.',
      'Built six distinct indoor activity modals — movie/TV recommendations with Save/Skip actions, interactive trivia with real-time scoring, Spotify music grid with play/favorite controls, and a random activity generator with category labels and re-roll.',
      'Designed JWT authentication system with httpOnly cookies, Bcrypt hashing, and express-validator middleware for secure user registration and session management.',
    ],
    challenges:
      'Orchestrating 6+ external APIs (Spotify, TMDB, FourSquare, Google Maps, OpenTriviaDB, BoredAPI, Gemini) with different auth patterns, rate limits, and response formats was the central challenge. Each API required its own error handling, retry logic, and response normalization. Spotify\'s OAuth flow was particularly complex — the auth → redirect → cookie → token refresh cycle had to work seamlessly across frontend and backend. Using httpOnly cookies specifically prevented XSS exposure of access tokens while maintaining a smooth UX. The outdoor chatbot panel required careful state management — Explore clicks from the left panel needed to update the right panel\'s chat in real-time, while maintaining separate state for the General, Create Plan, and Liked Places tabs without losing context when switching between them.',
    results:
      'Delivered a fully functional platform integrating 6+ external APIs with user authentication, personalized onboarding, and multi-source recommendations. Team project (6 members) completed on schedule with core features including Spotify integration, movie/TV recommendations, interactive trivia, outdoor venue discovery with AI-powered suggestions, trip planning with map visualization, and user profile management.',
    images: [
      '/images/projects/bored/outdoor.png',
      '/images/projects/bored/discover.png',
      '/images/projects/bored/home.png',
      '/images/projects/bored/profile.png',
      '/images/projects/bored/login.png',
    ],
  },
  {
    slug: 'magic-grid',
    title: 'Magic Grid (Open Source)',
    tagline: 'Contributing to a 3.1K+ star JavaScript layout library with 246K+ downloads.',
    description:
      'Designed and shipped features for Magic Grid, a popular open-source dynamic grid layout library. Led development of use-magic-grid, the official React port, building reusable abstractions for seamless React integration.',
    tags: ['JavaScript', 'TypeScript', 'React', 'Open Source', 'npm'],
    thumbnail: '/images/projects/magic-grid/thumbnail.png',
    featured: false,
    year: '2024',
    links: {
      github: 'https://github.com/e-oj/Magic-Grid',
    },
    problem:
      'Magic Grid is a widely-used JavaScript library for dynamic grid layouts, but it lacked a first-class React integration. Developers using React had to write custom wrapper logic, leading to inconsistent implementations and integration bugs across the community.',
    solution:
      'Led development of use-magic-grid, the official React port of Magic Grid. Designed a clean, hook-based API that encapsulates grid initialization, resize handling, and content update detection — enabling React developers to integrate dynamic grids with a single import and minimal configuration.',
    architecture: {
      frontend: 'Pure JavaScript/TypeScript library with zero dependencies. React port built as a custom hook (useMagicGrid) with ref-based DOM integration. Published as a standalone npm package.',
      backend: 'N/A — client-side library. Build pipeline uses Rollup for tree-shakeable ESM and CJS bundles.',
      database: 'N/A — stateless layout library.',
      infrastructure: 'Published on npm with semantic versioning. GitHub repository with CI for automated testing. Comprehensive README and API documentation.',
    },
    highlights: [
      'Designed and shipped features for a library with 3.1K+ GitHub stars and 246K+ npm downloads, focusing on clean, extensible API design',
      'Led development of use-magic-grid, the official React port, building reusable hook-based abstractions for seamless integration',
      'Conducted code reviews, resolved community issues, and facilitated team collaboration to deliver features on schedule',
      'Maintained backward compatibility while extending the API surface for new use cases',
    ],
    challenges:
      'The React port needed to handle dynamic content changes (images loading, elements added/removed) without requiring manual re-initialization. I designed the hook to use a MutationObserver internally, automatically detecting DOM changes and repositioning grid items. The challenge was debouncing these updates efficiently — too aggressive and the grid jitters on every render; too passive and newly loaded content appears misaligned.',
    results:
      '3.1K+ GitHub stars and 246K+ npm downloads across the ecosystem. React port adopted by multiple projects. Active community with ongoing issue resolution and feature development.',
    images: [
      '/images/projects/magic-grid/thumbnail.png',
      '/images/projects/magic-grid/responsive.png',
    ],
  },
  {
    slug: 'travercity',
    title: 'Travercity',
    tagline: 'Full-stack travel information platform with country search, Yelp-powered discovery, and community blogs.',
    description:
      'A full-stack travel information website where users can search countries, explore activities via Yelp API, read community blog posts, and plan trips — built with PHP, MySQL, JavaScript, and third-party APIs on a traditional LAMP stack.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Yelp API', 'Google Maps', 'HTML/CSS'],
    thumbnail: '/images/projects/travercity/thumbnail.png',
    featured: false,
    year: '2023',
    links: {
      live: 'https://esstar612.github.io/travercity-demo/',
    },
    sourceNote:
      'Source lives in a private RPI course repository and can be shared on request. The live link is a static capture of the site, since the original runs on PHP and MySQL.',
    problem:
      'Planning international travel requires piecing together information from dozens of sources — country guides, restaurant reviews, activity recommendations, and fellow travelers\' experiences. No single platform combines structured country information with real local business data and a community layer for sharing first-hand travel insights.',
    solution:
      'Travercity is a one-stop travel information platform with four integrated systems: a country search and discovery engine backed by a normalized MySQL database, Yelp Fusion API integration that surfaces real local businesses (restaurants, hotels, landmarks) for each country, a community blog system where users can create and comment on country-specific travel posts, and a personal travel log for journaling trips with photos. Session-based authentication ties everything together with personalized profiles.',
    architecture: {
      frontend: 'Vanilla HTML, CSS, and JavaScript with dynamic DOM manipulation. Shared header and footer components injected via JavaScript (HeaderAndFooter.js). Custom Poppins font with a purple accent theme. CSS organized per section for modularity.',
      backend: 'PHP handles routing, session-based authentication, database queries, and server-side rendering. Helper files (showContentFunctions.php, updateNavBar.php) modularize repeated logic. Country info pages stored as static HTML fragments loaded dynamically — adding a new country requires no code changes.',
      database: 'MySQL with a normalized relational schema. Countries linked to activities and blog posts via foreign keys. User accounts linked to posts, comments, and travel logs. Password hashing for credential security.',
      infrastructure: 'Traditional LAMP stack (Linux, Apache, MySQL, PHP). Yelp Fusion API called server-side via PHP with results passed to the frontend via AJAX. Google Maps API embedded for location exploration.',
    },
    highlights: [
      'Designed a normalized relational database schema linking users, countries, activities, blog posts, comments, and travel logs with proper foreign key relationships',
      'Integrated Yelp Fusion API server-side to merge real business data (restaurants, hotels, landmarks) with custom country content — results fetched via AJAX for dynamic page updates',
      'Built a full session-based authentication system with signup, login, profile management, editable user fields (name, pronouns, home country), and secure password hashing',
      'Architected a modular content system where country detail pages load HTML fragments dynamically — new countries can be added without touching application code',
      'Implemented a community blog system with per-country post creation, image uploads, and threaded comments',
    ],
    challenges:
      'This was a team project with multiple contributors, which meant coordinating across database design, frontend development, and PHP backend work simultaneously. The biggest technical challenge was the Yelp API integration — results needed to be fetched server-side (to protect API keys), cached appropriately, and then served to the frontend via AJAX without blocking page loads. The content architecture also required careful planning: country pages needed to be data-driven enough to scale, but rich enough to feel hand-crafted, which led to the HTML fragment approach where each country\'s content lives in modular files loaded dynamically by the PHP backend.',
    results:
      'Delivered a fully functional multi-page travel platform with user authentication, country search across a normalized database, real Yelp business data integration, community blog posts with comments, and personal travel logging. Successfully completed as a collaborative team project with clear separation of responsibilities across database, frontend, and backend.',
    images: [
      '/images/projects/travercity/country-detail.png',
      '/images/projects/travercity/blog.png',
      '/images/projects/travercity/search-results.png',
      '/images/projects/travercity/landing.png',
      '/images/projects/travercity/account.png',
    ],
  },
];

/** Returns only featured projects */
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

/** Find a project by slug */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Get all project slugs for static generation */
export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
