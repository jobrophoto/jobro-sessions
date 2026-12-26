# JOBRO SESSIONS

A photography portfolio and booking site, built in React with my own photography. Start on the homepage, browse **The Archive**, save favorites, then book a session through a 4-step flow.

**[Live site](https://jobro-sessions.vercel.app/)**

## Screenshots

**Homepage:** a split hero on desktop, a full-bleed hero on mobile.

<p>
  <img src="docs/screenshots/home-desktop.jpg" alt="JOBRO SESSIONS homepage on desktop: large title and a Book a session button on the left, a portrait of a guitarist on the right" width="640">
  <img src="docs/screenshots/home-mobile.jpg" alt="JOBRO SESSIONS homepage on a phone: full-bleed portrait of a guitarist with the title and a Book a session button over the bottom of the photo" width="200">
</p>
 
**The Archive:** a filterable photo grid, with a star on each photo to save it.
 
![The Archive on desktop: a four-column grid of portrait photos with All, Portraits and Product filters](docs/screenshots/archive.jpg)
 
**Lightbox:** full-size viewing with a counter, previous/next buttons and keyboard controls.
 
![The lightbox showing a guitarist on rocks, with a photo counter, title, date and arrow buttons](docs/screenshots/lightbox.jpg)
 
**Booking review:** the final step shows the session, contact details and message, plus thumbnails of the photos saved in the Archive.
 
![The booking review step with contact details, a message and six reference shot thumbnails](docs/screenshots/booking-review.jpg)
 
## Why I built this
 
I'm a graphic designer, web designer and photographer moving into front-end development. I wanted a project that showed the whole process, not just the code: moodboard, wireframes, style guide, Figma components, hi-fi design, then a working build. This is the second project in that pipeline, and my first in React.
 
## Features
 
- **Homepage:** a full-bleed hero (a split layout on desktop), a swipeable featured-work carousel with scroll snapping, an About section and a footer.
- **The Archive:** a photo grid with category filters (All, Portraits, Product).
- **Lightbox:** full-size viewing with previous/next buttons, keyboard controls (Esc, left and right arrows) and a photo counter.
- **Favorites:** save photos with a star. Saved photos persist between visits using `localStorage`.
- **4-step booking flow:** session type, date and time, contact details, then a review screen before confirming.
- **Form validation:** required fields and email format checks, with inline error messages.
- **Reference shots:** the photos you saved in the Archive show up as thumbnails on the review step, so you can tell me which looks you like.
- **Responsive and accessible:** designed mobile-first with a separate desktop layout, 44px tap targets, labeled icon buttons, visible focus states and keyboard-friendly controls.
 
> **Note:** the booking form is a front-end demo. It validates and shows a confirmation, but it doesn't send or store anything yet.
 
## Built with
 
- React (function components, hooks)
- Vite
- Plain CSS with custom properties and media queries (no UI library)
- Deployed on Vercel
- Designed in Figma (components, variants, Auto Layout)
 
Typefaces: Martian Mono (display) and Inter (body).
 
## What I learned
 
- **Project structure:** organizing a React app so every piece has a home: one component per file in `components/`, photo data kept separate in `data/`, bundled assets in `src/assets/` and plain image files in `public/`. Small, single-purpose components made the project easier to change and to debug.
- **State and props:** lifting state up so the homepage, Archive, lightbox and booking flow share the same list of favorites and switch views from one place.
- **Hooks:** `useState` (including lazy initial values) and `useEffect` with cleanup, for keyboard shortcuts, scrolling to the top on view changes and saving to `localStorage`.
- **Controlled forms:** inputs driven by state, with validation that only appears after a first attempt to continue.
- **Components and data:** rendering lists with `.map()` and keys, picking featured photos from the data with `.find()`, and reusing components such as the review section.
- **Responsive CSS:** a mobile-first layout with a desktop media query, full-bleed sections inside a centered column, and a scroll-snap carousel with no library.
- **Debugging:** reading Console errors and using DevTools (Elements, Network, Application tabs) to find bugs. Many layout problems turned out to be CSS order and specificity, not wrong values.
 
## Design process
 
I designed the site before writing code: moodboard, wireframes, a style guide and a component library in Figma (button states, input fields, headers), then high-fidelity screens. I explored two homepage heroes, a full-bleed layout and a split layout, and chose the full-bleed one for mobile and the split one for desktop. The full write-up is coming soon as a case study.
 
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
  components/    Hero, FeaturedWork, About, Footer, FilterBar, PhotoGrid,
                 Lightbox, BookingFlow, ReviewSection
  data/          photos.js (titles, categories, image paths)
  assets/        logo
public/
  photos/        gallery and hero images
docs/
  screenshots/   images used in this README
```
 
## Roadmap
 
- [ ] Send booking requests by email through a form service
- [ ] Sticky summary bar on the mobile booking flow
- [ ] Confirmation prompt before leaving a half-finished booking
- [ ] An About page behind the "About me" button
- [ ] Smoother motion (view transitions, lightbox fade)
 
## Credits
 
All photography by Joseph Boucher. Product photography was shot as a staff photographer at RR Auctions, and I have permission to include it in my portfolio.
 
## Contact
 
[Portfolio site](https://www.jobrophotodesign.com/) · [Email](mailto:jobrophotodesign@gmail.com) · [LinkedIn](https://www.linkedin.com/in/joseph-boucher-033114195/)
