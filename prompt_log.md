# ScholarFinder – AI Prompting & Vibe Coding Log

**Project:** ScholarFinder (Malaysian scholarship search website), IE12103 E-Commerce Group Project
**Log owner:** Member 3 (Lead Vibe Coder / Developer)
**Tool used:** Gemini Canvas

## Process note (read first)
Prompt M1 was written from the project requirements only. The Figma wireframes by Member 2 (7 pages: Home, Scholarship Search, Scholarship Details, AI Matcher, Saved, Provider Submission, Login) were not used as an input to M1, because they were not ready when it was written. The first prototype therefore does not match the wireframes. A design-alignment iteration (Iteration 2) is planned to bring the build in line with them.

---

## 1. Master Prompts

### Prompt M1 – 19 Dec 2026
**Tool:** Gemini Canvas
**Input used:** Functional requirements only (navbar, hero with search, sample cards, blue/white theme). No Figma wireframes, no hex codes, no navigation architecture document.
**Prompt:**
> Create a single-page website called ScholarFinder, a Malaysian scholarship search site. Include a navbar (Home, Scholarships, AI Matcher, Saved), a hero section with a search bar, and 3 sample scholarship cards. Use blue and white colours. Output separate index.html, styles.css and main.js files.

**Result:** A working single-page prototype with a responsive navbar and mobile menu, hero search bar, 3 scholarship cards, keyword search, and a save/bookmark feature with a counter. The AI Matcher link only shows a "coming soon" message.

**Problems found:**
1. Gemini ignored the instruction to output separate files and produced one single HTML file with the CSS and JS inside it.
2. Gemini invented its own scholarship data (3 cards with deadlines, coverage text and fields that are not in our team's researched data). This does not match the report's data and would show wrong deadlines.
3. The design is not aligned with Member 2's Figma wireframes (different colours, no Log In button, no Home feature sections, no Details/Saved/Provider/Login pages).

**Screenshot:** <img width="1620" height="1216" alt="image" src="https://github.com/user-attachments/assets/d9351729-c5ae-44f8-aaf5-52c0781c35d4" />

---

## 2. Prompt Iterations

| # | Date | Issue/Goal | Prompt used | Result | Screenshot |
|---|------|-----------|-------------|--------|-----------|
|Prompt T0|19 Dec 2026|Test that Gemini Canvas works (setup test, same text as M1)|Create a single-page website called ScholarFinder, a Malaysian scholarship search site. Include a navbar (Home, Scholarships, AI Matcher, Saved), a hero section with a search bar, and 3 sample scholarship cards. Use blue and white colours. Output separate index.html, styles.css and main.js files.|Success – Canvas works and produces a live preview|<img width="1096" height="289" alt="image" src="https://github.com/user-attachments/assets/32047945-1a51-4b05-a3b8-5d55292a5ac1" />|

|Iteration 1|19 Dec 2026|Fix M1 problems 1 and 2: split into 3 files, use the real scholarship data, add filters and persistent saved list|Refactor the current ScholarFinder page into three separate files: index.html, styles.css and main.js. Keep the existing design, navbar, hero and save/bookmark behaviour. Replace the 3 sample scholarships with the real data below. Do not invent or change any names, deadlines, eligibility text or links. Each card should show: name, provider, levelText, fieldText, eligibility, the deadline text, and an "Official Link" button that opens the link in a new tab. Use the levels and fields arrays only for filtering, not display. Add a filter bar above the cards with dropdowns for Level (All, Certificate, Diploma, Undergraduate, Postgraduate, Master's, PhD), Field (build the options from the fields arrays, treating "Any" as matching all fields) and Provider, combined with the existing search box. Show a result count and a "Clear filters" button. Save the saved list in localStorage so it survives refresh. Keep everything responsive and add comments in the JS. DATA: [paste scholarships.json here]|Partial – the files were split correctly and the filter bar, result count, Clear filters and localStorage saving were added, but the scholarship data array came out empty (see Bug 2)|<img width="1101" height="165" alt="image" src="https://github.com/user-attachments/assets/ba6e2eca-4975-4008-824a-e5a423191aab" />|



---

## 3. Debugging Narratives

### Bug 1 – Gemini invented scholarship data (found in M1)
- **Problem:** The M1 prototype showed 3 scholarships (PETRONAS, JPA, Yayasan Khazanah) with deadlines, coverage and fields that our team never collected.
- **Cause:** The M1 prompt asked for "3 sample scholarship cards" without supplying data, so Gemini made up plausible-looking content.
- **Fix:** Iteration 1 supplied the team's 15 real entries as JSON and told Gemini not to invent or change any names, deadlines, eligibility text or links.

### Bug 2 – Data array left empty (found in Iteration 1)
- **Problem:** After Iteration 1 the code contained `const scholarships = [];`, so the site would show 0 scholarships.
- **Cause:** Gemini produced the refactored structure but left the data array as an empty placeholder instead of embedding the pasted JSON.
- **Fix:** The 15 entries from `scholarships.json` were inserted into the array in `main.js` manually (with Claude's help). The result was tested: 15 cards on load, search for "petronas" returned 1, saved items persisted in localStorage. In future prompts, ask Gemini to confirm the array contains all 15 entries.

### Bug 3 – Postgraduate filter missed Yayasan Sabah (found while testing)
- **Problem:** Filtering Level = Postgraduate did not include Yayasan Sabah, which offers Master's and PhD.
- **Cause:** In `scholarships.json` its `levels` array listed Master's and PhD but not Postgraduate, and the filter matches on the `levels` array only.
- **Fix:** "Postgraduate" was added to Yayasan Sabah's `levels` array. The Postgraduate filter now returns 4 scholarships.

---

## 4. Code Architecture
- **index.html:** Page structure: sticky navbar with mobile menu, hero with search bar, filter bar (Level, Field, Provider, Clear filters), result count, scholarship card grid, empty state, footer and toast notification. Loads Tailwind CSS and the Inter font from CDNs, then `styles.css` and `main.js`.
- **styles.css:** Custom styles on top of Tailwind: hero gradient, card hover animation, navbar glass effect and the fade-in animation.
- **main.js:** Holds the scholarship data array and all behaviour: renders cards from data, search and combined Level/Field/Provider filters ("Any" matches all fields), result count, save/bookmark with localStorage, saved-only view, toast messages and mobile menu toggle.
- **data/scholarships.json:** The 15 scholarship entries (name, provider, levelText, fieldText, eligibility, deadline, link, plus `levels`/`fields` arrays for filtering). A copy of this data is embedded in `main.js`, so both must be updated together.
