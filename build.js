/* ============================================================
   BUILD SCRIPT ,  run:  node build.js

   Reads assets/data.js and writes real, static HTML files:
     index.html               the homepage
     pub/<slug>/index.html    one indexable page per publication
     sitemap.xml              the list of URLs for Google

   Why this exists: search engines and link previewers (LinkedIn, X,
   Slack) do not reliably run JavaScript. Pre-rendering means your
   name and your papers are in the HTML itself, so they get indexed.

   You edit assets/data.js, then run `node build.js`, then push.
   ============================================================ */

const fs = require("fs");
const path = require("path");

/* ---- CHANGE THIS if you buy a custom domain --------------- */
const SITE_URL = "https://mostafa-aby.github.io";
/* e.g. "https://mostafajafarian.com" , no trailing slash.
   This must match your GitHub username: a repo named
   <username>.github.io is served at https://<username>.github.io  */

/* ---- ORCID -------------------------------------------------
   Free, takes five minutes: https://orcid.org/register
   Worth doing, it is how a search engine ties your name to your
   publication record, and it disambiguates you from every other
   Jafarian in the index. Paste the full URL here when you have it,
   e.g. "https://orcid.org/0000-0002-1825-0097".                 */
const ORCID = "https://orcid.org/0009-0005-1025-2257";

/* ---- GitHub profile ---------------------------------------
   Its README links back here. Not in the link row on the page; it goes to
   search engines only, with Scholar and LinkedIn, as "the same person". */
const GITHUB = "https://github.com/mostafa-aby";

/* ---- University page --------------------------------------
   A small page on the university web space that links back here. */
const UMD_PAGE = "https://terpconnect.umd.edu/~mjafaria/";

/* ---- Search engine site verification ----------------------
   Google Search Console → Add property → URL prefix → HTML tag.
   It shows: <meta name="google-site-verification" content="XXXX" />
   Paste ONLY the XXXX part below, rebuild, push, then click Verify.
   Bing Webmaster Tools works the same way (or just import from Google).
   Leave them empty until then; the tags are simply omitted. */
const GOOGLE_SITE_VERIFICATION = "9kJ1f3rlbHIawG54Ox-4wJyTbSjuPdr8UbL9Itcdh6A";
const BING_SITE_VERIFICATION = "";

/* ---- Cache busting ----------------------------------------
   Browsers cache CSS and JS hard. Without this, editing style.css and
   pushing leaves visitors, and you, looking at the old design until the
   cache expires. Appending a hash of the file's own contents means the URL
   changes only when the file changes, so updates appear immediately and
   unchanged files stay cached. */
const crypto = require("crypto");
const assetHash = (rel) => {
  try {
    const buf = fs.readFileSync(path.join(__dirname, rel));
    return crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8);
  } catch {
    return "0";
  }
};
const CSS_V = assetHash("assets/style.css");
const JS_V = assetHash("assets/site.js");
const ICON_V = assetHash("favicon.svg");
/* The photo for search results. Its address ends with a code made from the picture,
   so a new photo gets a new address and search engines cannot keep the old one. */
const searchPhoto = () => {
  const rel = D.profile.searchImage || D.profile.image;
  return `${SITE_URL}/${rel}?v=${assetHash(rel)}`;
};

/* ---- Load data.js as the single source of truth ----------- */
const src = fs.readFileSync(path.join(__dirname, "assets", "data.js"), "utf8");
const load = new Function(
  src +
    "\nreturn {profile,links,interests,publications,pubSections,presentations,talkSections," +
    "research,code,news,experience,teaching,education,awards,funding,mentoring," +
    "affiliations,certifications,testScores,skills};"
);
const D = load();

/* ---- Helpers ---------------------------------------------- */
const stripTags = (s) => String(s).replace(/<[^>]*>/g, "");
// JSON-LD holds plain text, not HTML, turn &amp; back into & etc.
const unescapeHtml = (s) =>
  String(s)
    .replace(/&amp;/g, "&")
    .replace(/&mdash;/g, ", ")
    .replace(/&ndash;/g, "-")
    .replace(/&middot;/g, "·")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const collapse = (s) => unescapeHtml(stripTags(s)).replace(/\s+/g, " ").trim();
