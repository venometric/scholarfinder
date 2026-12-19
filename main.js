// Verified Malaysian scholarship data
const scholarships = [
  {
    "id": 1,
    "name": "Biasiswa Jabatan Perkhidmatan Awam (JPA)",
    "provider": "Public Service Department (JPA)",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Any"
    ],
    "fieldText": "Various fields, depending on sponsorship programme.",
    "eligibility": "Malaysian citizens who meet the academic and programme-specific requirements.",
    "deadline": "Varies by programme and application intake.",
    "deadlineDate": null,
    "link": "https://penajaan.jpa.gov.my/index.php/program-pelajar",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 2,
    "name": "MARA Education Sponsorship",
    "provider": "Majlis Amanah Rakyat (MARA)",
    "levels": [
      "Diploma",
      "Undergraduate",
      "Postgraduate"
    ],
    "levelText": "Diploma / Undergraduate / Postgraduate",
    "fields": [
      "Any"
    ],
    "fieldText": "Various approved fields of study.",
    "eligibility": "Eligible Bumiputera students who meet MARA's academic and sponsorship requirements.",
    "deadline": "Depends on the sponsorship programme.",
    "deadlineDate": null,
    "link": "https://www.mara.gov.my",
    "bumiputeraOnly": true,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 3,
    "name": "Bank Negara Malaysia Scholarship (Kijang Scholarship)",
    "provider": "Bank Negara Malaysia (BNM)",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Economics",
      "Accounting",
      "Finance",
      "Law",
      "Data Science"
    ],
    "fieldText": "Economics, Accounting, Finance, Law, Data Science and related disciplines.",
    "eligibility": "Malaysian citizens with excellent academic results, leadership qualities and extracurricular achievements. Specific academic requirements apply.",
    "deadline": "Annual application period; check the official portal.",
    "deadlineDate": null,
    "link": "https://www.bnm.gov.my/scholarships",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 4,
    "name": "Biasiswa Kerajaan Negeri Sabah (BKNS)",
    "provider": "Sabah State Government",
    "levels": [
      "Diploma",
      "Undergraduate",
      "Postgraduate"
    ],
    "levelText": "Diploma / Undergraduate / Postgraduate",
    "fields": [
      "Any"
    ],
    "fieldText": "Various approved fields.",
    "eligibility": "Malaysian citizens with at least one parent who is a Malaysian citizen originating from and residing in Sabah; additional academic requirements apply.",
    "deadline": "Varies by application series.",
    "deadlineDate": null,
    "link": "https://ptps.sabah.gov.my/",
    "bumiputeraOnly": false,
    "sabahOnly": true,
    "incomeConsidered": false
  },
  {
    "id": 5,
    "name": "Yayasan Sabah Higher Education Scholarship",
    "provider": "Yayasan Sabah Group",
    "levels": [
      "Certificate",
      "Diploma",
      "Undergraduate",
      "Postgraduate",
      "Master's",
      "PhD"
    ],
    "levelText": "Certificate / Diploma / Undergraduate / Master's / PhD",
    "fields": [
      "Any"
    ],
    "fieldText": "Various fields of study.",
    "eligibility": "Eligible students who fulfil Yayasan Sabah's sponsorship and academic requirements.",
    "deadline": "Varies by intake.",
    "deadlineDate": null,
    "link": "https://ptps.sabah.gov.my/landing/scholarship.php",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 6,
    "name": "PETRONAS Education Sponsorship Programme",
    "provider": "PETRONAS",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Engineering",
      "Science",
      "Technology"
    ],
    "fieldText": "Engineering, Science, Technology and other approved disciplines.",
    "eligibility": "Malaysian students who meet PETRONAS academic, leadership and programme requirements.",
    "deadline": "Announced during the annual application period.",
    "deadlineDate": null,
    "link": "https://www.petronas.com/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 7,
    "name": "Yayasan Khazanah Scholarship",
    "provider": "Yayasan Khazanah",
    "levels": [
      "Undergraduate",
      "Postgraduate"
    ],
    "levelText": "Undergraduate / Postgraduate",
    "fields": [
      "Any"
    ],
    "fieldText": "Various approved disciplines.",
    "eligibility": "High-achieving students with strong academic performance and leadership potential.",
    "deadline": "Depends on scholarship programme and intake.",
    "deadlineDate": null,
    "link": "https://www.yayasankhazanah.org.my/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 8,
    "name": "Yayasan Tenaga Nasional Scholarship",
    "provider": "Yayasan Tenaga Nasional (YTN)",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Engineering",
      "Technology",
      "Business"
    ],
    "fieldText": "Engineering, Technology, Business and other approved fields.",
    "eligibility": "Malaysian students who fulfil the academic and sponsorship criteria.",
    "deadline": "Check the official application announcement.",
    "deadlineDate": null,
    "link": "https://www.yayasantnb.com.my/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 9,
    "name": "Yayasan Telekom Malaysia Scholarship",
    "provider": "Yayasan Telekom Malaysia (YTM)",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Information Technology",
      "Engineering",
      "Business"
    ],
    "fieldText": "Information Technology, Engineering, Business and other approved fields.",
    "eligibility": "Eligible Malaysian students who meet the academic and programme-specific requirements.",
    "deadline": "Varies by intake.",
    "deadlineDate": null,
    "link": "https://www.tm.com.my/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 10,
    "name": "Hong Leong Foundation Scholarship",
    "provider": "Hong Leong Foundation",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Any"
    ],
    "fieldText": "Various disciplines, subject to the scholarship terms.",
    "eligibility": "Malaysian students who meet the foundation's academic and financial requirements.",
    "deadline": "Check the official scholarship announcement.",
    "deadlineDate": null,
    "link": "https://www.hongleongcsr.org/index.php/hong-leong-foundation/education/scholarships/undergraduate-scholarship",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": true
  },
  {
    "id": 11,
    "name": "Maybank Group Scholarship Programme",
    "provider": "Maybank Foundation",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Banking",
      "Finance",
      "Business"
    ],
    "fieldText": "Banking, Finance, Business and future-ready disciplines.",
    "eligibility": "Malaysian students with strong academic performance, extracurricular involvement and leadership qualities. Specific university and household income criteria apply.",
    "deadline": "Depends on the annual intake.",
    "deadlineDate": null,
    "link": "https://maybankfoundation.com/what-we-do/our-pillars/education/maybank-groups-scholarship-programme/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": true
  },
  {
    "id": 12,
    "name": "ASEAN-Maybank Scholarship",
    "provider": "Maybank Foundation and ASEAN Secretariat",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Accounting",
      "Business",
      "Finance",
      "Data Science",
      "Information Technology"
    ],
    "fieldText": "Accounting, Business, Finance, Data Science, Information Technology and other approved disciplines.",
    "eligibility": "ASEAN nationals who meet the academic requirements and are accepted into an eligible ASEAN University Network institution outside their home country.",
    "deadline": "Annual application period; check the official announcement.",
    "deadlineDate": null,
    "link": "https://maybankfoundation.com/what-we-do/our-pillars/education/asean-maybank-scholarship/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 13,
    "name": "CIMB ASEAN Scholarship",
    "provider": "CIMB Group",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Business",
      "Finance",
      "Technology"
    ],
    "fieldText": "Business, Finance, Technology and other approved disciplines.",
    "eligibility": "Malaysian citizens for local studies; Malaysian and other ASEAN citizens may apply for eligible overseas studies. Academic and selection requirements apply.",
    "deadline": "Next application period announced by CIMB. The official page currently lists April 2027.",
    "deadlineDate": "2027-04",
    "link": "https://www.cimb.com/en/careers/i-am/undergraduate/cimb-asean-scholarship.html",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 14,
    "name": "Taylor's University Undergraduate Scholarships",
    "provider": "Taylor's University",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Any"
    ],
    "fieldText": "Various undergraduate programmes offered by Taylor's University.",
    "eligibility": "Students who meet the academic requirements and scholarship-specific conditions.",
    "deadline": "Depends on the university intake and scholarship.",
    "deadlineDate": null,
    "link": "https://university.taylors.edu.my/en/study/scholarships-and-financial-aid/undergraduate-scholarships.html",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  },
  {
    "id": 15,
    "name": "Yayasan Sime Darby Scholarship",
    "provider": "Yayasan Sime Darby",
    "levels": [
      "Undergraduate"
    ],
    "levelText": "Undergraduate / Degree",
    "fields": [
      "Any",
      "Business",
      "Engineering",
      "Sustainability"
    ],
    "fieldText": "Various approved disciplines, including fields relevant to business, engineering and sustainability.",
    "eligibility": "Malaysian students with good academic performance who meet the scholarship programme requirements.",
    "deadline": "Check the official scholarship announcement.",
    "deadlineDate": null,
    "link": "https://www.yayasansimedarby.com/",
    "bumiputeraOnly": false,
    "sabahOnly": false,
    "incomeConsidered": false
  }
];

const STORAGE_KEY = 'scholarfinder_saved_ids';
const VALID_ROUTES = ['home', 'scholarships', 'details', 'ai-matcher', 'saved', 'provider', 'login'];

let currentDetailsId = scholarships[0].id;
let savedIds = loadSavedIds();

/**
 * Loads saved scholarship IDs from localStorage safely inside try/catch.
 * @returns {number[]} Array of saved scholarship IDs.
 */
function loadSavedIds() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

/**
 * Persists the saved scholarship IDs to localStorage safely inside try/catch.
 */
function persistSavedIds() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch (error) {
        // Ignore storage errors (e.g. private browsing restrictions)
    }
}

/**
 * Updates the saved count badges in both desktop and mobile navigation bars.
 */
function updateSavedBadges() {
    const count = String(savedIds.length);
    document.getElementById('nav-saved-badge').textContent = count;
    document.getElementById('mobile-saved-badge').textContent = count;
}

/**
 * Toggles the saved state of a scholarship by its ID and re-renders relevant UI.
 * @param {number} id - Scholarship identifier.
 */
function toggleSaveScholarship(id) {
    if (savedIds.includes(id)) {
        savedIds = savedIds.filter((item) => item !== id);
    } else {
        savedIds.push(id);
    }
    persistSavedIds();
    updateSavedBadges();
    renderSearchResults();
    renderSavedView();
    updateDetailsSaveButton();
}

