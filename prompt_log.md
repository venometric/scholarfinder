# ScholarFinder – AI Prompting & Vibe Coding Log

## 1. Master Prompts
### Prompt M1 – [date/time]
**Tool:** Gemini Canvas
**Prompt (copy-paste exactly):**
> ...
**Result:** (what was generated, screenshot filename)

### Prompt M1 – [19 Dec 2026]
**Tool:** Gemini Canvas.
**Prompt (copy-paste exactly):** Create a single-page website called ScholarFinder, a Malaysian scholarship search site. Include a navbar (Home, Scholarships, AI Matcher, Saved), a hero section with a search bar, and 3 sample scholarship cards. Use blue and white colours. Output separate index.html, styles.css and main.js files.
> ...
**Result:** single-file prototype with 3 sample cards, search and save. <img width="1620" height="1216" alt="image" src="https://github.com/user-attachments/assets/d9351729-c5ae-44f8-aaf5-52c0781c35d4" />


## 2. Prompt Iterations
| # | Date | Issue/Goal | Prompt used | Result | Screenshot |
|---|------|-----------|-------------|--------|-----------|
|Prompt T0|19 Dec 2026|Creating canvas|Create a single-page website called ScholarFinder, a Malaysian scholarship search site. Include a navbar (Home, Scholarships, AI Matcher, Saved), a hero section with a search bar, and 3 sample scholarship cards. Use blue and white colours. Output separate index.html, styles.css and main.js files.|Success|<img width="1096" height="289" alt="image" src="https://github.com/user-attachments/assets/32047945-1a51-4b05-a3b8-5d55292a5ac1" />|
|Iteration 1|19 Dec 2026|Data and file split|Refactor the current ScholarFinder page into three separate files: index.html, styles.css and main.js. Keep the existing design, navbar, hero and save/bookmark behaviour. Replace the 3 sample scholarships with the real data below. Do not invent or change any names, deadlines, eligibility text or links. Each card should show: name, provider, levelText, fieldText, eligibility, the deadline text, and an "Official Link" button that opens the link in a new tab. Use the levels and fields arrays only for filtering, not display. Add a filter bar above the cards with dropdowns for Level (All, Certificate, Diploma, Undergraduate, Postgraduate, Master's, PhD), Field (build the options from the fields arrays, treating "Any" as matching all fields) and Provider, combined with the existing search box. Show a result count and a "Clear filters" button. Save the saved list in localStorage so it survives refresh. Keep everything responsive and add comments in the JS. DATA: [paste scholarships.json here]|Success|<img width="1101" height="165" alt="image" src="https://github.com/user-attachments/assets/ba6e2eca-4975-4008-824a-e5a423191aab" />|



## 3. Debugging Narratives
### Bug 1 – [Prompt I1]
- **Problem:** Gemini left the data array empty, and I filled it manually.
- **Cause:** It had invented its own data in M1, which is why the real JSON was pasted.
- **Prompt/fix that solved it:** Postgraduate level tagging bug: Yayasan Sabah was missed, and it was fixed in the data.

## 4. Code Architecture
- index.html:
- styles.css:
- main.js:
- data/scholarships.json:
