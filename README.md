# mostafa-aby.github.io

My personal academic website. Plain HTML, nothing to install.

**Live:** https://mostafa-aby.github.io

---

## Setup, already done

This folder is a git repo, wired to
[github.com/mostafa-aby/mostafa-aby.github.io](https://github.com/mostafa-aby/mostafa-aby.github.io),
with Pages serving `main` at the root. You don't need to do any of that again.

Two things about the git config here, so they don't surprise you:

- **Commits use your global identity**, which is `mostafa-aby` with
  `mjafarian13@gmail.com`. That address is verified on your GitHub account, so
  commits link to you correctly. Note it is visible in the public commit history
  of this repo, which is the tradeoff for using a real address rather than
  GitHub's noreply alias. This repo sets no override of its own, check with
  `git config user.email`.
- **This is the PUBLIC repo; the Typst sources live in a private one.** The
  parent folder is its own repository, private, holding `cv-typst/`,
  `resume-typst/` and `publish.sh`. It lists `website/` in its `.gitignore`, so
  the two can never swallow each other. Only the compiled PDFs cross over, and
  only because `publish.sh` copies them in. Your `.typ` sources have never been
  published here, verified across every revision.

### Still worth doing

| Task | Where |
|---|---|
| Submit the sitemap | [Google Search Console](https://search.google.com/search-console) → add `https://mostafa-aby.github.io` → paste the verification token into `GOOGLE_SITE_VERIFICATION` in `build.js`, rebuild, push, Verify |
| Same for Bing | [Bing Webmaster Tools](https://www.bing.com/webmasters) → import from Google, or use `BING_SITE_VERIFICATION` |
| Get an ORCID | https://orcid.org/register, paste the URL into `ORCID` in `build.js` |
| Tell Bing/Yandex about new pages | `node submit-indexnow.js` |

---

## To change anything

Edit **`assets/data.js`**. That is the only file with content in it.

Then:

```powershell
node build.js
git add -A
git commit -m "what changed" ; git push
```

Live in about a minute.

---

## Things left to fill in

Search `assets/data.js` for these, they're marked in comments:

- **Zenodo DOIs** for the two WASET / *IJCEE* papers, and the **DalSpace link**
  for the M.A.Sc. thesis.
- **`code`** is empty. The section prints nothing until you add a repo.
- **`research`** describes the three published papers. New work is added here only
  once it is public.
- An **ORCID** in `build.js`, see the setup table above.

---

## Add a paper

Paste into the `publications` list in `assets/data.js`, at the top of its own
group:

```js
{
  slug: "short-name",                    // the URL: /pub/short-name/
  group: "peer-reviewed",                // peer-reviewed | conference
  title: "Full Paper Title",
  authors: "<strong>M. Jafarian Abyaneh</strong>, V. Toufigh",
  venues: ["Journal Name, 2026"],
  status: "published",                   // published | review | revision | preprint | prep
  links: [{ label: "DOI", url: "https://doi.org/..." }],
  abstract: `Paste the real published abstract here, or leave it null.`,
},
```

`abstract: null` means no detail page is generated for that paper.

**On abstracts:** none of your published papers is open access, so don't paste
the publisher's typeset abstract, ASCE and ACI hold that copyright. What you
*can* post is your own accepted-manuscript abstract, which is your text. Every
paper currently has `abstract: null`, so no detail pages exist yet.

### How papers are grouped

The site mirrors the CV's sections instead of showing one flat list. `group`
picks the section; `pubSections` names them and sets their order:

| `group` | Section on the page |
|---|---|
| `peer-reviewed` | Publications, journal articles and the thesis |
| `conference` | Conference Proceedings |

Entries render in the order you write them, so keep each group
reverse-chronological, exactly as the CV lists them. A group with nothing in it
prints no heading at all, which means you can add a `working` group to
`pubSections` before you have anything under review.

## Add a research project (the section with figures)

Entries live in `research` in `assets/data.js`:

```js
{
  id: "short-name",
  title: "Plain-language title, not the paper title",
  status: "published",                  // published | review | preprint | prep
  hook: "One line that makes a stranger care. This is the sentence that has to land.",
  points: [                             // two to four, one line each
    "A fact with a number in it.",
    "What is actually new about it.",
  ],
  image: {                              // optional, see the rule below
    src: "assets/img/my-figure.jpg", width: 1200, height: 618,
    alt: "What the picture shows, for a screen reader.",
    caption: `Caption, with attribution to the paper it came from.`,
  },
  stats: [{ value: "2", label: "Journal papers" }],  // optional
  links: [{ label: "Paper", url: "https://doi.org/..." }],
},
```

**The figure rule:** a figure goes on this page only if the paper it comes from
is already public **and you have the right to repost it**, open access, a
preprint, or a figure you regenerate yourself from your own model output. None
of your three journal papers is open access, so their typeset figures cannot go
here; make new ones instead. Nothing from a manuscript under review or in
preparation, however good it looks. Entries with no figure fall back to `stats`,
or to the paragraph alone.

Prepare a figure for the web before adding it (roughly 1200px wide, JPEG):

```
python -c "from PIL import Image; im=Image.open(r'SOURCE.png').convert('RGB'); w,h=im.size; im=im.resize((1200,round(h*1200/w))); im.save('assets/img/NAME.jpg','JPEG',quality=86,optimize=True,progressive=True)"
```

## Add a talk or poster

Talks live in their own `presentations` list, kept out of the paper list:

```js
{
  type: "conference",                    // conference | workshop
  title: "Talk Title",
  authors: "<strong>M. Jafarian Abyaneh</strong>, V. Toufigh",
  venue: "Meeting Name, City, ST",
  date: "Jun. 2026",
  note: "Poster presentation",
},
```

`talkSections` names those two sections the same way `pubSections` does. The
list is empty right now, so neither section prints.

## The site is one page

| Page | Answers | Built from |
|---|---|---|
| `/` | everything, the CV itself | `homeSections()` |
| `/cv/` | *redirect only.* Sends you to `/`, canonical to `/` | hard-coded stub in `build.js` |
| `/pub/<slug>/` | one paper, its abstract, where to read it | any publication with an `abstract` |

There used to be a separate `/cv/` page, and a "Selected Research" block that
pitched the work. Both are gone. A visitor met three ways to reach roughly the
same content, a `CV (PDF)` button, a `CV` link, and a `Full CV →` chip, and
had to guess which one they wanted. Now the page **is** the CV, in CV order, and
the PDF sits in the link row for anyone who wants to print or attach it.

`/cv/` stays as a redirect rather than a 404 because that URL was submitted to
Google Search Console and may be bookmarked. Its canonical address is
`/`, so the two get merged in the index instead of competing, and it is kept out
of `sitemap.xml`.

The `research` array in `data.js` is now unused, it fed the deleted Selected
Research block. It is left in place, written and ready, in case you want that
section back.

## Page order and the top bar

Design since 2026-12-25: a bar on top with links to the main sections, the theme
button and the CV; the name and summary beside the photo; then one section after
another, title on top, with the date on the left of every entry. Colors and the
line between sections are set at the top of `assets/style.css`.

- `homeSections()` in `build.js` is the page: one line per section, in the order
  they appear. An empty section (no data) prints no heading. To move a section,
  move its line; to rename it, change the title there.
- On phones the photo sits beside the title, so it shows before any scrolling, and
  the name stays on one line on every screen (`h1` in `assets/style.css`).
- `shareImage` in `data.js` is the picture apps show when the site link is shared.
- `MENU` in `build.js` is the top bar. Items marked `wide` are left out on phones.
  If you rename or remove a section, change its line in `MENU` too.
- `statement`, `bio` and `researchPoints` in `data.js` are the texts at the top.
  `description` is what search results show.
- Buttons are outlines with no fill, light blue on the dark page and in the blue areas, navy on the light page.
- One font, Geist, for everything: `assets/fonts/geist.woff2` (weights 400 to 600, free under the license beside it), so every device shows the same page. Titles are 600, the line under the name 500.
- The sun and moon of the theme button are drawings (`SUN`, `MOON` in `build.js`), because the characters look different on every device.
- Normal text has two sizes, set at the top of `style.css`: `--read` (17px) and `--small` (15px). Titles have their own.
- Each button has a solid icon before its word (`ICON` in `build.js`). They are left out from 640 to 719 px, where four do not fit in one row. Links of papers keep the small arrow.
- First screen order: View CV, LinkedIn, Google Scholar, Email. Publications has its own "All on Google Scholar" button beside the title.
- Contact has only two buttons, Email and LinkedIn. The printed page shows the address there.
- `interests` is not shown any more; search engines still read it.

## Add a news item

```js
{ date: "2026-10-01", text: `Passed my <strong>qualifying exam</strong>.` },
```

Sorts newest-first on its own.

## New CV or resume PDF

Edit the `.typ` file, then from the folder above this one (`Career Profile`):

```
bash publish.sh
```

Or double-click **PUBLISH.cmd**. It recompiles whatever changed, copies the PDFs
into the site, rebuilds, and pushes every repo that changed. Safe to run any
time, if nothing changed, it does nothing.

Give it a commit message and every repo it pushes uses that message instead of
the dated default:

```
bash publish.sh "Add the Maryland advisor"
```

| Flag | Effect |
|---|---|
| `"message"` or `-m "message"` | commit message for this run (default: `Update site (date)`) |
| `--dry` | show what it would do, change nothing |
| `--check` | also test every link (slower, needs network) |

**The resume is not published.** The site offers one document, the CV, as a
PDF, because a recruiter clicking "CV" wants the file, and two links they read
as synonyms only makes them choose. The two resume tracks
(`resume-typst_Simulation_FEA.typ` for FEA/simulation roles,
`resume-typst_ML_Data.typ` for ML/data roles) stay in the private repo and get
attached to applications directly, which is also the only way the right track
reaches the right employer.

To publish one anyway: uncomment the `resume.pdf` line in `publish.sh`, point
`SITE_RESUME` at the track you want, and add back to `links` in `data.js`:

```js
{ name: "Resume", url: "assets/resume.pdf" },
```

---

## Other commands

| Command | What it does |
|---|---|
| `python -m http.server 8765` | Preview at localhost:8765 before pushing |
| `node check-links.js` | Test every link on the site |
| `node submit-indexnow.js` | Tell Bing and Yandex about new pages |

---

## Notes

- Everything in this folder is public, code comments included.
- Repo is public because GitHub Pages only serves public repos on the free plan.
- `index.html`, everything in `pub/`, `sitemap.xml` and `robots.txt` are
  generated. Don't hand-edit them; `node build.js` overwrites them.
- `2f99fa9eca8a5a4dffe443ee83aa688c.txt` is the IndexNow ownership key. It has
  to stay at the site root, exactly as it is.
- The page opens in the light or dark setting of the visitor's device. The button in
  the top bar switches it, and that choice is remembered.
