# Pedro Vasconcelos: code portfolio

A hand-written HTML, CSS and JavaScript version of my personal portfolio. No frameworks and no build step.

I'm a Portuguese student from Lisbon, studying Communication and Digital Media (BCDM) at IE University in Madrid. This site tells my story: my family, my move, my degree, my friends and what comes next.

## What's inside

| File | What it is |
|------|------------|
| `index.html` | Home: intro, profile card, four parts of my life in Madrid, quote band |
| `portfolio.html` | An interactive train from Madrid to Lisbon with six stops, from dusk to sunrise, plus the full story as plain text |
| `blog.html` | Four short posts: my degree, moving to Madrid, Egypt with friends, football and weekend trips |
| `contact.html` | Contact form (messages are emailed to me through FormSubmit) |
| `thanks.html` | Shown after the form is sent |
| `404.html` | Not-found page |
| `style.css` | All styles, with CSS variables |
| `site.js` | Scroll train, reveal effects and card tilt |
| `robots.txt` | Lets search engines crawl the site |
| `img/` | My photos |

## The last train home

The Portfolio page is a small canvas game. Hold the right arrow key (or press and hold the screen) to ride, and stop at each station to open a card with a photo and a short text. The numbered dots jump to a stop, Esc closes a card, and the whole story is also available as plain text under the game for anyone who prefers to read. It respects reduced-motion settings.

## Design choices

- **Last train home:** the whole site is a rail journey from Madrid to Lisbon. Home is the boarding pass, the Portfolio is the ride, the Blog is a set of postcards and the Contact page is an airmail envelope.
- **Colour:** warm cream paper, navy, coral red, sun yellow and teal, with hard offset shadows.
- **Three typefaces:** Bricolage Grotesque (headlines), Fraunces (text) and DM Mono (labels), loaded from Google Fonts.
- **Small details:** a train that follows the scroll bar, tilting boarding pass, punchable ticket cards and a sunrise band with a moving train. `site.js` handles these and respects reduced-motion settings.
- **Responsive:** one column on phones, grids from 720 px, tested at 390, 768 and 1440 px wide.
- **Accessible:** semantic landmarks, a skip link, visible focus states, labelled form fields, descriptive image text, keyboard control for the game and good contrast.
- **SEO basics:** one `h1` per page, unique titles and descriptions, and clean structure.

## Run it locally

Open `index.html` in a browser. Nothing else is needed.

## Deploy

The site is plain static files, so it runs on GitHub Pages (Settings, Pages, deploy from the main branch) or on Netlify Drop. The contact form sends through FormSubmit, so it works on both.