// Same whitespace tidy-up, but for text that goes straight into the page and is
// allowed to carry its own <strong>/<em>. collapse() is for plain-text slots
// (JSON-LD, meta tags) and would strip that emphasis out.
const tidy = (s) => String(s).replace(/\s+/g, " ").trim();
const attr = (s) =>
  collapse(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const BADGE_LABEL = {
  published: "Published",
  review: "Under Review",
  revision: "In Revision",
  preprint: "Preprint",
  prep: "In Prep",
};

const badge = (status) =>
  status && BADGE_LABEL[status]
    ? `<span class="badge badge-${status}">${BADGE_LABEL[status]}</span>`
    : "";

const fmtDate = (iso) => {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  // "Nov. 2026", with the dot, the way the CV and every other date on the site
  // write it. May has no dot because it is not shortened.
  return d
    .toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
    .replace(/^(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec) /, "$1. ");
};

const paragraphs = (text) =>
  String(text)
    .split(/\n\s*\n/)
    .map((p) => p.trim().replace(/\s+/g, " "))
    .filter(Boolean)
    .map((p) => `<p>${p}</p>`)
    .join("");

/* Link icons (from Mojtaba's site, 2026-11-27). Inline, so the page still makes
   no external requests. Keyed by the link's own name in data.js; a link with no
   matching icon just shows its label. The label always stays beside the icon,
   which matters most for the marks people do not recognize (Scholar, CV). */
const ICONS = {
  Email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>`,
  Scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V17c0 1.3 2.7 2.5 6 2.5s6-1.2 6-2.5v-5.5"/></svg>`,
  GitHub: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>`,
  LinkedIn: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.22 8.98h4.56V24H.22V8.98Zm7.9 0h4.37v2.05h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7V24h-4.56v-7.38c0-1.76-.03-4.02-2.45-4.02-2.45 0-2.83 1.92-2.83 3.9V24H8.12V8.98Z"/></svg>`,
  CV: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h4"/></svg>`,
};

/* ---- Section renderers ------------------------------------ */
/* The photo shows at 320 x 427 at most, but the master is
   2331 x 3496 and 1.46 MB. srcset lets each screen fetch the smallest copy that
   is still sharp for it (1125 px covers a 4x screen); the full file stays as the
   fallback. Copies are made by photo-sizes.py next to profile.jpg:
   profile-500.jpg, profile-750.jpg, profile-1125.jpg. A missing copy is skipped. */
const PHOTO_WIDTHS = [500, 750, 1125];
function avatarSrcset(base) {
  const img = D.profile.image;
  const dot = img.lastIndexOf(".");
  const copies = PHOTO_WIDTHS.map((w) => [img.slice(0, dot) + "-" + w + img.slice(dot), w]).filter(
    ([f]) => fs.existsSync(path.join(__dirname, f))
  );
  if (!copies.length) return "";
  const list = copies.map(([f, w]) => `${base}${f} ${w}w`).join(", ");
  return ` srcset="${list}" sizes="(max-width: 639px) min(320px, 70vw), (max-width: 1150px) 28vw, 320px"`;
}

/* The bar at the top of every page: the sections a visitor looks for, in the order
   they come on the page, and the theme button (from Mojtaba's site, 2026-12-25).
   `home` is "" on the home page and the way back to it elsewhere. Items marked
   `wide` are left out on phones, where they would not fit. */
const MENU = [
  ["research", "Research", "wide"],
  ["news", "News", "wide"],
  ["experience", "Experience"],
  ["education", "Education", "wide"],
  ["skills", "Skills"],
  ["publications", "Publications"],
  ["contact", "Contact"],
];
/* drawn, not letters: the sun and moon characters look different on every device */
const SUN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"/></svg>`;
const MOON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.8 8.8 0 0 1 9.4 3.5a8.8 8.8 0 1 0 11.1 11.1z"/></svg>`;
const topbar = (home) =>
  `<div class="topbar"><div class="topbar-in">
      <a class="brand" href="${home || "#top"}"><span class="brand-name">${D.profile.name}</span><span class="brand-role">${D.profile.title.split(",")[0]}</span></a>
      <nav class="topnav" aria-label="Main">
        ${MENU.map(([id, label, cls]) => `<a${cls ? ` class="${cls}"` : ""} href="${home}#${id}">${label}</a>`).join("\n        ")}
      </nav>
      <button id="theme-toggle" type="button">
        <span class="when-dark">${SUN}</span><span class="when-light">${MOON}</span>
      </button>
    </div></div>`;

/* The buttons (2026-12-29): four in one row under the summary, each link once. On
   phones the last three are plain links beside the photo. Each has its own icon;
   the small arrow is only on the links of the papers. */
const ARROW = `<svg class="arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9 9 3M4.2 3H9v4.8"/></svg>`;
const icon = (d) => `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON = {
  cv: icon("M6 1.5h8.2L20 7.3v13.2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2zm7.3 1.9v4.8h4.8zM7.5 12v1.7h9V12zm0 4.2v1.7h9v-1.7z"),
  scholar: icon("M12 4 24 9.5 12 15 0 9.5zM5 13.5v4.3C6.7 19.4 9.2 20.3 12 20.3s5.3-.9 7-2.5v-4.3l-7 3.2zM24 9.45V17h-1.8v-6.7z"),
  linkedin: icon("M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1.3 7.7V19h2.9V9.7zM6.75 5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM10.1 9.7V19H13v-4.9c0-1.3.5-2.1 1.6-2.1s1.5.8 1.5 2.1V19H19v-5.5c0-2.7-1.3-4-3.3-4-1.4 0-2.3.7-2.8 1.5V9.7z"),
  email: icon("M3.5 4h17A1.5 1.5 0 0 1 22 5.5v.9l-10 6.3L2 6.4v-.9A1.5 1.5 0 0 1 3.5 4zM22 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5V8.7l10 6.3z"),
};
const iconLink = (url, label, name) =>
  `<a class="btn" href="${url}"${/^http/.test(url) ? ` target="_blank" rel="noopener noreferrer"` : ""}>${ICON[name]}<span>${label}</span></a>`;
const urlOf = (name) => D.links.find((l) => l.name === name).url;
const outLink = (url, label, cls) =>
  `<a${cls ? ` class="${cls}"` : ""} href="${url}" target="_blank" rel="noopener noreferrer">${label}${ARROW}</a>`;
/* Opens the PDF in a new tab instead of downloading it; the viewer has its own save button. */
function cvLink(base, cls) {
  return `<a class="${cls}" href="${base}${urlOf("CV")}" target="_blank" rel="noopener">${ICON.cv}<span>View CV</span></a>`;
}

/* The last section: two ways to reach him. Buttons are no use on paper, so the
   printed page has the address instead. */
const contact = () => {
  const mail = urlOf("Email");
  return `<p class="on-paper">${mail.replace("mailto:", "")}</p>
    <div class="actions">${iconLink(mail, "Email", "email")}${iconLink(urlOf("LinkedIn"), "LinkedIn", "linkedin")}</div>`;
};

function masthead(base) {
  return `
    <header class="masthead">
      <div class="identity">
        <p class="eyebrow">${D.profile.affiliation}</p>
        <h1>${D.profile.name}</h1>
        <p class="role">${D.profile.title.replace(/, (.+)$/, (all, field) => ", " + field.replace(/ /g, "&nbsp;"))}</p>
        <p class="place">${D.profile.location}</p>
        <p class="statement">${D.profile.statement}</p>
        <p class="statement">${D.profile.bio}</p>
        <div class="actions">${cvLink(base, "btn")}<div class="textlinks">${iconLink(urlOf("LinkedIn"), "LinkedIn", "linkedin")}${iconLink(urlOf("Scholar"), "Google Scholar", "scholar")}${iconLink(urlOf("Email"), "Email", "email")}</div></div>
      </div>
      <img class="avatar" src="${base}${D.profile.image}"${avatarSrcset(base)} alt="${attr(D.profile.name)}" width="320" height="427">
    </header>`;
}

/* Each renderer below returns only what goes INSIDE a section. The section
   wrapper, its id and its <h2> are added once, in homeSections().

   Every renderer must return "", not an empty <ul>, when it has no data, so
   that an empty section prints no heading. */
/* Research Interests: the topics side by side, each with a few short points. */
const researchTable = () =>
  `<div class="panel topics">${D.profile.researchPoints
    .map((t) => `<div class="topic"><h3>${t.topic}</h3><ul>${t.points.map((p) => `<li>${p}</li>`).join("")}</ul></div>`)
    .join("")}</div>`;

/* A paper gets its own page only when it has a real abstract to show. */
const hasPage = (p) => Boolean(p.abstract && String(p.abstract).trim());

/* One row: the year, the paper, its links. The year has its own column, so it is
   taken off the end of the venue line. */
const lastYear = (s) => (String(s).match(/(?:19|20)\d\d(?!.*(?:19|20)\d\d)/) || [""])[0];
const row = (when, title, lines, links) => `
        <li class="row">
          <div class="when">${when}</div>
          <div class="body">
            <h3 class="pub-title">${title}</h3>
            ${lines.filter(Boolean).join("\n            ")}
          </div>
          ${links ? `<div class="pub-links">${links}</div>` : ""}
        </li>`;

function pubItem(p, base) {
  const href = `${base}pub/${p.slug}/`;
  const parts = (p.links || []).map((l) => outLink(l.url, l.label));
  if (hasPage(p)) parts.push(`<a href="${href}">Abstract</a>`);

  // Only link the title somewhere real: our page, else the first external link.
  const titleHtml = hasPage(p)
    ? `<a href="${href}">${p.title}</a>`
    : p.links && p.links.length
    ? `<a href="${p.links[0].url}" target="_blank" rel="noopener noreferrer">${p.title}</a>`
    : p.title;

  const note = p.note ? ` <span class="muted">(${p.note})</span>` : "";
  // Already-published items under Publications / Conference Proceedings do not need a
  // redundant PUBLISHED pill; keep badges on Working Papers & Under Review.
  const statusBadge = p.status === "published" && p.group !== "working" ? "" : badge(p.status);
  const year = lastYear(p.venues[0]);
  const venues = p.venues.map((v) => v.replace(new RegExp(`, ${year}$`), ""));

  return row(
    year,
    titleHtml + statusBadge,
    [`<div class="pub-authors">${p.authors}</div>`, `<div class="pub-venue">${venues.join(" &middot; ")}${note}</div>`],
    parts.join("")
  );
}

/* One list per group, in the order pubSections gives them, so the page reads
   the way the CV does instead of as one undifferentiated pile. */
const pubList = (key, base) => {
  const items = D.publications.filter((p) => p.group === key);
  return items.length ? `<ul class="rows">${items.map((p) => pubItem(p, base)).join("")}</ul>` : "";
};

/* Talks and posters, merged into one Presentations section with <h3>
   subheadings from talkSections ("Conference", "Workshop"). Any entry whose
   type does not match talkSections (e.g. a general Research Day poster) still
   renders under Presentations so nothing is hidden. */
const talkItems = (items) =>
  items.length
    ? `<ul class="rows">${items
        .map((t) =>
          row(t.date, t.title, [
            `<div class="pub-authors">${t.authors}</div>`,
            `<div class="pub-venue">${t.venue}${t.note ? ` <span class="muted">(${t.note})</span>` : ""}</div>`,
          ])
        )
        .join("")}</ul>`
    : "";

const presentationsList = () => {
  if (!D.presentations.length) return "";
  const blocks = D.talkSections
    .map((g) => {
      const items = D.presentations.filter((t) => t.type === g.key);
      return items.length ? `<h3>${g.title}</h3>${talkItems(items)}` : "";
    })
    .filter(Boolean);
  const other = D.presentations.filter(
    (t) => !D.talkSections.some((g) => g.key === t.type)
  );
  if (other.length) blocks.push(talkItems(other));
  return blocks.join("");
};

const news = () => {
  if (!D.news.length) return "";
  const items = [...D.news]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(
      (n) =>
        `<li><span class="when">${fmtDate(n.date)}</span><span class="what">${n.text}</span></li>`
    )
    .join("");
  return `<ul class="news">${items}</ul>`;
};

/* Dated role blocks, Experience and Teaching are the same shape.
   compact: heading line only. The homepage wants the trajectory at a glance;
   the CV page wants the bullets. */
/* "University of Maryland, College Park · College Park, MD" said the city twice
   and left "MD" alone on a line on phones. When the organization's name already
   holds the city, the place is left out. */
const orgPlace = (e) => {
  if (!e.location) return "";
  const city = e.location.split(",")[0].trim();
  return city && e.org.includes(city) ? "" : ` &middot; ${e.location}`;
};

/* The date on the left, everything else on the right. */
const entry = (when, title, sub, rest) => `
      <div class="entry">
        <div class="when">${when}</div>
        <div class="body">
          <h3 class="entry-role">${title}</h3>
          ${sub ? `<div class="entry-org">${sub}</div>` : ""}
          ${rest || ""}
        </div>
      </div>`;

const roles = (items, compact) =>
  items
    .map((e) =>
      entry(e.dates, e.role, `${e.org}${orgPlace(e)}`, compact ? "" : `<ul>${e.points.map((p) => `<li>${p}</li>`).join("")}</ul>`)
    )
    .join("");

const experience = (compact) => roles(D.experience, compact);
const teaching = () => roles(D.teaching);

const education = () =>
  D.education
    .map((e) => entry(e.dates, e.degree, e.school, e.note ? `<div class="entry-note">${e.note}</div>` : ""))
    .join("");

/* Mentees grouped under the program that funds them, so a reader can tell the
   funded students from the volunteer teams at a glance. */
const mentoring = () =>
  D.mentoring
    .map(
      (g) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-role">${g.program}</span>
          <span class="entry-when">${g.dates}</span>
        </div>
        <ul>${g.entries
          .map((m) => `<li><strong>${m.name}</strong> &middot; ${m.detail}</li>`)
          .join("")}</ul>
      </div>`
    )
    .join("");