/**
 * Returns the SVG markup for the bookmark icon.
 * @param {boolean} isSaved - Whether the scholarship is saved.
 * @returns {string} SVG string.
 */
function getBookmarkSvg(isSaved) {
    const fill = isSaved ? 'currentColor' : 'none';
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
}

/**
 * Creates a reusable scholarship row element used in Search and Saved views.
 * @param {Object} scholarship - Scholarship data object.
 * @returns {HTMLElement} Article element representing the row.
 */
function createScholarshipRow(scholarship) {
    const isSaved = savedIds.includes(scholarship.id);
    const row = document.createElement('article');
    row.className = 'card result-row';

    const thumb = document.createElement('div');
    thumb.className = 'row-thumb';
    thumb.setAttribute('aria-hidden', 'true');

    const info = document.createElement('div');
    info.className = 'row-info';

    const title = document.createElement('h3');
    title.className = 'row-title';
    title.textContent = scholarship.name;

    const provider = document.createElement('p');
    provider.className = 'row-provider';
    provider.textContent = scholarship.provider;

    const deadline = document.createElement('p');
    deadline.className = 'row-deadline';
    deadline.textContent = `Deadline: ${scholarship.deadline}`;

    info.appendChild(title);
    info.appendChild(provider);
    info.appendChild(deadline);

    const actions = document.createElement('div');
    actions.className = 'row-actions';

    const viewBtn = document.createElement('button');
    viewBtn.type = 'button';
    viewBtn.className = 'btn btn-secondary btn-sm';
    viewBtn.textContent = 'View Details';
    viewBtn.addEventListener('click', () => openDetails(scholarship.id));

    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = isSaved ? 'bookmark-btn saved' : 'bookmark-btn';
    saveBtn.setAttribute('aria-label', isSaved ? `Remove ${scholarship.name} from saved` : `Save ${scholarship.name}`);
    saveBtn.setAttribute('aria-pressed', String(isSaved));
    saveBtn.innerHTML = getBookmarkSvg(isSaved);
    saveBtn.addEventListener('click', () => toggleSaveScholarship(scholarship.id));

    actions.appendChild(viewBtn);
    actions.appendChild(saveBtn);

    row.appendChild(thumb);
    row.appendChild(info);
    row.appendChild(actions);

    return row;
}

