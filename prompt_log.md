# ScholarFinder – AI Prompting & Vibe Coding Log
**Owner:** Member 3 | **Tool:** Gemini Canvas | **Report section:** 4

## 1. Master Prompts
### Prompt M1 – [19 Dec 2026]
**Tool:** Gemini Canvas
**Prompt (copy-paste exactly):**
> Create a single-page website called ScholarFinder, a Malaysian scholarship search site. Include a navbar (Home, Scholarships, AI Matcher, Saved), a hero section with a search bar, and 3 sample scholarship cards. Use blue and white colours. Output separate index.html, styles.css and main.js files.

**Result:** Created ScholarFinder website
**Screenshot:** <img width="1084" height="228" alt="image" src="https://github.com/user-attachments/assets/72b48775-e8e2-406f-9bd3-47c0afc816fb" />

### Prompt M2 – [19 Dec 2026]
**Tool:** Gemini Canvas
**Prompt (copy-paste exactly):**
> You are a front-end developer. Build the first version of a website called ScholarFinder, a Malaysian scholarship search platform for students (Education driver, SDG 4 Quality Education). I have attached 7 wireframes in this order: 1 Home, 2 Scholarship Search, 3 Scholarship Details, 4 AI Matcher, 5 Saved Scholarships, 6 Provider Submission, 7 Login. Follow them closely for layout, spacing, wording and hierarchy.
>
>OUTPUT FORMAT
>- Output exactly three separate files, each in its own code block labelled with its filename: index.html, styles.css, main.js.
>- index.html links styles.css and main.js. Plain HTML, CSS and vanilla JavaScript only. No Tailwind, Bootstrap or other frameworks. The only external resource allowed is the Inter font from Google Fonts.
>- Use CSS Grid and Flexbox for layout, CSS variables for the design tokens, semantic HTML, and comments in the JS explaining each function.
>
>DESIGN TOKENS (put these in :root in styles.css)
>--primary: #1E3A8A (navy: buttons, headings, active nav, logo)
>--primary-hover: #1E40AF
>--bg: #F8FAFC (page background)
>--surface: #FFFFFF (cards, navbar, forms)
>--hero-bg: #EFF6FF (light blue panels)
>--accent-panel: #DBEAFE (hero illustration box, image placeholders)
>--text: #0F172A, --text-muted: #64748B, --border: #E2E8F0
>Font: Inter. Headings bold in --primary. Cards: white, 1px --border, 12px radius, subtle shadow. Buttons: --primary background, white text, 10px radius. Secondary buttons: white with a --primary border.
>
>NAVIGATION ARCHITECTURE
>- Single page, 7 views inside index.html shown one at a time with JavaScript hash routing: #home, #scholarships, #details, #ai-matcher, #saved, #provider, #login. Hide all other views.
>- Sticky top navbar on every view: logo (graduation-cap icon + "ScholarFinder") on the left, links Home, Scholarships, AI Matcher, Saved in the centre, and a "Log In" button on the right that opens #login. Highlight the active link in bold --primary.
>- Below 768px the navbar collapses into a hamburger menu.
>
>VIEWS
>1. Home: hero panel with the heading "Find Your Dream Scholarship with ScholarFinder", the text "Search, match and apply for scholarships easily, all in one place.", an "Explore Scholarships" button, and a rounded box on the right reading "EDUCATION / Your future starts here". A search bar (placeholder "Search scholarships by name, field or provider") with a Search button overlaps the bottom of the hero. Then "Why use ScholarFinder?" with 3 cards (Smart AI Matcher, Save Your Favourites, Trusted Information), then "Popular Scholarships" with 3 cards.
>2. Scholarship Search: title "Scholarship Search", search bar, four dropdown filters (Level, Field, Provider, Deadline), a result count, a "Clear filters" button, and a list of result rows. Each row has an image placeholder, name, provider, deadline text, a "View Details" button and a save (bookmark) button.
>3. Scholarship Details: "Back to Search" link, a cover-image placeholder box, the scholarship title, the provider, three info boxes (Deadline, Award, Study level), "About This Scholarship", an "Eligibility" checklist, and two buttons: "Apply Now" (opens the official link in a new tab) and "Save Scholarship". Fill this view from the scholarship the user clicked.
>4. AI Matcher: title "AI Scholarship Matcher", a form card "Your Information" with CGPA / Result (number), Study Level, Field of Study, State, Income Band (dropdowns) and a full-width "Find My Matches" button, next to a "Your Matches" panel that shows "Potential matches will appear here" until the form is submitted. Build the form, the validation and the empty and results states of the panel, and create an empty function matchScholarships(profile) in main.js with a TODO comment. Do NOT invent any matching logic yet.
>5. Saved Scholarships: title "My Saved Scholarships", the same row design as Search for saved items, and an empty state ("You have no saved scholarships yet") with a button to Scholarships.
>6. Provider Submission: title "Provider Submission", a form card with Organisation Name*, Contact Email*, Scholarship Title*, Application Deadline* (date), Scholarship Description* (textarea), Supporting document / official link (optional), and a "Submit for Review" button. Validate required fields and show an inline success message on submit. No backend.
>7. Login: a centred card with a logo box "SF", "Welcome Back!", Email Address, Password, a "Log In" button and a "Don't have an account? Sign Up" link. Validate the fields and show a success message. No backend.
>
>DATA
>- In main.js define const scholarships = [ ... ] with exactly 3 PLACEHOLDER objects taken from the wireframe (UMS Scholarship, MARA Scholarship, JPA Scholarship). Put a comment above the array: "PLACEHOLDER DATA – will be replaced with the real scholarships.json". Use this schema: { id, name, provider, levelText, fieldText, eligibility, deadline, link, levels: [], fields: [] }.
>- Render every list and card from this array, never hard-coded in the HTML. Do not add other scholarships.
>
>BEHAVIOUR (main.js)
>- Search plus the Level, Field, Provider and Deadline filters work together; update the result count live; "Clear filters" resets everything.
>- Save / unsave scholarships, shown on the Saved view and as a count badge on the "Saved" nav link. Persist in localStorage inside try/catch.
>- Clicking a "View Details" button opens the Details view for that scholarship.
>- The Home search bar and "Explore Scholarships" send the user to #scholarships (with the typed query applied).
>
>RESPONSIVE
>- Breakpoints: 1024px (tablet) and 768px (mobile). Cards and forms stack to one column on mobile; filters wrap; buttons are at least 44px tall; the layout must never scroll sideways.
>
>ACCESSIBILITY
>- Labels on every input, visible focus outlines, alt or aria-label text on icons, colour contrast of at least 4.5:1.
>
>Do not add any features, pages or text that are not in the wireframes or this brief. After the code, add a short list of anything you could not match to the wireframes.

**Result:** Generated three files.
**Screenshot:** <img width="1074" height="670" alt="image" src="https://github.com/user-attachments/assets/d1a78ee3-0562-4dc6-9e5a-c8a66e9471d7" />

## 2. Prompt Iterations
| # | Date | Issue / Goal | Prompt used | Result | Screenshot |
|---|------|-------------|-------------|--------|-----------|
| 1 | 19 Dec 2026 | Canvas returned one file | Split the current page into three separate files: index.html, styles.css and main.js. Move all inline CSS from the <style> tag into styles.css and all inline JavaScript from the <script> tag into main.js. Link them from index.html with <link rel="stylesheet" href="styles.css"> and <script src="main.js"></script> placed before </body>. Do not change the design, text, layout or behaviour. Output each file in its own code block labelled with its filename. | Success | <img width="1089" height="640" alt="image" src="https://github.com/user-attachments/assets/6b609b7e-6a8a-482d-95b8-cab7b4e2a0f6" />|
| 2 | 19 Dec 2026 | Replace Gemini's placeholder data (UMS, MARA, JPA) with the 15 real scholarships, with no invented or changed text, and make the filters work on the real data | Replace the placeholder scholarships array in main.js with the data below. Do not invent, rename or change any name, provider, deadline, eligibility text or link. Use levelText, fieldText, eligibility, deadline and link for display, and use levels[] and fields[] only for filtering ("Any" matches all fields). Show "Check official page" in the Deadline filter for entries without a deadlineDate. Keep all other behaviour unchanged. DATA: [paste scholarships.json] | Success | <img width="2560" height="3882" alt="image" src="https://github.com/user-attachments/assets/61d68b9d-8b24-4e5b-8f4b-081326c8d79a" /> |
| 3 | 19 Dec 2026 | Match the page to Fadila's wireframes 1 to 7 and make the layout responsive (desktop, tablet, mobile) | Compare the current page with the attached wireframes (1 Home, 2 Scholarship Search, 3 Scholarship Details, 4 AI Matcher, 5 Saved, 6 Provider Submission, 7 Login) and fix every mismatch in layout, spacing, wording, colours and component order. Keep the real scholarship data and all existing behaviour unchanged.<br><br>Colours: primary #1E3A8A, page background #F8FAFC, hero panel #EFF6FF, accent panel #DBEAFE.<br><br>Make the layout responsive with CSS Grid and Flexbox:<br><br>- Desktop (above 1024px): the Home "Why use ScholarFinder?" and "Popular Scholarships" sections use 3 columns, and the AI Matcher form and results panel sit side by side.<br><br>- Tablet (768px to 1024px): 2 columns, filters wrap.<br><br>- Mobile (below 768px): 1 column, the navbar collapses to a hamburger menu, search rows stack with the buttons full width, buttons are at least 44px tall, and nothing scrolls sideways.<br><br>At the end, list any wireframe differences you could not fix and why. Output the full updated index.html, styles.css and main.js, each in its own code block. | Partial | <img width="1081" height="568" alt="image" src="https://github.com/user-attachments/assets/29146ab4-d46f-45f6-ac98-15370e0218f4" /> |
| 4 | 19 Dec 2026 | Remove invented Award text from details view | In the Scholarship Details view, the "Award" info box currently shows "Full / Partial" for every scholarship, but our data has no award field. Replace that box with a "Provider" info box that shows the provider field from the data. Do not show any text that is not in the scholarship data. Keep everything else unchanged and output the full updated index.html and main.js, each in its own code block. | Success | <img width="1102" height="709" alt="image" src="https://github.com/user-attachments/assets/10e76d09-880a-4b21-bcdf-0a80702cef91" /> |
| 5 | 19 Dec 2026 | Add the AI matcher | Implement the AI Scholarship Matcher. Keep all existing pages, data and behaviour unchanged. <br><br>FORM (AI Matcher view): CGPA / Result (number, 0.00 to 4.00, required), Study Level (Certificate, Diploma, Undergraduate, Postgraduate, Master's, PhD), Field of Study (build the options from the fields arrays in the data, without "Any"), State (all 13 Malaysian states plus the 3 Federal Territories), Income Band (B40, M40, T20). All required. Show inline validation messages.<br><br>LOGIC: Implement matchScholarships(profile) in main.js. It must return an array of JSON objects, sorted by score from highest to lowest, using only the real scholarship data. Do not invent any requirement that is not in the data.<br><br>Scoring for each scholarship, out of 100:<br><br>- Level: +40 if the selected level is in levels[]; otherwise the scholarship is excluded.<br><br>- Field: +30 if the selected field is in fields[]; +15 if fields[] contains "Any"; otherwise +0.<br><br>- State: if sabahOnly is true, include it only when the state is Sabah (+20); if sabahOnly is false, +10.<br><br>- Income: if incomeConsidered is true, +10 and add the note "Household income criteria apply"; if false, +10.<br><br>- If bumiputeraOnly is true, add the note "Open to Bumiputera students only" (do not exclude it).<br><br>- Always add the note "Strong academic results are expected; check the official page for the exact requirement" for every result, and include the CGPA the user entered in the summary line only.<br><br>Each returned object: { id, name, provider, score, matchPercent, reasons: [...], notes: [...] }, where reasons are plain sentences such as "Matches your study level (Undergraduate)".<br><br>UI: When "Find My Matches" is clicked, show "Analysing your profile..." for about 800 ms, then render the top 5 matches in the "Your Matches" panel as cards (name, provider, match percentage bar, reasons, notes, a "View Details" button). If nothing matches, show "No matches found. Try changing your level or field." Add a small "View JSON result" toggle that shows the raw JSON output. Add a small label under the panel: "Rule-based matching using our scholarship data".<br><br>Add comments in main.js explaining the scoring. Output the full updated index.html, styles.css and main.js, each in its own code block. | Partial | <img width="769" height="907" alt="image" src="https://github.com/user-attachments/assets/eb352cd4-e4db-47c3-8a5e-9046b2fd96c4" /> |

| 6 | 19 Dec 2026 | Restore the removed functions | Revise the codes because there are function issues as well as other. | Success | <img width="2560" height="1687" alt="image" src="https://github.com/user-attachments/assets/09c73626-2979-491c-a32c-394011a62be6" /> |
| 7 | 19 Dec 2026 | Reduce webpage stale look | The webpage looks a bit stale. Add appropriate images and other elements to beautify it. | Success | <img width="2560" height="1683" alt="image" src="https://github.com/user-attachments/assets/3a0092f6-ef93-4d6d-91d9-46360e7023a0" /> |




## 3. Debugging Narratives
### Bug 1 – [Prompt 1]
- **Problem:** The test prompt asked for separate index.html, styles.css and main.js, but Gemini returned one HTML file with inline CSS and JS.
- **Cause:** Canvas defaults to a single-file preview, and "output separate files" was only one line in a long prompt.
- **Prompt/fix that solved it:** A follow-up prompt asked for the split as its own step and said not to change the design or behaviour.

### Bug 2 – [Prompt 4]
- **Problem:** The details view displayed "Full / Partial" award text for all scholarships.
- **Cause:** That text came from Fadila's placeholder wireframe and the data has no award field, so Gemini kept it as static text.
- **Prompt/fix that solved it:** Replaced the box with the provider name taken from the data.

### Bug 3 – [Prompt 5]
- **Problem:** After the matcher prompt, the Home and Scholarships lists stopped rendering.
- **Cause:** Gemini regenerated main.js and left out previously working functions and the init call.
- **Prompt/fix that solved it:** Iteration 6 prompt: "Revise the codes because there are function issues as well as other." Gemini reviewed main.js, restored renderPopularScholarships(), renderSearchResults(), createScholarshipRow() and the DOMContentLoaded call to initApp(), and fixed toggleSaveScholarship() so it passes lastMatcherProfile to renderMatcherResults().
- **Note:** The failure occurred during the first run of the Iteration 5 prompt on 19 December and was diagnosed and fixed by Gemini in Iteration 6 (Figure 3.8). When the same prompt was run again on 20 December, Gemini produced working code (Figure 3.7), so the failure could not be reproduced. This shows that AI-generated code can differ between runs of the same prompt, which is why every output was tested before it was kept.

## 4. Code Architecture
- **index.html:** Single page with 7 views (home, scholarships, details, ai-matcher, saved, provider, login) shown one at a time by hash routing. It holds the sticky navbar with a hamburger menu and saved-count badge, the search and filter bar, the AI matcher form and matches panel with a JSON toggle, the provider and login forms, and the links to styles.css and main.js.
- **styles.css:** Design tokens as CSS variables (navy #1E3A8A, background #F8FAFC, hero #EFF6FF, accent #DBEAFE, Inter font), Grid and Flexbox layouts, card, button and form styles, and responsive breakpoints at 1024px and 767px.
- **main.js:** Holds the embedded scholarships array (15 verified entries) and the saved-list state in localStorage. Its main functions are initApp() (event listeners), handleRouteChange() (hash routing), renderSearchResults() with the search and Level, Field, Provider and Deadline filters, renderPopularScholarships(), createScholarshipRow(), renderDetailsView(), toggleSaveScholarship(), renderSavedView(), and the rule-based AI matcher (matchScholarships() scores level, field and state, and renderMatcherResults() displays the top 5 plus the raw JSON). Form validation covers the matcher, provider and login forms.
- **data/scholarships.json:** Reference copy of the 15 entries. The site does not load this file; it uses the array embedded in main.js.
