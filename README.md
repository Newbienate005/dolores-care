# Dolores Josiah: home care website (phase one)

A one-page, phone-first site built from the approved homepage mockup. Plain HTML, CSS and a small script, with no build step, so it runs on any host (Hostinger, GitHub Pages, Netlify and others).

## Files
- `index.html`: the page
- `styles.css`: look and layout (colours and type match the mockup)
- `script.js`: contact form and footer year
- `favicon.svg`: browser tab icon

## How the contact form works
The form turns the family's answers into a ready-to-send WhatsApp message to +254 117 218868. Nothing is stored on a server or with a third party, and no health details are asked for. This suits Nairobi families, who mostly message before calling.

Later option: once she has a mailbox on her own domain, a small PHP mail handler on Hostinger can email the form to her as well.

## Before launch
1. Fill or remove every highlighted placeholder (search the HTML for `class="todo"`, or look for yellow boxes on the page):
   - main photo: the scrubs photo at the top is a stand-in cropped from a story screenshot (masked, side-on); swap `photos/dolores-scrubs.jpg` for a clear, facing-camera photo of her in scrubs
   - accrediting body and year: left off the page on purpose. Add them only once her certificate shows them (no US accreditor was found for the college; it is TVETA-registered)
   - first aid / CPR expiry
   - other languages
   - rates, or "rates on request"
   - replace the draft bio with her own words (marked DRAFT BIO in the HTML), where she gained her year of experience, and the kinds of clients
   - 2 or 3 real reviews with written permission (or remove the Reviews section and its menu link)
   - email address
2. Remove `<meta name="robots" content="noindex">` from `index.html` so Google can list the site.
3. Read every page once more for the word "nurse": it may only appear where it says she is not one.

## Rules this site follows
- She is a Certified Nursing Assistant and caregiver, never a nurse (Kenya's Nurses and Midwives Act, section 19).
- Services stay inside a nursing assistant's work; medical tasks go to a nurse or doctor.
- Reviews use first name or initial and relationship only, with written permission.

## Hosting: GitHub Pages (Nathan's pick, Dec 21)
Planned setup, not done yet. Nothing is created or pushed until Nathan says yes to going live.
- Repo: `Newbienate005/dolores-care`, public (free Pages needs a public repo, so the page source and this README are visible to anyone; her phone number is on the page anyway).
- Pages: deploy from branch `main`, folder `/ (root)`. `.nojekyll` is included so GitHub serves the files as they are.
- Address: https://newbienate005.github.io/dolores-care/ until she has her own domain. With a domain, add it under Settings > Pages > Custom domain (this writes a `CNAME` file) and tick Enforce HTTPS.
- Updating later: change the files, commit and push to `main`; the site updates in a minute or two.
