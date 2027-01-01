/* ============================================================
   SITE CONTENT, this is the only file you normally edit.
   Add a publication, a news item, an award: edit the arrays below.
   Then run `node build.js` and push.

   This file is public, comments included.
   ============================================================ */

const profile = {
  name: "Mostafa Jafarian Abyaneh",
  title: "Ph.D. Student, Civil Engineering",
  // Shown beside the title and handed to search engines. Someone reading a
  // search result wants to know where you are before almost anything else.
  location: "College Park, Maryland",
  // Goes into the <title> of every page. Your name alone loses to several other
  // Mostafa Jafarians with older, better-linked pages; the institution is the
  // word that tells a search engine (and a human) which one you are.
  affiliation: "University of Maryland",
  image: "assets/profile.jpg",
  // The picture apps show when someone shares the site link (og:image).
  // 1200 x 630, with the photo and the name inside the middle 630 x 630, so
  // both the wide and the small square previews show them whole. Remake it with
  // share-card.js after the name, the title or the photo changes.
  shareImage: "assets/share-card.jpg",
  // The photo search engines may show beside the result. They show a square and
  // cut a tall photo themselves, so this one is already square. No text in it.
  searchImage: "assets/profile-search.jpg",
  // The first sentence under the name: what the research is for, in one line on a
  // desktop screen. Layout from Mojtaba's site, 2026-12-25.
  statement: `My research seeks to understand and predict deformation and failure in materials and structures.`,
  // Who and where. The title line above it already says Ph.D. student and civil
  // engineering, and College Park, so this does not.
  bio: `I work with Prof. Yunfeng Zhang in the Structural Engineering Laboratory
        at the University of&nbsp;Maryland.`,
  // The text in search results and link previews. It stands alone there, so it
  // says who he is, starting with the full name: people search the name, and
  // Google shows this line under the result. The page itself does not print it.
  description: `Mostafa Jafarian Abyaneh is a Ph.D. student in civil engineering at the
        University of Maryland, College Park, working with
        Prof. Yunfeng Zhang
        in the Structural Engineering Laboratory.`,
  // Research Interests, the first section under the photo: three topics with three
  // short points each. Two or three words per point, so each one stays on ONE line
  // on every screen. Fields and problems only; the software is under skills.
  researchTitle: `Research Interests`,
  researchPoints: [
    { topic: `Constitutive Modeling`, points: [`Metals`, `Composites`, `Geomaterials`] },
    { topic: `Computational Mechanics`, points: [`Nonlinear Finite Elements`, `Damage and Failure`, `Experimental Validation`] },
    { topic: `Machine Learning`, points: [`Data-Driven Modeling`, `Deep Learning`, `Surrogate Models`] },
  ],
};

const links = [
  // Boxes under the name, in this order. "CV" gives the file itself: a recruiter
  // wants something to read, print or attach. The whole CV is on this page anyway.
  //
  // "Resume" used to sit here too. Two links a recruiter reads as synonyms is a
  // decision you are making them make, and a resume is tailored per application.
  // To put it back:
  //   { name: "Resume", url: "assets/resume.pdf" },
  // and restore the copy_if_diff line for resume.pdf in publish.sh.
  { name: "CV",       url: "assets/cv.pdf" },
  { name: "Email",    url: "mailto:mjafaria@umd.edu" },
  { name: "LinkedIn", url: "https://linkedin.com/in/mostafa-aby" },
  { name: "Scholar",  url: "https://scholar.google.com/citations?user=bxRWCD4AAAAJ&hl=en" },
];

/* Not shown on the page since 2026-12-25: researchPoints above says it in shorter
   words. Search engines still read this list as his fields (knowsAbout in
   build.js), and check-consistency.py compares it with the CV. */
const interests = [
  "Computational Solid Mechanics",
  "Nonlinear Finite Element Analysis",
  "Constitutive Modeling of Materials",
  "Machine Learning &amp; Deep Learning",
  "Data-Driven Materials Modeling",
];

/* Publications.
   group         -> which section the entry appears under, keyed to pubSections
                    below. Mirrors the CV: archival journal work first, then
                    conference proceedings.
   status        -> colored badge: "published" | "review" | "revision" | "preprint" | "prep"
   slug          -> the permalink, e.g. /pub/cfft-piles-sand/
   abstract      -> VERBATIM published abstract, or null.
                    null means no detail page is generated for this paper.
                    NEVER paraphrase here, paste the real text or leave it null.
   abstractSource-> where the abstract text came from, shown as attribution.

   Order matters: entries render in the order written, so keep each group
   reverse-chronological, exactly as the CV lists them.                      */
