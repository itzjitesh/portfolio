# Jitesh Singh — Portfolio

Hand-coded static site: plain HTML, CSS and JavaScript. No framework, no build step.

## Deploy to Netlify
**Fastest:** go to https://app.netlify.com/drop and drag this folder onto the page. Then rename the site under
*Site configuration → Change site name* (for example `jiteshsingh.netlify.app`).

**Better, because it auto-deploys on every push:** push this folder to `github.com/itzjitesh/portfolio`, then in Netlify go to
*Add new site → Import from Git*. Leave the build command empty and set the publish directory to `.`

**Custom domain (recommended):** a domain like `jiteshsingh.dev` costs about ₹1,000/yr. Add it under *Domain management*.

Contact form messages appear in Netlify under **Forms**. Turn on email alerts in *Forms → Form notifications*.

## Before you share the link
- [ ] Replace the BookSkips and TOD one-liners in `index.html` (search for `TODO`).
- [ ] Add `resume.pdf` to this folder and link to it from the hero buttons.
- [ ] Update the "Now" block and the Vitals Copilot progress rows as you build.
- [ ] Once Vitals Copilot ships, replace "How I'll measure it" with real numbers: eval accuracy, p50 latency and cost per audit.

## Interactive pieces
- **Page-load simulator** in the MediaTek case study. You can adjust its timings with the `data-t-before` / `data-t-after` attributes.
- **Command menu:** ⌘K / Ctrl+K. On mobile, it opens from the "Menu" button.
- **Dark mode** (remembered per visitor), a live New Delhi clock and copy-to-clipboard for your email.
