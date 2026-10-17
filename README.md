# Villuri Jahnavi · Portfolio

Personal portfolio built on the open-source [Athena Personal Academic Page](https://github.com/AaronZ345/Athena-personal-academic-page) template (React 19 + Vite 7, MIT licence, see `LICENSE`). All content lives in `src/content/`; the components only render it.

## Run

```bash
npm ci            # first time only
npm run dev       # http://127.0.0.1:5173
npm run check     # validates the content files
npm run build     # runs the check, then builds to dist/
npm run preview   # serves the production build
```

## Where things are

| What | File |
| --- | --- |
| Name, photo, about text, contact links | `src/content/profile.js` |
| Section order, page title, social preview | `src/content/site.js` |
| Projects | `src/content/projects.js` |
| Achievements | `src/content/achievements.js` |
| Certifications | `src/content/certifications.js` |
| Skills | `src/content/skills.js` |
| Education | `src/content/education.js` |
| Photo | `public/images/avatar.jpg` |
| Resume (served at `/resume.pdf`) | `public/resume.pdf` |

Unused template sections (news, publications, teaching, talks, experience, service) are empty and not listed in `sections`.

## Add an achievement

1. Open `src/content/achievements.js`.
2. Copy the commented template at the top of the file into the list and fill it in. Only `title` is required; the optional fields are `organization`, `date` (`"2026-03"`), `category`, `description`, `url` (certificate or proof link), `image` + `imageAlt`, and `featured`.
3. Save. The entry appears on the page automatically (featured first, then newest). A new `category` gets its own filter button. No component or layout changes are needed.

To show a picture, put the file in `public/images/achievements/` and set `image: "images/achievements/your-file.jpg"` with an `imageAlt`.

Certifications work the same way in `src/content/certifications.js` (pictures in `public/images/certificates/`). Projects work the same way in `src/content/projects.js`; leave out a link to hide it.

`npm run check` catches missing titles, bad URLs or dates, and missing image files, and it runs before every build.

## Add project screenshots

Put the image in `public/images/projects/` and add it to the project in `src/content/projects.js`:

```js
images: [
  { src: "images/projects/my-shot.jpg", alt: "What the screenshot shows", caption: "Short label" }
]
```

The first image is the cover and the rest become clickable thumbnails. `alt` is required (`npm run check` enforces it). Keep each file under about 150 KB so the page stays fast.

## Update the resume

Edit `resume/resume.html`, then run `powershell -File resume/build.ps1` (needs Microsoft Edge). It rebuilds `resume/Jahnavi_resume.pdf` and copies it to `public/resume.pdf`.

## Deploy

`.github/workflows/pages.yml` publishes to GitHub Pages when you push to `main`. Before deploying, set the real `url` and `image` in `src/content/site.js`. The git remote of the original template is named `upstream`; point `origin` at your own repository first.

Credit: layout and components by [AaronZ345/Athena-personal-academic-page](https://github.com/AaronZ345/Athena-personal-academic-page) (MIT).