const publications = [
  {
    slug: "cfft-piles-sand",
    group: "peer-reviewed",
    title: "Numerical Modeling of the Lateral Behavior of Concrete-Filled FRP Tube Piles in Sand",
    authors: "<strong>M. Jafarian Abyaneh</strong>, H. El Naggar, P. Sadeghian",
    venues: ["ASCE International Journal of Geomechanics, Vol. 20, No. 8, 04020108, 2020"],
    status: "published",
    links: [
      { label: "DOI", url: "https://doi.org/10.1061/(ASCE)GM.1943-5622.0001725" },
      { label: "Full text (DalSpace)", url: "https://hdl.handle.net/10222/79694" },
      { label: "Scholar", url: "https://scholar.google.com/citations?user=bxRWCD4AAAAJ&hl=en" },
    ],
    // Paywalled at ASCE, so no abstract is reproduced here. If you want a
    // detail page for this paper, paste YOUR OWN accepted-manuscript abstract
    // (you hold the right to it) between backticks and rebuild. Never paste the
    // publisher's typeset text.
    abstract: null,
  },
  {
    slug: "rock-softening",
    group: "peer-reviewed",
    title: "Softening Behavior and Volumetric Deformation of Rocks",
    authors: "<strong>M. Jafarian Abyaneh</strong>, V. Toufigh",
    venues: ["ASCE International Journal of Geomechanics, Vol. 18, No. 8, 04018084, 2018"],
    status: "published",
    links: [
      { label: "DOI", url: "https://doi.org/10.1061/(ASCE)GM.1943-5622.0001200" },
      { label: "Scholar", url: "https://scholar.google.com/citations?user=bxRWCD4AAAAJ&hl=en" },
    ],
    abstract: null,
  },
  {
    slug: "concrete-triaxial",
    group: "peer-reviewed",
    title: "Study of Behavior of Concrete under Axial and Triaxial Compression",
    authors: "V. Toufigh, <strong>M. Jafarian Abyaneh</strong>, K. Jafari",
    venues: ["ACI Materials Journal, Vol. 114, No. 4, pp. 619-629, 2017"],
    status: "published",
    links: [
      { label: "DOI", url: "https://doi.org/10.14359/51689716" },
      { label: "ACI", url: "https://www.concrete.org/publications/internationalconcreteabstractsportal.aspx?m=details&i=51689716" },
    ],
    abstract: null,
  },
  {
    slug: "concrete-uniaxial-experimental",
    group: "peer-reviewed",
    title: "Experimental Study of Different Types of Concrete in Uniaxial Compression Test",
    authors: "K. Jafari, <strong>M. Jafarian Abyaneh</strong>, V. Toufigh",
    venues: ["International Journal of Civil and Environmental Engineering, Vol. 10, No. 12, pp. 1647-1651, 2017"],
    status: "published",
    // WASET papers usually carry a Zenodo DOI. Find yours (search the title on
    // zenodo.org) and add it here: { label: "DOI", url: "https://doi.org/10.5281/zenodo...." }
    links: [],
    abstract: null,
  },
  {
    slug: "concrete-constitutive-uniaxial",
    group: "peer-reviewed",
    title: "Constitutive Modeling of Different Types of Concrete under Uniaxial Compression",
    authors: "<strong>M. Jafarian Abyaneh</strong>, K. Jafari, V. Toufigh",
    venues: ["International Journal of Civil and Environmental Engineering, Vol. 10, No. 12, pp. 1483-1486, 2016"],
    status: "published",
    // Same as above, a Zenodo DOI probably exists for this one.
    links: [],
    abstract: null,
  },
  {
    slug: "masc-thesis",
    group: "peer-reviewed",
    title: "Numerical Modeling of Concrete-Filled Fiber-Reinforced Polymer Piles",
    authors: "<strong>M. Jafarian Abyaneh</strong>",
    // Google Scholar dates the deposit 2019; the degree completed in 2020.
    venues: ["Master's thesis, Dalhousie University, 2019"],
    status: "published",
    links: [{ label: "Full text (DalSpace)", url: "https://hdl.handle.net/10222/76578" }],
    abstract: null,
  },
  {
    slug: "frp-pile-soil-interaction-csce",
    group: "conference",
    title: "Soil-Structure Interaction Modeling of FRP Composite Piles",
    authors: "<strong>M. Jafarian Abyaneh</strong>, H. El Naggar, P. Sadeghian",
    venues: ["CSCE Annual Conference, Fredericton, NB, Canada, 2018"],
    status: "published",
    links: [{ label: "Full text (DalSpace)", url: "https://hdl.handle.net/10222/74111" }],
    abstract: null,
  },
  {
    slug: "tire-derived-aggregate-bridges",
    group: "conference",
    title: "Tire-Derived Aggregate Concrete for Bridge Applications",
    authors: "<strong>M. Jafarian Abyaneh</strong>, P. Sadeghian, H. El Naggar",
    venues: ["10th Int. Conference on Short and Medium Span Bridges (SMSB), CSCE, Quebec City, QC, 2018"],
    status: "published",
    links: [{ label: "Full text (DalSpace)", url: "https://hdl.handle.net/10222/74116" }],
    abstract: null,
  },
  {
    slug: "cfft-lateral-geoottawa",
    group: "conference",
    title: "Lateral Behaviour of Concrete-Filled FRP Tube Piles",
    authors: "<strong>M. Jafarian Abyaneh</strong>, H. El Naggar, P. Sadeghian",
    venues: ["GeoOttawa, Ottawa, ON, Canada, 2017"],
    status: "published",
    links: [{ label: "Full text (DalSpace)", url: "https://hdl.handle.net/10222/73400" }],
    abstract: null,
  },
];