/* Certifications read as name / issuer / date, the same three-part shape as a
   degree, so they get the same entry treatment rather than a flat bullet list. */
const certifications = () => D.certifications.map((c) => entry(c.date, c.name, c.issuer)).join("");

// Returns "" for an empty array, so the section disappears entirely.
const list = (arr) => (arr.length ? `<ul>${arr.map((x) => `<li>${x}</li>`).join("")}</ul>` : "");

const skills = () =>
  D.skills
    .map(
      (s) =>
        `<div class="skill-row"><span class="skill-group">${s.group}</span> <span class="skill-items">${s.items}</span></div>`
    )
    .join("");

/* Section ids come from the nav label, so the URL of an anchor reads the way
   the link does: #conference-papers, not #conference. */
const slugId = (label) =>
  collapse(label).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* Selected research. Each entry is a figure (when the work is public), a short
   plain-language paragraph, and links. Entries with neither figure nor stats
   still read correctly, the figure block is simply absent. */
const researchLinks = (r, base) =>
  (r.links || []).length
    ? `<div class="pub-links">${r.links
        .map((l) => {
          const internal = !/^https?:/.test(l.url);
          const href = internal ? base + l.url : l.url;
          const attrs = internal ? "" : ` target="_blank" rel="noopener noreferrer"`;
          return `<a href="${href}"${attrs}>${l.label}</a>`;
        })
        .join(`<span class="sep"> &middot; </span>`)}</div>`
    : "";

