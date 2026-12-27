# JOBRO SESSIONS: Case Study

By Joseph Boucher · December 2026 · [Live site](https://jobro-sessions.vercel.app/) · [Code](https://github.com/jobrophoto/jobro-sessions)

## Overview

JOBRO SESSIONS is a photography portfolio and booking site I designed and built in React. Visitors browse my work in a filterable gallery called The Archive, save the shots that match what they want, and send a session request that includes those saved photos as references.

| | |
| --- | --- |
| Role | Designer and front-end developer (photography by me) |
| Stack | React, Vite, CSS, deployed on Vercel |
| Design process | Moodboard, wireframes, design tokens, high-fidelity mockups, code |
| Photography | Portraits, products and cover art. Product shots were taken as a staff photographer at RR Auctions, used with permission |
| Timeline | About 2 months, built in evening sessions around a full-time job |

## The problem and goals

A photographer's portfolio has two jobs: show the work, and make it easy to hire the person. Most portfolio sites do the first and leave the second to a contact link, so a client has to describe the photos they like from memory.

I set three goals:

1. **Show the work well.** A fast, filterable gallery with a lightbox that keeps the photos large and the interface out of the way.
2. **Make booking part of browsing.** Let a visitor save photos as they browse and carry them into the request as visual references.
3. **Prove my front-end skills.** Build it in React with accessible, responsive code, as a second case study after my earlier SPAN project.

## Process

I worked in the same five steps as my earlier SPAN project, so each stage fed the next.

1. **Moodboard.** I collected nine reference sites (portfolios, agencies and booking pages) and wrote down what I liked about each, so every design choice could trace back to a reference.
2. **Wireframes.** Three pages (Home, The Archive and Booking), with the lightbox and hover behaviour described in annotations.
3. **Design tokens.** Instead of a separate style guide, I set the system once as CSS variables: a near-black background (`#131313`), white text, muted grey for secondary text, Martian Mono for display type and Inter for body copy.
4. **High-fidelity mockups.** I designed the homepage hero in Figma and compared two directions before choosing one (see Key design decisions).
5. **Code.** I built the site in React and checked each screen against the mockups on a phone and on desktop.

### Moodboard

The references pulled in two directions: a bold, brutalist and terminal-style look for the portfolio, and clean, guided interfaces for booking.

| Reference | What I took from it |
| --- | --- |
| [Cal.com](https://cal.com/) | A well-organized scheduling layout, and glossy, glass-like buttons |
| [SHIFT5](https://shift5.io/) | Big brutalist type, terminal-style body text and smooth scroll reveals |
| [Research Design Agency](https://researchdesignagency.com/) | The color scheme, text scramble on hover, and images revealed on scroll |
| [Vita Travel](https://vita-travel.webflow.io/) | A full-size hero photo with a translucent nav, and thin-bordered sections |
| [Gustaf Furusten](https://gustaffurusten.se/) | Smooth reveals, generous space, and a centered top nav that works on mobile |
| [Lundani Studio](https://lundanistudio.framer.website/) | A smooth wipe between categories, and a soft, slow scrolling feel |
| [Outfit](https://outfit.hellohello.is/) | The name reveal, images sliding in, and big, loud type |
| [Halden](https://practice-health.framer.website/book) | A calendar booking flow: pick a date, then a time |
| [Neatira](https://neatira.webflow.io/booking) | Selection buttons and a message box on the booking page |

The booking flow combines the last two: Halden's date-then-time steps and Neatira's selection buttons and message box. Where Halden asks which office to visit, mine asks what type of photography the client wants.

### Wireframes

Each wireframe is annotated with the behaviour I wanted: a sliding nav highlight, a reveal animation on titles, a fade between filters, a hover tilt on photos, and a live summary beside the booking steps. I borrowed the sticky pill nav idea from the Gustaf Furusten site.

![Home wireframe: full-bleed hero, featured work carousel, about, footer](case-study/wireframe-home.jpg)

![Archive wireframe: filter bar, photo grid with save stars, call to action](case-study/wireframe-archive.jpg)

![Booking wireframe: four steps with a live session summary and reference shots](case-study/wireframe-booking.jpg)

### Design tokens

The colors, type and core components, pulled from the site's CSS.

![Style guide: color swatches, Martian Mono and Inter, buttons, filter chips, pill nav and form fields](case-study/style-guide.jpg)

### High-fidelity mockup

The desktop homepage in Figma: a hero with the portrait fading into the dark background, the SEE MY WORK carousel, the About section and the footer. The About text is still a placeholder at this stage.

![High-fidelity desktop homepage mockup in Figma](case-study/hifi-desktop.jpg)

### The finished site

The built site follows the wireframes closely. The homepage on desktop and phone:

![Homepage on desktop](screenshots/home-desktop.jpg)

<img src="screenshots/home-mobile.jpg" alt="Homepage on mobile" width="260">

The Archive, with its filter bar and photo grid:

![The Archive gallery](screenshots/archive.jpg)

The lightbox, with save, previous and next controls:

![Lightbox with a photo open](screenshots/lightbox.jpg)

The booking review step, showing the photos saved as references:

![Booking review step with reference shots](screenshots/booking-review.jpg)

## Key design decisions

| Decision | What I chose | Why |
| --- | --- | --- |
| Desktop hero | Split layout with the photo fading into the background | Keeps the title readable while the portrait stays the focus |
| Mobile hero | Full-bleed photo with the title over it | On a narrow screen a split layout makes both halves too small |
| Calls to action | One button, BOOK A SESSION | Two competing buttons slowed the choice; the gallery is one tap away in the nav |
| Header | One shared pill nav, overlaid on the hero and solid on other pages | Home, Archive and Booking feel like one site |
| Nav feedback | A white pill slides between WORK and BOOK | Shows where you are and which way you moved |
| Saved photos | Save a photo while browsing, then see it in the booking review | Turns browsing into a brief for the client and for me |
| Booking | Four short steps with a review screen | Smaller screens of questions feel quicker than one long form |
| Photo order | Featured carousel of five picks on the homepage | A strong first look without loading the whole Archive |

## Building it in React

The site is a single-page React app with three views (home, archive, book) switched by one piece of state, so the header, favorites and booking data live in one place.

- **Components.** Hero, FeaturedWork, About, Footer, FilterBar, PhotoGrid, Lightbox and BookingFlow, each with one job.
- **Data.** Every photo is an object in a `photos.js` file. The gallery, the carousel and the booking review all read from it, so adding a photo means adding one entry.
- **State and storage.** `useState` tracks the current view, filter and favorites. `useEffect` saves favorites to `localStorage` so they survive a refresh.
- **Booking flow.** Four steps with per-field validation, including a regex email check, and a review step that shows each saved photo as a thumbnail.
- **Responsive CSS.** Mobile-first, with one `min-width: 1024px` block for the desktop layout.
- **Accessibility.** Labelled icon buttons, visible focus rings, 44px tap targets, empty `alt` on decorative images, and reduced-motion support for the nav animation.
- **Motion.** A reusable `Reveal` component that fades titles in as they scroll into view (an `IntersectionObserver` inside `useEffect`), a fade when the filter changes (the grid remounts through a `key`), and a staggered hero entrance in CSS. All of it is skipped for people who prefer reduced motion.
- **Deploy.** Pushed to GitHub, built and hosted automatically on Vercel.

## Challenges and what I learned

| Challenge | What went wrong | What I learned |
| --- | --- | --- |
| White screen after adding a component | The file had no `export default`, so the app could not import it | Read the console error first; it names the exact problem |
| Photos missing in the booking review | I wrote `src="{photo.src}"` with quotes, so React treated the braces as plain text | In JSX, braces replace quotes for dynamic values |
| Hero layout collapsed | I replaced a CSS rule instead of merging it and lost lines | Edit a rule in place and compare before and after |
| Header spacing ignored | A later rule with equal specificity overrode the overlay style | Selector specificity and source order decide which rule wins |
| Email field accepted `.@` | The first check only looked for an `@` | Validate the pattern, not just one character |
| Lightbox arrows looked cut off | Photo and caption pushed the buttons to the window edge | Lay the lightbox out as a flex column so the image takes the remaining space |

Overall, this project taught me how a React app is organised: small components, props passed down, one source of data, and state that drives what the user sees.

## Results and what's next

The site is live and works on phone and desktop: a homepage with a featured carousel, a filterable Archive with a lightbox and saved photos, and a four-step booking flow that carries those photos into the request.

**Next steps**

- Send booking requests by email through a form service
- Add a sticky summary bar to the mobile booking flow
- Confirm before leaving a half-finished booking
- Lightbox fade and smoother view transitions
- Run Lighthouse and aim for 90+ in accessibility and performance

**Links**

- Portfolio: [jobrophotodesign.com](https://www.jobrophotodesign.com/)
- GitHub: [github.com/jobrophoto/jobro-sessions](https://github.com/jobrophoto/jobro-sessions)
- Live site: [jobro-sessions.vercel.app](https://jobro-sessions.vercel.app/)
- LinkedIn: [Joseph Boucher](https://www.linkedin.com/in/joseph-boucher-033114195/)