/* The publication sections, in the order they appear on the page.
   Same split, same names as the CV, plus Working Papers & Under Review
   (empty until a paper is under review; empty groups print no heading). */
const pubSections = [
  { key: "peer-reviewed", title: "Publications", short: "Publications" },
  { key: "working", title: "Working Papers &amp; Under Review", short: "Working Papers" },
  { key: "conference", title: "Conference Proceedings", short: "Conference" },
];

/* Talks and posters, kept apart from the publication list, as in the CV.
   type -> which section it belongs to, keyed to talkSections below.
   Empty for now; an empty section prints no heading and no nav link.

   {
     type: "conference",
     title: "Talk Title",
     authors: "<strong>M. Jafarian Abyaneh</strong>, ...",
     venue: "Meeting Name, City, ST",
     date: "Jun. 2018",
     note: "Poster presentation",
   },                                                                        */
const presentations = [
  // Added 2026-11-27, same shape as Mojtaba's posters and the CV entry.
  {
    type: "presentation",
    title: "Experimental and Numerical Evaluation of Aluminum Sign Clips for Overhead Highway Signs",
    authors: "<strong>M. Jafarian Abyaneh</strong>, Y. Zhang",
    venue: "Research Day, Fall 2026 Board of Visitors Meeting, Department of Civil and Environmental Engineering, University of Maryland, College Park, MD",
    date: "Nov. 2026",
    note: "Poster presentation",
  },
];

/* Merged into one Presentations section in build.js, with <h3> subheadings
   for "Conference" and "Workshop" when entries use those types. */
const talkSections = [
  { key: "conference", title: "Conference" },
  { key: "workshop", title: "Workshop" },
];

/* News is for things that are not already listed elsewhere on the page, or that
   a reader would want dated. Sorts newest-first on its own. */
const news = [
  { date: "2026-11-18", text: `Presented a poster on aluminum sign clips for overhead highway signs at CEE Research Day (Fall 2026 Board of Visitors Meeting), University of Maryland.` },
  { date: "2026-01-01", text: `Started my Ph.D. in civil engineering at the University of Maryland, College Park, with Prof. Yunfeng Zhang.` },
];

/* ---- Selected research -------------------------------------------------
   The part of the page a stranger actually looks at. One entry per line of
   work: a one-line hook, then bullets, nobody reads a paragraph on a personal
   site. Keep each bullet to one line at reading width.

   RULE: an entry appears here only if the work behind it is already public , 
   published, or posted as a preprint. That covers the figures AND the
   description: these cards explain how the method works, and that is not
   something to put on an indexed page before the paper is out.

   FIGURES: none of the three published papers is open access, so their figures
   cannot be reposted here, ASCE and ACI hold that copyright. If you want a
   picture in one of these cards, make a NEW figure from your own model output
   rather than lifting one from the typeset PDF.                              */