/* Three headline numbers, for a project that has results but no public figure.
   Plain text in the page's own ink, a number is not a series, so it gets no
   colour of its own. */
const statRow = (stats) =>
  `<div class="stats">${stats
    .map(
      (t) =>
        `<div class="stat"><div class="stat-value">${t.value}</div><div class="stat-label">${t.label}</div></div>`
    )
    .join("")}</div>`;

const researchList = (base) =>
  D.research
    .filter((r) => !r.hidden)
    .map((r) => {
      const fig = r.image
        ? `<figure class="fig">
          <img src="${base}${r.image.src}" alt="${attr(r.image.alt)}" width="${r.image.width}" height="${r.image.height}" loading="lazy" decoding="async">
          <figcaption>${r.image.caption}</figcaption>
        </figure>`
        : "";
      return `
      <article class="project">
        <h3>${r.title}${badge(r.status)}</h3>
        <p class="hook">${tidy(r.hook)}</p>
        <ul class="points">${(r.points || [])
          .map((p) => `<li>${tidy(p)}</li>`)
          .join("")}</ul>
        ${r.stats ? statRow(r.stats) : ""}
        ${fig}
        ${researchLinks(r, base)}
      </article>`;
    })
    .join("");

/* Public repositories. One may carry a demo and lead the section; the rest stay
   terse, a name, what it is, what it is written in. */
