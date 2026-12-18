# ScholarFinder: AI Prompting and Vibe Coding Log

Running log for Report Section 4 (tasks #7, #19, #27). Record every prompt as it is run, with the real output. Copy and paste the exact text. Do not reconstruct entries later.

**Tool:** Gemini Canvas (record the model/version shown in the UI)
**Logger:** Member 3

---

## 0. Setup checks (task #7)

| Check | Date | Result / notes |
|---|---|---|
| GitHub repo created (name/URL) | | |
| Gemini Canvas opens and generates HTML/CSS | | |
| Canvas split-screen preview works | | |
| Code export / copy works | | |

---

## 1. Master prompts (task #14)

### MP-01: Initial scaffold
- **Date/time:**
- **Inputs used:** Figma hi-fi wireframe (link/screenshot refs), hex codes, navigation architecture, functional spec
- **Prompt (verbatim):**
```
<paste here>
```
- **Output summary:** (what was generated; files produced)
- **Screenshot ref:** Fig. X
- **Issues noticed:**

---

## 2. Iteration log (tasks #15, #16, #18)

Copy one block per iteration.

### IT-001
- **Date/time:**
- **Goal:** (e.g. fix mobile nav overflow)
- **Target element / file:** (e.g. `styles.css` `.nav`)
- **Prompt (verbatim):**
```
<paste here>
```
- **Result:** fixed / partly fixed / failed
- **Before/after screenshots:** Fig. X / Fig. Y
- **Notes:**

---

## 3. Debugging narratives (feeds Report Sec 4)

### BUG-001: <short title>
- **Symptom:**
- **Suspected cause:**
- **Prompt change that resolved it** (IT-xxx):
- **Why it worked / lesson:**

---

## 4. AI feature log: Scholarship Matcher (task #18)
- Matching logic (fields used, weights, how ranking works):
- Prompts used: (link to IT-xxx entries)
- Sample input and JSON output:
- Known limits:

---

## 5. Code architecture overview (draft for Sec 4)

Planned file layout. Confirm or edit this once the real build exists.

| File | Responsibility |
|---|---|
| `index.html` | Page structure and semantic sections: header/nav, home, scholarship list/search, detail view, AI matcher, saved list, provider submission, login |
| `styles.css` | Design tokens as CSS variables (colours, type), grid/flexbox layouts, breakpoints, component styles |
| `main.js` | Module groups: data loading, search and filters, bookmarks (localStorage), deadline countdown, AI matcher, DOM event handlers |
| `data/scholarships.json` | Scholarship records: name, provider, level, field, eligibility, deadline, link |

To fill in after the build: event listeners list, data flow (JSON, then filter, then render), and matcher scoring function.

---

## 6. Evidence checklist for the report
- [ ] Every master prompt copied verbatim
- [ ] Every iteration has prompt, result and screenshot
- [ ] At least 3 debugging narratives
- [ ] Architecture overview matches the final code
- [ ] Prompts for the AI matcher included