const research = [
  {
    id: "cfft-piles",
    title: "What a composite pile actually does when you push it sideways",
    status: "published",
    hook: "Steel piles corrode. FRP tubes filled with concrete do not, but nobody could predict how they bend in soil.",
    points: [
      "A nonlinear finite element model built on the <em>disturbed state concept</em>, resolving the soil-FRP interface rather than assuming it away.",
      "Validated against <strong>full-scale field tests</strong> from a highway bridge on Route 40, Virginia.",
      "Handles material and geometric nonlinearity together, so the prediction holds at large lateral deflection.",
    ],
    links: [
      { label: "Paper", url: "https://doi.org/10.1061/(ASCE)GM.1943-5622.0001725" },
    ],
  },
  {
    id: "rock-softening",
    title: "Modeling rock after it has already started to fail",
    status: "published",
    hook: "Past its peak strength, rock keeps carrying load while it falls apart. Most models stop being useful exactly there.",
    points: [
      "Treats the material as an interpolation between a <em>relatively intact</em> and a <em>fully adjusted</em> state, with a disturbance function moving between them.",
      "Captures both the softening branch and the volumetric strain reversal that comes with it.",
      "Elastoplastic and disturbance parameters calibrated against triaxial test data for several rock types.",
    ],
    links: [
      { label: "Paper", url: "https://doi.org/10.1061/(ASCE)GM.1943-5622.0001200" },
    ],
  },
  {
    id: "concrete-triaxial",
    title: "Four kinds of concrete, squeezed from every direction",
    status: "published",
    hook: "Confine concrete and it gets stronger and far more ductile. How much depends on what the concrete is made of.",
    points: [
      "Uniaxial and triaxial compression testing of <strong>polymer concrete</strong> at three epoxy contents, ordinary cement concrete, lightweight concrete, and lime-mortar soil.",
      "Polymer concrete showed higher strength, ductility, and energy absorption than either ordinary or lightweight concrete.",
      "Constitutive parameters fitted to the measured stress-strain and volumetric-strain curves for each material.",
    ],
    links: [
      { label: "Paper", url: "https://doi.org/10.14359/51689716" },
    ],
  },
];

/* Public repositories worth a stranger's click.
   Empty for now, the Code section prints nothing until there is something in
   here. Add an entry when you push a repo:

   {
     name: "repo-name",
     url: "https://github.com/mostafa-aby/repo-name",
     lang: "Python",
     detail: "One line: what it does and who it is for.",
   },

   One repo may carry a `featured` block with a demo video; see your brother's
   data.js for the shape.                                                     */
const code = [];

const experience = [
  // Plain label, colon, then what was done (career-writing skill, adopted from
  // Mojtaba's rules 2026-11-27). Same wording as the CV; 190 characters at most,
  // which is two lines on a desktop screen.
  {
    role: "Doctoral Research Assistant",
    org: "University of Maryland, College Park",
    location: "College Park, MD",
    dates: "Jan. 2026 - Present",
    points: [
      "Sign clips (MDOT SHA): found that bolt yielding governs uplift capacity, with clips about 60% stronger; led over 30 load tests on the aluminum clips that hold overhead highway sign panels.",
      "Finite element model: matched the tests, with peak load inside the measured range, using an Ansys model of the bolted connection with pretension on UMD's high-performance computing cluster.",
    ],
  },
  {
    role: "Doctoral Research Assistant",
    org: "University of Connecticut",
    location: "Storrs, CT",
    dates: "Sep. 2024 - Dec. 2025",
    points: [
      "Composite damage: modeled how damage starts and grows in a CFRP composite, using randomized representative volume elements (RVEs) with elastic-plastic response in Abaqus.",
      "Automation: ran multiple composite models in one batch with a Python pipeline for geometry, meshing, and random properties.",
      "Sampling: varied the material properties across the simulated cases by applying statistical sampling.",
    ],
  },
  {
    role: "Data Analyst",
    org: "Freelance",
    location: "Fredericton, NB, Canada",
    dates: "Nov. 2020 - Aug. 2024",
    points: [
      "Data quality: raised database accuracy and the reliability of client analyses by cleaning and standardizing client datasets.",
      "Analysis: gave clients recommendations for their business decisions, based on large user datasets.",
    ],
  },
  {
    role: "Graduate Research Assistant",
    org: "Dalhousie University",
    location: "Halifax, NS, Canada",
    dates: "Sep. 2017 - May 2020",
    points: [
      "Lateral pile response: found that slenderness and soil affect the bending of FRP tube piles most, using a nonlinear finite element code in MATLAB validated against full-scale bridge tests.",
      "Axial pile response: modeled FRP piles in multi-layered soil in PLAXIS 3D.",
      "Recycled-tire bridge concrete: recommended a 5% limit on tire aggregate where strength matters, based on 12 compression tests.",
    ],
  },
  {
    role: "Graduate Research Assistant",
    org: "Sharif University of Technology",
    location: "Tehran, Iran",
    dates: "Sep. 2014 - Jan. 2017",
    points: [
      "Concrete testing: found polymer concrete over 2.2 times as strong as ordinary concrete; tested both, plus lightweight concrete and lime-mortar soil, under uniaxial and triaxial compression.",
      "Rock model: matched published triaxial tests on sandstone and granite, with a disturbed state model of softening and volume change.",
      "Peer review: contributed to peer review for journal submissions in materials engineering.",
    ],
  },
];

