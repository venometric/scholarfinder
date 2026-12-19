// PLACEHOLDER DATA – will be replaced with the real scholarships.json
const scholarships = [
    {
        id: 'ums-scholarship',
        name: 'UMS Scholarship (Undergraduate)',
        provider: 'Universiti Malaysia Sabah',
        levelText: "Bachelor's Degree",
        fieldText: 'All Fields',
        eligibility: [
            'Citizenship and academic requirements (verify with provider)',
            'Field of study and institution requirements (verify with provider)'
        ],
        deadline: '31 Dec 2026',
        link: 'https://www.ums.edu.my/',
        levels: ['Undergraduate'],
        fields: ['All Fields']
    },
    {
        id: 'mara-scholarship',
        name: 'MARA Scholarship',
        provider: 'Majlis Amanah Rakyat',
        levelText: 'Undergraduate',
        fieldText: 'Engineering, Science, Business',
        eligibility: [
            'Citizenship and academic requirements (verify with provider)',
            'Field of study and institution requirements (verify with provider)'
        ],
        deadline: '15 Jan 2027',
        link: 'https://www.mara.gov.my/',
        levels: ['Undergraduate'],
        fields: ['Engineering', 'Science', 'Business']
    },
    {
        id: 'jpa-scholarship',
        name: 'JPA Scholarship (Postgraduate)',
        provider: 'Jabatan Perkhidmatan Awam',
        levelText: 'Postgraduate',
        fieldText: 'Engineering, Science',
        eligibility: [
            'Citizenship and academic requirements (verify with provider)',
            'Field of study and institution requirements (verify with provider)'
        ],
        deadline: '28 Feb 2027',
        link: 'https://esilav2.jpa.gov.my/',
        levels: ['Postgraduate'],
        fields: ['Engineering', 'Science']
    }
];

const STORAGE_KEY = 'scholarfinder_saved_ids';
const VALID_ROUTES = ['home', 'scholarships', 'details', 'ai-matcher', 'saved', 'provider', 'login'];

let currentDetailsId = scholarships[0].id;
let savedIds = loadSavedIds();

/**
 * Loads saved scholarship IDs from localStorage safely inside try/catch.
 * @returns {string[]} Array of saved scholarship IDs.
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
 * @param {string} id - Scholarship identifier.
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

    scholarships.forEach((item) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'card popular-card';
        card.addEventListener('click', () => openDetails(item.id));

        const title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = item.name.replace(' (Undergraduate)', '').replace(' (Postgraduate)', '');

        const level = document.createElement('p');
        level.className = 'card-text';
        level.textContent = item.levels[0] || item.levelText;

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
    const deadlineYear = document.getElementById('filter-deadline').value;

    const filtered = scholarships.filter((item) => {
        const matchesQuery =
            query === '' ||
            item.name.toLowerCase().includes(query) ||
            item.provider.toLowerCase().includes(query) ||
            item.fieldText.toLowerCase().includes(query) ||
            item.levelText.toLowerCase().includes(query);

        const matchesLevel = level === '' || item.levels.includes(level);
        const matchesField = field === '' || item.fields.includes(field) || item.fields.includes('All Fields');
        const matchesProvider = provider === '' || item.provider === provider;
        const matchesDeadline = deadlineYear === '' || item.deadline.includes(deadlineYear);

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
 * @param {string} id - Scholarship identifier.
 */
function openDetails(id) {
    currentDetailsId = id;
    renderDetailsView(id);
    window.location.hash = '#details';
}

/**
 * Populates the Scholarship Details view with data for the given scholarship ID.
 * @param {string} id - Scholarship identifier.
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
    scholarship.eligibility.forEach((rule) => {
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