const featuredTool = (f, base) => {
  const v = f.video;
  return `
      <article class="tool">
        <h3>${f.title}</h3>
        <p class="hook">${tidy(f.hook)}</p>
        ${f.note ? `<div class="tool-note">${tidy(f.note)}</div>` : ""}
        <div class="pub-venue">${f.meta}</div>
        <figure class="fig">
          <video class="demo" src="${base}${v.src}" poster="${base}${v.poster}"
            width="${v.width}" height="${v.height}" aria-label="${attr(v.alt)}"
            autoplay muted loop playsinline preload="metadata"></video>
        </figure>
        <div class="pub-links">${f.links
          .map(
            (l) =>
              `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
          )
          .join(`<span class="sep"> &middot; </span>`)}</div>
      </article>`;
};

const codeList = (base) => {
  if (!D.code.length) return "";
  const lead = D.code.filter((c) => c.featured);
  const rest = D.code.filter((c) => !c.featured);
  return (
    lead.map((c) => featuredTool(c.featured, base)).join("") +
    (rest.length
      ? `<ul class="repos">${rest
          .map(
            (c) => `
        <li>
          <div class="pub-title"><a href="${c.url}" target="_blank" rel="noopener noreferrer">${c.name}</a></div>
          <div class="pub-authors">${c.detail}</div>
          <div class="pub-venue">${c.lang}</div>
        </li>`
          )
          .join("")}</ul>`
      : "")
  );
};

/* ---- The page, as one ordered list of sections -------------
   A section whose renderer returned "" is dropped here, so it prints no heading.
   `short` names the section in slugs and links. */
function collect(fn) {
  const out = [];
  fn((id, title, inner, short) => {
    if (inner) out.push({ id, title, inner, short: short || title });
  });
  return out;
}

/* THE page. There is only one, and it is the CV.

   An earlier version split this in two: a homepage that pitched the work and a
   /cv/ page holding the record. That split made a visitor choose between two
   links that sound like the same thing, and the PDF in the link row already
   serves anyone who just wants the document. So the record lives here, in CV
   order, and the PDF is one click away for anyone who wants to print it.

   Same order as Mojtaba's site (2026-12-25): current research and news first,
   then the core record (Experience, Education, Skills), the papers and
   presentations, then teaching and the rest, and Contact last. Education stays
   below Experience. */
const homeSections = (base) =>
  collect((add) => {
    add("research", D.profile.researchTitle, researchTable());
    add("news", "News", news());
    add("experience", "Experience", experience(false));
    add("education", "Education", education());
    add("skills", "Technical Skills", skills(), "Skills");
    D.pubSections.forEach((g) => add(slugId(g.short), g.title, pubList(g.key, base), g.short));
    add("presentations", "Research Presentations", presentationsList(), "Presentations");
    add("teaching", "Teaching", teaching());
    add("awards", "Honors and Awards", list(D.awards), "Awards");
    add("funding", "Research Funding", list(D.funding), "Funding");
    add("mentoring", "Mentoring", mentoring());
    add("code", "Code", codeList(base));
    // Certifications after the core record: MOOCs should not outrank skills or papers.
    add("certifications", "Certifications", certifications(), "Certifications");
    add("affiliations", "Professional Affiliations", list(D.affiliations), "Affiliations");
    add("contact", "Contact", contact());
  });


/* Every section reads the same way: title on top, rows under it across the page.
   Publications also has the Google Scholar button, at the right end of its title. */
const titleHtml = (x) => x.id === "publications"
  ? `<div class="title-row"><h2>${x.title}</h2>${iconLink(urlOf("Scholar"), "All on Google Scholar", "scholar")}</div>`
  : `<h2>${x.title}</h2>`;
const sectionHtml = (x) =>
  `<section id="${x.id}" class="full">${titleHtml(x)}<div class="content">${x.inner}</div></section>`;

/* Contact is the exception: a navy band from edge to edge of the window, like the
   top bar, with the text column inside it. It ends the page, so the last line
   (name and date) sits at its bottom. */
const isBand = (x) => x.id === "contact";
const bandHtml = (x) =>
  `<section id="${x.id}" class="panel"><div class="container band"><h2>${x.title}</h2>${x.inner}</div><div class="container">${footer()}</div></section>`;

/* The text column in the middle of the window. */
const column = (html) => `<div class="container">\n${html}\n</div>`;

const footer = () =>
  `<footer>&copy; ${new Date().getFullYear()} ${D.profile.name}<span>Updated ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span></footer>`;

/* ---- Structured data: tells Google you are a person -------- */
function personJsonLd() {
  // ORCID is not in the visible link row, almost nobody clicks it, but it
  // still belongs here: this is how a search engine ties your name to your
  // publication record. Machines read sameAs; people read the link row.
  const sameAs = [
    ...new Set([...D.links.filter((l) => /^https?:/.test(l.url)).map((l) => l.url), GITHUB, ORCID, UMD_PAGE]),
  ]
    .filter(Boolean)
    .map((u) => u.replace("https://linkedin.com/", "https://www.linkedin.com/")); // the address LinkedIn itself uses

  // Your papers are indexed under three different forms of your name. Listing
  // them here is what lets a search engine merge them into one person.
  const person = {
      "@type": "Person",
      "@id": SITE_URL + "/#person",
      name: D.profile.name,
      givenName: "Mostafa",
      familyName: "Jafarian Abyaneh",
      // Your papers are indexed under several forms of your name, and there are
      // other researchers called Mostafa Jafarian. Listing every form you
      // actually publish under is how a search engine merges them into one
      // person instead of scattering them across several.
      alternateName: [
        "M. Jafarian Abyaneh",
        "Mostafa J. Abyaneh",
        "M. J. Abyaneh",
        "Mostafa Jafarian",
      ],
      url: SITE_URL + "/",
      image: searchPhoto(),
      jobTitle: D.profile.title,
      ...(D.profile.location
        ? { homeLocation: { "@type": "Place", name: D.profile.location } }
        : {}),
      description: collapse(D.profile.description),
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "University of Maryland, College Park",
        url: "https://www.umd.edu/",
      },
      // Past institutions only, de-duplicated, the current one is `affiliation`.
      alumniOf: [...new Set(D.education.map((e) => e.school))]
        .filter((s) => s !== "University of Maryland, College Park")
        .map((name) => ({ "@type": "CollegeOrUniversity", name })),
      knowsAbout: D.interests.map(collapse),
      sameAs,
  };

  // WebSite: the name Google may print above the result (it printed "GitHub").
  // ProfilePage: says this whole page is about one person, the one above.
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": SITE_URL + "/#website",
          url: SITE_URL + "/",
          name: D.profile.name,
          alternateName: ["Mostafa Jafarian", "mostafa-aby.github.io"],
        },
        {
          "@type": "ProfilePage",
          "@id": SITE_URL + "/#page",
          url: SITE_URL + "/",
          name: D.profile.name,
          isPartOf: { "@id": SITE_URL + "/#website" },
          // The picture we prefer beside the search result.
          primaryImageOfPage: searchPhoto(),
          dateModified: new Date().toISOString().slice(0, 10) + "T00:00:00Z", // Google wants a time too
          mainEntity: person,
        },
      ],
    },
    null,
    2
  );
}

function articleJsonLd(p) {
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      headline: collapse(p.title),
      author: collapse(p.authors)
        .split(",")
        .map((a) => ({ "@type": "Person", name: a.trim() })),
      publisher: collapse(p.venues[0]),
      abstract: collapse(p.abstract).slice(0, 500),
      url: `${SITE_URL}/pub/${p.slug}/`,
      ...(p.links && p.links[0] ? { sameAs: p.links[0].url } : {}),
    },
    null,
    2
  );
}

/* ---- Page shell ------------------------------------------- */
/* Line breaks (from Mojtaba's site, 2026-12-25). Every line fills its width, and
   only SHORT things are held together with a no-break space: initials with a
   surname, "Vol. 7", "Nov. 2026", "College Park", and a short last word with the
   word before it. Longer pieces stay whole only on wide screens (nb-wide): on a
   phone they would leave a hole at the right. Only visible text is touched
   (between > and <), never an attribute or a script. */
const KEEP = /\([^()]{3,30}\)[.,:]?|[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+[.,]?/g;
const GLUE = /\b((?:[A-Z]|Prof|pp|Vol|No|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\.|May(?= 2)|College(?= Park)|Quebec(?= City)|El(?= Naggar)|Yunfeng(?= Zhang)|Fall(?= 2)|PLAXIS(?= 3D)) (?=[A-Z0-9])/g;
const LAST = /(\S+) ((?:<[a-z][^>]*>)*[^\s<>]{1,22}(?:<\/[a-z]+>)*[^\s<>]{0,3})(?=\s*(?:<\/span>\s*)*(?:<\/(?:p|li|dd|div|a|h2|h3)>|<span class="badge))/g;
const shown = (t) => t.replace(/<[^>]*>/g, "").replace(/^.*>/, "").replace(/&[a-z]+;/g, " "); // the letters a reader sees
const keepTogether = (html) =>
  html
    .replace(/>[^<]+/g, (t) =>
      t
        .replace(GLUE, "$1&nbsp;")
        .replace(/(?<!Park|City), (?=(?:MD|CT|NB|NS|ON|QC)\b)/g, ",&nbsp;")
        .replace(/ (&middot;|\u00b7) /g, "&nbsp;$1 ")
        .replace(KEEP, (w) => `<span class="${shown(w).length > (w[0] === "(" ? 15 : 13) ? "nb-wide" : "nb"}">${w}</span>`)
    )
    .replace(LAST, (all, before, last) => {
      const size = shown(before).length + 1 + shown(last).length;
      if (shown(last).length <= 5 || size <= 13) return `${before}&nbsp;${last}`;
      const [, word, tags] = last.match(/^([^<>]+)((?:<\/[a-z]+>)*)$/) || [];
      return word && size <= 23 && !/[<>]/.test(before)
        ? `<span class="nb-wide">${before} ${word}</span>${tags}`   // no word alone on the last line of a wide screen
        : all;
    });

function page({ title, description, canonical, body, base, jsonLd, ogType, bar, home }) {
  return `<!doctype html>
<html lang="en" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${attr(title)}</title>
    <meta name="description" content="${attr(description)}" />
    <meta name="author" content="${attr(D.profile.name)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${canonical}" />
${
  GOOGLE_SITE_VERIFICATION
    ? `    <meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />\n`
    : ""
}${
      BING_SITE_VERIFICATION
        ? `    <meta name="msvalidate.01" content="${BING_SITE_VERIFICATION}" />\n`
        : ""
    }

    <meta property="og:type" content="${ogType || "website"}" />
    <meta property="og:site_name" content="${attr(D.profile.name)}" />
    <meta property="og:title" content="${attr(title)}" />
    <meta property="og:description" content="${attr(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${SITE_URL}/${D.profile.shareImage || D.profile.image}" />${
      D.profile.shareImage
        ? `
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${attr(D.profile.name)}" />`
        : ""
    }
    <meta name="twitter:card" content="${D.profile.shareImage ? "summary_large_image" : "summary"}" />
    <meta name="twitter:title" content="${attr(title)}" />
    <meta name="twitter:description" content="${attr(description)}" />
    <meta name="twitter:image" content="${SITE_URL}/${D.profile.shareImage || D.profile.image}" />

    <!-- The icon: a cube whose edges draw an M, on the navy of the top bar. The SVG
         has a lighter tile for dark browser tabs, the .ico (16, 32, 48 px) is for
         browsers and crawlers that ask for it by name, the 96 px PNG is for search
         results (Google does not read SVG icons), the last one is for phone home
         screens. Root-absolute paths: this site is served at the domain root. -->
    <link rel="icon" href="/favicon.svg?v=${ICON_V}" type="image/svg+xml" />
    <link rel="icon" href="/favicon-96.png?v=${ICON_V}" type="image/png" sizes="96x96" />
    <link rel="icon" href="/favicon.ico?v=${ICON_V}" sizes="32x32" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=${ICON_V}" />
    <script>
      // Before the first paint, so nothing flashes: the visitor's own choice (the
      // button) if there is one, otherwise the light or dark setting of the device.
      (function () {
        try {
          var t = null;
          try { t = localStorage.getItem("theme"); } catch (e) {}
          if (t !== "light" && t !== "dark")
            t = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
          document.documentElement.setAttribute("data-theme", t);
        } catch (e) {}
      })();
    </script>
    <link rel="preload" href="${base}assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="${base}assets/style.css?v=${CSS_V}" />

    <script type="application/ld+json">
${jsonLd}
    </script>
  </head>

  <body id="top"${home ? ` class="home"` : ""}>
    ${bar}
    <main>
${keepTogether(body)}
    </main>
    <script src="${base}assets/site.js?v=${JS_V}"></script>
  </body>
</html>
`;
}

/* ---- Write the homepage ----------------------------------- */
const homeDescription = collapse(D.profile.description).slice(0, 300);

fs.writeFileSync(
  path.join(__dirname, "index.html"),
  page({
    title: `${D.profile.name} | ${D.profile.title}${D.profile.affiliation ? ", " + D.profile.affiliation : ""}`,
    description: homeDescription,
    canonical: SITE_URL + "/",
    base: "",
    bar: topbar(""),
    home: true,
    jsonLd: personJsonLd(),
    body: (() => {
      const sections = homeSections("");
      return [
        column([masthead(""), ...sections.filter((x) => !isBand(x)).map(sectionHtml)].join("\n")),
        ...sections.filter(isBand).map(bandHtml),
      ].join("\n");
    })(),
  })
);

/* ---- /cv/ is now a redirect, not a page -------------------
   The CV used to live at /cv/. It is on the homepage now, but that URL was
   submitted to Google and may be in someone bookmarks, so it must not simply
   404. This stub sends both people and crawlers to the homepage and declares
   the homepage as the canonical address, which is how the two get merged in
   the index rather than competing. It is deliberately kept out of sitemap.xml.
   No "noindex" here: that tells Google to drop the page, not to pass it on to
   the homepage, which is what the redirect and the canonical are for.          */
const cvDir = path.join(__dirname, "cv");
fs.mkdirSync(cvDir, { recursive: true });

fs.writeFileSync(
  path.join(cvDir, "index.html"),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>CV - ${attr(D.profile.name)}</title>
    <link rel="canonical" href="${SITE_URL}/" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${attr(D.profile.name)} | ${attr(D.profile.title)}, ${attr(D.profile.affiliation)}" />
    <meta property="og:description" content="${attr(collapse(D.profile.description))}" />
    <meta property="og:url" content="${SITE_URL}/" />
    <meta property="og:image" content="${SITE_URL}/${D.profile.shareImage || D.profile.image}" />
    <meta name="twitter:card" content="${D.profile.shareImage ? "summary_large_image" : "summary"}" />
    <meta http-equiv="refresh" content="0; url=${SITE_URL}/" />
  </head>
  <body>
    <p>The CV now lives on the <a href="${SITE_URL}/">home page</a>.</p>
  </body>
</html>
`
);