/* Teaching gets its own section rather than a bullet inside Experience: for a
   faculty reader it is a category they look for. Empty prints nothing.

   {
     role: "Graduate Teaching Assistant",
     org: "University Name",
     location: "City, ST",
     dates: "Sep. 2026 - Dec. 2026",
     points: ["<strong>Course Name</strong>, what you actually did."],
   },                                                                        */
const teaching = [
  // Same wording as the CV Teaching section (added 2026-12-06).
  {
    role: "Teaching Assistant in ENCE-444 Experimental Methods in Geotechnical Structural Engineering",
    org: "University of Maryland, College Park",
    location: "College Park, MD",
    dates: "Aug. 2026 - Dec. 2026",
    points: [
      "Structural testing labs: led undergraduate students through instrumentation and data acquisition.",
    ],
  },
];

const education = [
  { degree: "Ph.D. in Civil Engineering", school: "University of Maryland, College Park", dates: "2026 - Present", note: `Advisor: Prof. Yunfeng Zhang · Structural Engineering Laboratory` },
  { degree: "M.A.Sc. in Civil Engineering", school: "Dalhousie University", dates: "2017 - 2020", note: "Thesis: Numerical modeling of concrete-filled fiber-reinforced polymer piles" },
  { degree: "M.Sc. in Civil / Structural Engineering", school: "Sharif University of Technology", dates: "2014 - 2017", note: "Thesis: Constitutive modeling of brittle materials under triaxial compression" },
  { degree: "B.Sc. in Civil Engineering", school: "Iran University of Science and Technology", dates: "2010 - 2014", note: "" },
];

/* Honors and awards. Empty prints nothing. */
const awards = [];

/* Grants and awards that funded the research itself, as opposed to personal
   honors. Empty prints nothing. */
const funding = [];

/* Undergraduates you mentor, grouped by the program that funds the work.
   Empty prints nothing. See your brother's data.js for the shape.           */
const mentoring = [];

const affiliations = [];

/* Professional certifications, newest first. */
const certifications = [
  { name: "Improving Deep Neural Networks", issuer: "DeepLearning.AI on Coursera", date: "Apr. 2021" },
  { name: "Neural Networks and Deep Learning", issuer: "DeepLearning.AI on Coursera", date: "Apr. 2021" },
  { name: "Machine Learning", issuer: "Stanford University on Coursera", date: "Apr. 2021" },
  { name: "Python for Data Science and AI", issuer: "IBM on Coursera", date: "Sep. 2020" },
];

/* Not used on the page. */
const testScores = [];

const skills = [
  { group: "Programming", items: "Python, MATLAB, SQL, LaTeX, Typst, Git" },
  { group: "Finite Element Packages", items: "Abaqus, Ansys Mechanical, PLAXIS 3D, SAP2000, ETABS" },
  { group: "Computer-Aided Design", items: "SolidWorks, Ansys SpaceClaim, AutoCAD" },
  { group: "Simulation &amp; Testing", items: "Slurm (HPC), MTS TestSuite, 3D scanning" },
  { group: "Machine Learning &amp; Data", items: "PyTorch, TensorFlow, Keras, Scikit-learn, Pandas, NumPy, SciPy" },
];
