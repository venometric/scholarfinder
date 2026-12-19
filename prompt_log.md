# ScholarFinder – AI Prompting & Vibe Coding Log
**Owner:** Member 3 | **Tool:** Gemini Canvas | **Report section:** 4

## 1. Master Prompts
### Prompt M1 – [date/time]
**Tool:** Gemini Canvas
**Prompt (copy-paste exactly):**
> (paste here)

**Result:** (what was generated)
**Screenshot:** (filename)

### Prompt M1 – [19 Dec 2026]
**Tool:** Gemini Canvas
**Prompt (copy-paste exactly):**
> Create a single-page website called ScholarFinder, a Malaysian scholarship search site. Include a navbar (Home, Scholarships, AI Matcher, Saved), a hero section with a search bar, and 3 sample scholarship cards. Use blue and white colours. Output separate index.html, styles.css and main.js files.

**Result:** ScholarFinder Wwebsite
**Screenshot:** <img width="1084" height="228" alt="image" src="https://github.com/user-attachments/assets/72b48775-e8e2-406f-9bd3-47c0afc816fb" />



## 2. Prompt Iterations
| # | Date | Issue / Goal | Prompt used | Result | Screenshot |
|---|------|-------------|-------------|--------|-----------|
| 1 | 19 Dec 2026 | Canvas returned one file | Split the current page into three separate files: index.html, styles.css and main.js. Move all inline CSS from the <style> tag into styles.css and all inline JavaScript from the <script> tag into main.js. Link them from index.html with <link rel="stylesheet" href="styles.css"> and <script src="main.js"></script> placed before </body>. Do not change the design, text, layout or behaviour. Output each file in its own code block labelled with its filename. | Success | <img width="1089" height="640" alt="image" src="https://github.com/user-attachments/assets/6b609b7e-6a8a-482d-95b8-cab7b4e2a0f6" />
 |

## 3. Debugging Narratives
### Bug 1 – [Prompt #]
- **Problem:**
- **Cause:**
- **Prompt/fix that solved it:**

### Bug 1 – [Prompt 1]
- **Problem:** The test prompt asked for separate index.html, styles.css and main.js, but Gemini returned one HTML file with inline CSS and JS.
- **Cause:** Canvas defaults to a single-file preview, and "output separate files" was only one line in a long prompt.
- **Prompt/fix that solved it:** A follow-up prompt asked for the split as its own step and said not to change the design or behaviour.

## 4. Code Architecture
- index.html:
- styles.css:
- main.js:
- data/scholarships.json:
