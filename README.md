# Rusty Crabs — FTC Team 25950 website

A minimalist, static, responsive website for GitHub Pages or Cloudflare Pages. It uses plain HTML, CSS and JavaScript; no npm, database or server-side PHP is needed. All local links are relative, so it works as a GitHub project site under a repository subdirectory as well as at a root domain.

## Publish on GitHub Pages

1. Extract this ZIP. Upload **the contents of the ZIP** (including `index.html`, `styles.css`, `content.js`, `script.js`, `assets/`, and all other HTML pages) to the root of your website repository.
2. Commit the files. In GitHub, open repository **Settings → Pages**.
3. Choose **Deploy from a branch**, select your main branch and the root folder (`/ (root)`), and save.
4. GitHub Pages will display the published URL after deployment. You can also deploy the files as-is with Cloudflare Pages without any build command.

For a local preview, open `index.html` directly in a browser, or run `python -m http.server 8000` from the extracted folder and open `http://localhost:8000`.

## Update the BIOBUZZ journal every two weeks

1. Open `content.js`.
2. Inside `updates: [ ... ]`, uncomment the example object and replace its title, date, category, summary and next steps. Add a new object for each entry, separated by commas. Dates use YYYY-MM-DD.
3. To add a photo, upload it into `photos/` and set `image: "photos/filename.jpg"`. Add descriptive `alt` text. Remove unused optional fields or leave them empty.
4. Commit the changed file and pictures. Entries automatically appear newest first on the Updates page and the two most recent appear on the homepage and BIOBUZZ season page. The category filter appears once there are multiple categories.
5. Repeat approximately every two weeks; no HTML editing is necessary.

Example format (replace all details with actual verified information):

```js
{
  date: "2026-12-19",
  title: "Actual title of this period's work",
  category: "Mechanical",
  summary: "Describe the work done, test results, and lessons learned.",
  next: "Describe the next planned task.",
  image: "photos/actual-image-filename.jpg",
  alt: "A description of the robot photo"
},
```

## Outreach and season archives

- Add outreach activity objects inside `outreach: [ ... ]`, using the same format. Include the actual date, location, activity, participants, and impact when verified.
- In `seasons`, edit each season's `summary` and `achievements` array. Season keys are `deep` (INTO THE DEEP), `decode` (DECODE), and `bio` (BIOBUZZ). For each photo, add an object such as `{ image: "photos/actual-image.jpg", alt: "Description", caption: "Photo caption" }` to that season's `photos` array.
- Add member profiles in `teamMembers` and verified sponsor names/links in `sponsors`. Use only material approved for public sharing, especially for student photographs and personal information.
- Update the FTC video index destination in `videoIndexUrl` if it changes. The current URL is https://untdrone.github.io/FTC-Game-Index. Changing this value updates the video-index links throughout the site.

## What's included

- Homepage and three dedicated season archives
- BIOBUZZ biweekly engineering journal
- Outreach activities with dated reports
- FTC Game Index, YouTube, Instagram, GitHub, and FTC Scout links
- Team roles and editable member profiles, sponsor section, contact
- Original team logo from the supplied ZIP
- Mobile navigation, accessible headings, keyboard focus, local assets
- `robot.html` kept as a legacy page for existing robot links

The original ZIP contained placeholder text rather than verified team bios, robot specifications, competition results or outreach history. This version intentionally does not invent those details. The contact action uses a mailto link because GitHub Pages cannot execute the original PHP mail handler.

## V2: minimalist, student-led portfolio framework

The revised site uses a light background, original logo, muted blue-gray and pale rust-colored accents. Real team photography is the preferred visual. The original logo remains the homepage image until the team has selected a real photo.

### Suggested content to add gradually

In `content.js`:

- `homePhoto`: a group photo or an action photo from your team.
- `teamPhoto`: a team group photo.
- Each `seasons` object:
  - `thumbnail`: a season's robot/team picture for the season cards.
  - `robotPhoto`: the season robot's main photo.
  - `robot`: overview of drivetrain, intake, scoring mechanism, dimensions, etc.
  - `software`: autonomous strategy, control systems, programming.
  - `iterations`: design changes, measured tests, lessons learned.
  - `portfolioUrl`: relative path to an approved public PDF, e.g. a file inside `docs/`.
  - `summary`, `achievements`, `photos`: season overview, verified results, gallery.
- `updates`: biweekly build-log entries with date, category, measured observations, next steps, photos.
- `outreach`: each event's date, location, participants, duration, activity and evidence of impact.
- `outreachImpact`: optional verified summary statistics (e.g. number of events or students reached). Leave empty until verified; the public impact area is hidden.
- `resources`: student-authored technical notes, videos, CAD, tutorials and engineering portfolio links. Upload approved public documents to `docs/`.
- `teamMembers` and `sponsors`: approved team profiles and sponsor information.

Example image setting:
```js
homePhoto: { image: "photos/team-2026.jpg", alt: "Rusty Crabs team at a competition" },
```

The homepage automatically shows up to two latest build log entries and two latest outreach activities. If a photo, metric, or engineering note is not yet available, nothing is fabricated. The GitHub Pages publishing steps above remain the same.

## December 2026 redesign

The site now has a student-club visual identity with unique season layouts, a separate sponsorship page, a photo-led homepage and simpler resource, roster and build-log views. The BIOBUZZ robot picture comes from the team engineering portfolio. The two INTO THE DEEP photos remain in the archive. Update the optional overrides in `content.js` as before; the default homepage image is the BIOBUZZ robot.
