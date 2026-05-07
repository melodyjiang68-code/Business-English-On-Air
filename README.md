## EBOA Homepage Prototype

This is a **zero-dependency** homepage prototype (HTML + CSS + vanilla JS ES Modules) for:

- &#33521;&#35486;&#21830;&#23416;&#38498; (English Business On Air)
- A **platform homepage** that showcases multiple courses (NOT a single-course landing page)

### Run locally

Because this project uses ES Modules (`type="module"`), please run with a local static server (do not open the HTML file directly).

From the `eboah-homepage-prototype/` folder:

```bash
python3 -m http.server 5173
```

Then open `http://localhost:5173/`.

### File structure

```
eboah-homepage-prototype/
  index.html
  styles.css
  data.js
  main.js
  components/
    Navbar.js
    HeroCarousel.js
    CourseSection.js
    CourseCard.js
    ScenarioBrowser.js
    FreeResources.js
    Footer.js
    SectionReveal.js
    utils/dom.js
  images/
    logo-placeholder.svg
    banner-*-desktop.svg
    banner-*-mobile.svg
    course-*.svg
```

### Replace Logo / Banner / Course images

- **Logo**
  - Current: `./images/logo-placeholder.svg`
  - Replace: put your logo (e.g. `logo.png`) into `images/`, then update in `main.js`:
    - `Navbar({ logoSrc: "./images/logo.png" ... })`
    - `Footer({ logoSrc: "./images/logo.png" ... })`

- **Banner (desktop + mobile)**
  - Controlled by `banners` in `data.js`:
    - `desktopImage`, `mobileImage`, `url`
  - Replace: put new banner images into `images/`, then update the file paths in `data.js`.

- **Course thumbnails**
  - Controlled by `courses[i].image` in `data.js`
  - Replace: put course images into `images/`, then update `image` per course.

### Add / edit courses (bundle fields reserved)

All courses are defined in `data.js` (`courses` array). Each course reserves bundle-related fields:

```js
{
  id: "finance-english",
  title: "...",
  scenarioId: "analysis",
  scenario: "...",
  status: "...",
  section: "featured", // featured | classic | specialty
  description: "...",
  highlights: ["...", "...", "..."],
  image: "./images/course-finance.jpg",
  url: "/courses/finance-english",

  // bundle reserved fields
  bundleAvailable: true,
  bundleTags: ["..."],
  relatedCourseIds: ["think-about-market", "think-about-money"]
}
```