/* ---- Write one page per publication ----------------------- */
const pubDir = path.join(__dirname, "pub");
fs.rmSync(pubDir, { recursive: true, force: true });

const paged = D.publications.filter(hasPage);

paged.forEach((p) => {
  const dir = path.join(pubDir, p.slug);
  fs.mkdirSync(dir, { recursive: true });

  const base = "../../";
  const linkHtml = (p.links || [])
    .map(
      (l) =>
        `<p><a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} &rarr;</a></p>`
    )
    .join("");

  const body = `
    <article class="paper">
      <p class="paper-back"><a href="${base}">&larr; ${D.profile.name}</a></p>
      <h1>${p.title}${badge(p.status)}</h1>
      <div class="pub-authors">${p.authors}</div>
      <div class="pub-venue" style="margin-bottom:.75rem">${p.venues.join(" &middot; ")}${
    p.note ? ` <span class="muted">(${p.note})</span>` : ""
  }</div>
      ${linkHtml}
      <h2>Abstract</h2>
      <div class="abstract">${paragraphs(p.abstract)}</div>
      ${
        p.abstractSource
          ? `<p class="abstract-source muted">Abstract as published in <a href="${p.abstractSource.url}" target="_blank" rel="noopener noreferrer">${p.abstractSource.label}</a>.</p>`
          : ""
      }
      ${footer()}
    </article>`;

  fs.writeFileSync(
    path.join(dir, "index.html"),
    page({
      title: `${collapse(p.title)} | ${D.profile.name}`,
      description: collapse(p.abstract).slice(0, 300),
      canonical: `${SITE_URL}/pub/${p.slug}/`,
      base,
      bar: topbar(base),
      jsonLd: articleJsonLd(p),
      ogType: "article",
      body: column(body),
    })
  );
});

/* ---- sitemap.xml + robots.txt ------------------------------ */
const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE_URL}/`].concat(paged.map((p) => `${SITE_URL}/pub/${p.slug}/`));

fs.writeFileSync(
  path.join(__dirname, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u, i) =>
      `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${
        i === 0 ? "1.0" : "0.8"
      }</priority>\n  </url>`
  )
  .join("\n")}
</urlset>
`
);

fs.writeFileSync(
  path.join(__dirname, "robots.txt"),
  `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
);

console.log(`Built for ${SITE_URL}`);
console.log(`  index.html`);
console.log(`  cv/index.html          (redirect to /)`);
console.log(`  pub/<slug>/index.html   x${paged.length} of ${D.publications.length} (only papers with a real abstract)`);
console.log(`  sitemap.xml             ${urls.length} URLs`);
console.log(`  robots.txt`);