/**
 * Renders the 3 Popular Scholarships cards on the Home view from the scholarships array.
 */
function renderPopularScholarships() {
    const grid = document.getElementById('popular-scholarships-grid');
    grid.innerHTML = '';

    scholarships.slice(0, 3).forEach((item) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'card popular-card';
        card.addEventListener('click', () => openDetails(item.id));

        const title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = item.name;

        const level = document.createElement('p');
        level.className = 'card-text';
        level.textContent = item.levelText;

        card.appendChild(title);
        card.appendChild(level);
        grid.appendChild(card);
    });
}

/**
 * Populates the Provider filter dropdown dynamically from the scholarships array.
 */
function populateProviderFilter() {
    const select = document.getElementById('filter-provider');
    const providers = Array.from(new Set(scholarships.map((s) => s.provider)));
    providers.forEach((provider) => {
        const option = document.createElement('option');
        option.value = provider;
        option.textContent = provider;
        select.appendChild(option);
    });
}

/**
 * Filters scholarships based on the search input and all four dropdown filters.
 * Updates the result count and renders matching rows or the empty state.
 */
function renderSearchResults() {
    const query = document.getElementById('search-input').value.trim().toLowerCase();
    const level = document.getElementById('filter-level').value;
    const field = document.getElementById('filter-field').value;
    const provider = document.getElementById('filter-provider').value;
    const deadlineFilter = document.getElementById('filter-deadline').value;

    const filtered = scholarships.filter((item) => {
        const matchesQuery =
            query === '' ||
            item.name.toLowerCase().includes(query) ||
            item.provider.toLowerCase().includes(query) ||
            item.fieldText.toLowerCase().includes(query) ||
            item.levelText.toLowerCase().includes(query);

        const matchesLevel = level === '' || item.levels.includes(level);
        const matchesField = field === '' || item.fields.includes(field) || item.fields.includes('Any');
        const matchesProvider = provider === '' || item.provider === provider;
        const matchesDeadline =
            deadlineFilter === '' ||
            (deadlineFilter === 'Check official page'
                ? !item.deadlineDate
                : Boolean(item.deadlineDate && item.deadlineDate.includes(deadlineFilter)));

        return matchesQuery && matchesLevel && matchesField && matchesProvider && matchesDeadline;
    });

    const list = document.getElementById('search-results-list');
    const emptyState = document.getElementById('search-empty-state');
    const countEl = document.getElementById('result-count');

    list.innerHTML = '';
    countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'result' : 'results'}`;

    if (filtered.length === 0) {
        emptyState.hidden = false;
    } else {
        emptyState.hidden = true;
        filtered.forEach((item) => list.appendChild(createScholarshipRow(item)));
    }
}

/**
 * Resets the search input and all filter dropdowns, then refreshes the results list.
 */
function clearAllFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-level').value = '';
    document.getElementById('filter-field').value = '';
    document.getElementById('filter-provider').value = '';
    document.getElementById('filter-deadline').value = '';
    renderSearchResults();
}

/**
 * Opens the Details view for a specific scholarship ID.
 * @param {number} id - Scholarship identifier.
 */
function openDetails(id) {
    currentDetailsId = id;
    renderDetailsView(id);
    window.location.hash = '#details';
}

/**
 * Populates the Scholarship Details view with data for the given scholarship ID.
 * @param {number} id - Scholarship identifier.
 */
function renderDetailsView(id) {
    const scholarship = scholarships.find((s) => s.id === id) || scholarships[0];
    currentDetailsId = scholarship.id;

    document.getElementById('details-title').textContent = scholarship.name;
    document.getElementById('details-provider').textContent = `Provider: ${scholarship.provider}`;
    document.getElementById('details-deadline').textContent = scholarship.deadline;
    document.getElementById('details-award').textContent = 'Full / Partial';
    document.getElementById('details-level').textContent = scholarship.levelText;
    document.getElementById('details-about').textContent = 'Add a short, verified description of the scholarship and its purpose.';

    const eligibilityList = document.getElementById('details-eligibility');
    eligibilityList.innerHTML = '';
    const eligibilityItems = Array.isArray(scholarship.eligibility)
        ? scholarship.eligibility
        : [scholarship.eligibility];
    eligibilityItems.forEach((rule) => {
        const li = document.createElement('li');
        li.textContent = rule;
        eligibilityList.appendChild(li);
    });

    const applyBtn = document.getElementById('details-apply-btn');
    applyBtn.href = scholarship.link;

    updateDetailsSaveButton();
}

/**
 * Updates the text and aria-pressed state of the Save Scholarship button on the Details view.
 */
function updateDetailsSaveButton() {
    const saveBtn = document.getElementById('details-save-btn');
    const isSaved = savedIds.includes(currentDetailsId);
    saveBtn.textContent = isSaved ? 'Saved' : 'Save Scholarship';
    saveBtn.setAttribute('aria-pressed', String(isSaved));
}

/**
 * Renders the Saved Scholarships view with saved items or the empty state.
 */
function renderSavedView() {
    const list = document.getElementById('saved-list');
    const emptyState = document.getElementById('saved-empty-state');
    const savedItems = scholarships.filter((item) => savedIds.includes(item.id));

    list.innerHTML = '';

    if (savedItems.length === 0) {
        emptyState.hidden = false;
    } else {
        emptyState.hidden = true;
        savedItems.forEach((item) => list.appendChild(createScholarshipRow(item)));
    }
}

/**
 * Placeholder function for future AI matching logic.
 * @param {Object} profile - User profile submitted from the AI Matcher form.
 * @returns {Array} Matching scholarship objects.
 */
function matchScholarships(profile) {
    // TODO: Implement real AI / rule-based scholarship matching logic using profile
    return [];
}

/**
 * Shows the active view based on the current URL hash and updates navigation highlight.
 */
function handleRouteChange() {
    const rawHash = window.location.hash.replace('#', '');
    const route = VALID_ROUTES.includes(rawHash) ? rawHash : 'home';

    VALID_ROUTES.forEach((name) => {
        const viewEl = document.getElementById(`view-${name}`);
        if (viewEl) {
            viewEl.hidden = name !== route;
        }
    });

    document.querySelectorAll('[data-route]').forEach((link) => {
        link.classList.toggle('active', link.dataset.route === route);
    });

    if (route === 'details') {
        renderDetailsView(currentDetailsId);
    } else if (route === 'saved') {
        renderSavedView();
    } else if (route === 'scholarships') {
        renderSearchResults();
    }

    // Close mobile menu after navigating
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    mobileMenu.hidden = true;
    hamburgerBtn.setAttribute('aria-expanded', 'false');

    window.scrollTo({ top: 0, behavior: 'auto' });
}

/**
 * Initializes all event listeners and performs initial page rendering.
 */
function initApp() {
    populateProviderFilter();
    renderPopularScholarships();
    updateSavedBadges();
    renderSearchResults();
    renderSavedView();
    renderDetailsView(currentDetailsId);

    // Hash routing
    window.addEventListener('hashchange', handleRouteChange);
    handleRouteChange();

    // Mobile menu toggle
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    hamburgerBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.hidden;
        mobileMenu.hidden = !isHidden;
        hamburgerBtn.setAttribute('aria-expanded', String(isHidden));
    });

    // Home search bar submits query to #scholarships
    document.getElementById('home-search-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const homeQuery = document.getElementById('home-search-input').value;
        document.getElementById('search-input').value = homeQuery;
        window.location.hash = '#scholarships';
        renderSearchResults();
    });

    // Search view form and live filters
    document.getElementById('search-page-form').addEventListener('submit', (e) => {
        e.preventDefault();
        renderSearchResults();
    });
    document.getElementById('search-input').addEventListener('input', renderSearchResults);
    document.getElementById('filter-level').addEventListener('change', renderSearchResults);
    document.getElementById('filter-field').addEventListener('change', renderSearchResults);
    document.getElementById('filter-provider').addEventListener('change', renderSearchResults);
    document.getElementById('filter-deadline').addEventListener('change', renderSearchResults);
    document.getElementById('clear-filters-btn').addEventListener('click', clearAllFilters);
    document.getElementById('empty-clear-filters-btn').addEventListener('click', clearAllFilters);

    // Details save button
    document.getElementById('details-save-btn').addEventListener('click', () => {
        toggleSaveScholarship(currentDetailsId);
    });

    // AI Matcher form validation & empty/results state
    document.getElementById('ai-matcher-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const cgpa = document.getElementById('matcher-cgpa').value.trim();
        const level = document.getElementById('matcher-level').value;
        const field = document.getElementById('matcher-field').value;
        const state = document.getElementById('matcher-state').value;
        const income = document.getElementById('matcher-income').value;
        const errorEl = document.getElementById('matcher-error');
        const statusEl = document.getElementById('matches-status');
        const resultsEl = document.getElementById('matches-results');

        if (!cgpa || !level || !field || !state || !income) {
            errorEl.textContent = 'Please complete all required fields.';
            errorEl.hidden = false;
            return;
        }

        errorEl.hidden = true;
        const matches = matchScholarships({ cgpa: Number(cgpa), level, field, state, income });
        resultsEl.innerHTML = '';

        if (matches.length === 0) {
            statusEl.textContent = 'Matching logic is not connected yet. Potential matches will appear here once implemented.';
        } else {
            statusEl.textContent = `Found ${matches.length} potential match(es).`;
            matches.forEach((m) => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `<h3 class="card-title">${m.name}</h3><p class="card-text">${m.provider}</p>`;
                resultsEl.appendChild(card);
            });
        }
    });

    // Provider Submission form validation & inline success message
    document.getElementById('provider-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const org = document.getElementById('prov-org').value.trim();
        const email = document.getElementById('prov-email').value.trim();
        const title = document.getElementById('prov-title').value.trim();
        const deadline = document.getElementById('prov-deadline').value;
        const desc = document.getElementById('prov-desc').value.trim();
        const errorEl = document.getElementById('provider-error');
        const successEl = document.getElementById('provider-success');

        if (!org || !email || !title || !deadline || !desc) {
            successEl.hidden = true;
            errorEl.textContent = 'Please fill in all required fields marked with *.';
            errorEl.hidden = false;
            return;
        }

        errorEl.hidden = true;
        successEl.textContent = 'Thank you. Your scholarship submission has been received for review.';
        successEl.hidden = false;
        e.target.reset();
    });

    // Login form validation & success message
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();
        const errorEl = document.getElementById('login-error');
        const successEl = document.getElementById('login-success');

        if (!email || !password) {
            successEl.hidden = true;
            errorEl.textContent = 'Please enter both your email address and password.';
            errorEl.hidden = false;
            return;
        }

        errorEl.hidden = true;
        successEl.textContent = 'Logged in successfully.';
        successEl.hidden = false;
    });

    // Sign Up link feedback (no backend)
    document.getElementById('signup-link').addEventListener('click', (e) => {
        e.preventDefault();
        const successEl = document.getElementById('login-success');
        const errorEl = document.getElementById('login-error');
        errorEl.hidden = true;
        successEl.textContent = 'Account registration is not included in this version.';
        successEl.hidden = false;
    });
}

document.addEventListener('DOMContentLoaded', initApp);