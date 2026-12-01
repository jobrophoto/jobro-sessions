# JOBRO SESSIONS

A photography gallery and booking site, built in React with my own photography. Browse **The Archive**, save favorites, then book a session through a 4-step flow.

**[Live site](https://jobro-sessions.vercel.app/)**

## Why I built this

I'm a graphic designer, web designer and photographer moving into front-end development. I wanted a project that showed the whole process, not just the code: moodboard, wireframes, style guide, Figma components, hi-fi design, then a working build. This is the second project in that pipeline, and my first in React.

## Features

- **The Archive:** a photo grid with category filters (All, Portraits, Product).
- **Lightbox:** full-size viewing with previous/next buttons, keyboard controls (Esc, left and right arrows) and a photo counter.
- **Favorites:** save photos with a star. Saved photos persist between visits using `localStorage`.
- **4-step booking flow:** session type, date and time, contact details, then a review screen before confirming.
- **Form validation:** required fields and email format checks, with inline error messages.
- **Reference shots:** the photos you saved in the Archive show up on the review step, so you can tell me which looks you like.
- **Responsive and accessible:** designed for phone widths, 44px tap targets, labeled icon buttons and keyboard-friendly controls.

> **Note:** the booking form is a front-end demo. It validates and shows a confirmation, but it doesn't send or store anything yet.

## Built with

- React (function components, hooks)
- Vite
- Plain CSS with custom properties (no UI library)
- Deployed on Vercel
- Designed in Figma (components, variants, Auto Layout)

Typefaces: Martian Mono (display) and Inter (body).

## What I learned

- **State and props:** lifting state up so the Archive, lightbox and booking flow share the same list of favorites.
- **Hooks:** `useState` (including lazy initial values) and `useEffect` with cleanup, for keyboard shortcuts and saving to `localStorage`.
- **Controlled forms:** inputs driven by state, with validation that only appears after a first attempt to continue.
- **Components and data:** rendering lists with `.map()` and keys, and reusing components such as the review section.
- **Debugging:** reading Console errors and using DevTools (Elements, Network, Application tabs) to find bugs.
- [ADD: one or two things that surprised you or that you'd do differently]

## Design process

I designed the site before writing code. Wireframes, a style guide and components in Figma (including button states and the input field) came first, then mobile and desktop hi-fi screens. The full write-up is in the [case study]([ADD LINK]).

## Run it locally

```bash
git clone https://github.com/jobrophoto/jobro-sessions.git
cd jobro-sessions
npm install
npm run dev
```

Then open the local address shown in your terminal.

## Project structure

```
src/
  components/    FilterBar, PhotoGrid, Lightbox, BookingFlow, ReviewSection
  data/          photos.js (titles, categories, image paths)
  assets/        logo
public/
  photos/        gallery images
```

## Roadmap

- [ ] Send booking requests by email through a form service
- [ ] Sticky summary bar on the mobile booking flow
- [ ] Confirmation prompt before leaving a half-finished booking
- [ ] Subtle motion (hero reveal, scroll and press effects)

## Credits

All photography by [Your Name]. Product photography was shot as a staff photographer at [ADD COMPANY, if they're okay with the name], and I have permission to include it in my portfolio.

## Contact

[Portfolio site] · [Email] · [LinkedIn]
