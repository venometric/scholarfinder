:root {
    --primary: #1E3A8A;
    --primary-hover: #1E40AF;
    --bg: #F8FAFC;
    --surface: #FFFFFF;
    --hero-bg: #EFF6FF;
    --accent-panel: #DBEAFE;
    --text: #0F172A;
    --text-muted: #64748B;
    --border: #E2E8F0;
    --radius-card: 12px;
    --radius-btn: 10px;
    --shadow-sm: 0 2px 6px rgba(15, 23, 42, 0.05);
    --shadow-md: 0 8px 20px rgba(30, 58, 138, 0.08);
    --success-bg: #ECFDF5;
    --success-text: #065F46;
    --error-bg: #FEF2F2;
    --error-text: #991B1B;
}

*,
*::before,
*::after {
    box-sizing: border-box;
}

html,
body {
    margin: 0;
    padding: 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    background-color: var(--bg);
    color: var(--text);
    line-height: 1.5;
    overflow-x: hidden;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

main {
    flex: 1;
}

img,
svg {
    display: block;
}

a {
    color: var(--primary);
    text-decoration: none;
}

a:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
    outline: 3px solid var(--primary-hover);
    outline-offset: 2px;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

.container {
    width: 100%;
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 20px;
}

.view {
    padding: 36px 0 64px;
}

/* Navbar */
.navbar {
    position: sticky;
    top: 0;
    z-index: 100;
    background-color: var(--surface);
    border-bottom: 1px solid var(--border);
}

.navbar-inner {
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.logo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--primary);
    font-weight: 700;
    font-size: 1.15rem;
}

.logo-icon {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: var(--primary);
    color: #FFFFFF;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 32px;
}

.nav-link {
    color: var(--text-muted);
    font-size: 0.95rem;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 2px;
    transition: color 0.15s ease;
}

.nav-link:hover,
.nav-link.active {
    color: var(--primary);
}

.nav-link.active {
    font-weight: 700;
}

.nav-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 20px;
    height: 20px;
    padding: 0 6px;
    border-radius: 999px;
    background-color: var(--accent-panel);
    color: var(--primary);
    font-size: 0.75rem;
    font-weight: 700;
}

.nav-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

.hamburger-btn {
    display: none;
    background: transparent;
    border: 1px solid var(--border);
    border-radius: var(--radius-btn);
    color: var(--primary);
    width: 44px;
    height: 44px;
    align-items: center;
    justify-content: center;
    cursor: pointer;
}

.mobile-menu {
    background-color: var(--surface);
    border-top: 1px solid var(--border);
    padding: 12px 20px 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.mobile-menu[hidden] {
    display: none;
}

.mobile-nav-link {
    padding: 10px 8px;
    color: var(--text-muted);
    font-weight: 500;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.mobile-nav-link.active {
    color: var(--primary);
    background-color: var(--hero-bg);
    font-weight: 700;
}

.mobile-login-btn {
    margin-top: 6px;
    width: 100%;
}

/* Buttons */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 10px 22px;
    border-radius: var(--radius-btn);
    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid transparent;
    transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    text-align: center;
}

.btn-primary {
    background-color: var(--primary);
    color: #FFFFFF;
}

.btn-primary:hover {
    background-color: var(--primary-hover);
}

.btn-secondary {
    background-color: var(--surface);
    color: var(--primary);
    border-color: var(--primary);
}

.btn-secondary:hover {
    background-color: var(--hero-bg);
}

.btn-sm {
    padding: 8px 16px;
    font-size: 0.875rem;
}

.btn-full {
    width: 100%;
}

/* Cards & Typography */
.card {
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-card);
    box-shadow: var(--shadow-sm);
    padding: 24px;
}

.page-header {
    margin-bottom: 24px;
}

.page-title {
    margin: 0 0 8px;
    color: var(--primary);
    font-size: 2rem;
    font-weight: 800;
    line-height: 1.2;
}

.page-subtitle {
    margin: 0;
    color: var(--text-muted);
    font-size: 1rem;
}

.section-heading {
    margin: 0 0 18px;
    color: var(--primary);
    font-size: 1.35rem;
    font-weight: 700;
}

.card-section-title {
    margin: 0 0 18px;
    color: var(--primary);
    font-size: 1.2rem;
    font-weight: 700;
}

.card-title {
    margin: 0 0 8px;
    color: var(--primary);
    font-size: 1.05rem;
    font-weight: 700;
}

.card-text {
    margin: 0;
    color: var(--text-muted);
    font-size: 0.92rem;
}

.grid-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
}

/* Home View */
.hero-wrapper {
    position: relative;
    margin-bottom: 64px;
}

.hero-panel {
    background-color: var(--hero-bg);
    border-radius: 16px;
    padding: 48px 48px 72px;
    display: grid;
    grid-template-columns: 1.3fr 0.7fr;
    gap: 32px;
    align-items: center;
}

.hero-title {
    margin: 0 0 16px;
    color: var(--primary);
    font-size: 2.5rem;
    font-weight: 800;
    line-height: 1.15;
}

.hero-subtitle {
    margin: 0 0 24px;
    color: var(--text);
    font-size: 1.05rem;
    max-width: 440px;
}

.hero-illustration {
    background-color: var(--accent-panel);
    border-radius: 16px;
    min-height: 220px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
    text-align: center;
}

.hero-illustration-title {
    color: var(--primary);
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    margin-bottom: 6px;
}

.hero-illustration-sub {
    color: var(--primary);
    font-size: 0.95rem;
    font-weight: 600;
}

.hero-search-bar {
    position: relative;
    z-index: 2;
    max-width: 760px;
    margin: -34px auto 0;
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-card);
    box-shadow: var(--shadow-md);
    padding: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.search-bar-card {
    background-color: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-card);
    box-shadow: var(--shadow-sm);
    padding: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
}

.search-input-wrap {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 12px;
    min-width: 0;
}

.search-icon {
    color: var(--text-muted);
    flex-shrink: 0;
}

.search-input {
    width: 100%;
    min-width: 0;
    border: none;
    background: transparent;
    font-family: inherit;
    font-size: 0.95rem;
    color: var(--text);
    padding: 10px 0;
}

.search-input::placeholder {
    color: var(--text-muted);
}

.search-submit-btn {
    padding-left: 28px;
    padding-right: 28px;
    flex-shrink: 0;
}

.home-section {
    margin-top: 44px;
}

.popular-card {
    cursor: pointer;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
    text-align: left;
    display: block;
    width: 100%;
}

.popular-card:hover {
    border-color: var(--primary);
    box-shadow: var(--shadow-md);
}

/* Search & Saved Rows */
.filters-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 24px;
}

.filter-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.results-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
    flex-wrap: wrap;
}

.results-count {
    margin: 0;
    color: var(--primary);
    font-weight: 700;
    font-size: 1rem;
}

.results-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.result-row {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 20px;
}

.row-thumb {
    width: 72px;
    height: 72px;
    border-radius: 10px;
    background-color: var(--accent-panel);
    flex-shrink: 0;
}

.row-info {
    flex: 1;
    min-width: 0;
}

.row-title {
    margin: 0 0 4px;
    color: var(--primary);
    font-size: 1.08rem;
    font-weight: 700;
}

.row-provider {
    margin: 0 0 6px;
    color: var(--text-muted);
    font-size: 0.9rem;
}

.row-deadline {
    margin: 0;
    color: var(--text);
    font-size: 0.875rem;
    font-weight: 600;
}

.row-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
}

.bookmark-btn {
    width: 44px;
    height: 44px;
    padding: 0;
    border-radius: var(--radius-btn);
    background-color: var(--surface);
    border: 1px solid var(--border);
    color: var(--text-muted);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
}

.bookmark-btn:hover {
    border-color: var(--primary);
    color: var(--primary);
}

.bookmark-btn.saved {
    color: var(--primary);
    border-color: var(--primary);
    background-color: var(--hero-bg);
}

.empty-state {
    text-align: center;
    padding: 48px 24px;
}

.empty-state-text {
    margin: 0 0 18px;
    color: var(--text-muted);
    font-size: 1rem;
}

/* Details View */
.back-link {
    display: inline-block;
    margin-bottom: 20px;
    color: var(--primary);
    font-weight: 600;
    font-size: 0.95rem;
}

.details-cover {
    background-color: var(--accent-panel);
    border-radius: 14px;
    padding: 48px 32px;
    margin-bottom: 28px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.details-cover-title {
    color: var(--primary);
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: 0.02em;
}

.details-cover-sub {
    color: var(--text-muted);
    font-size: 0.9rem;
}

.details-header {
    margin-bottom: 24px;
}

.details-provider {
    margin: 0;
    color: var(--text-muted);
    font-size: 1rem;
}

.details-meta-grid {
    margin-bottom: 32px;
}

.meta-box {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 20px;
}

.meta-label {
    color: var(--text-muted);
    font-size: 0.85rem;
    font-weight: 500;
}

.meta-value {
    color: var(--primary);
    font-size: 1.15rem;
    font-weight: 700;
}

.details-section {
    margin-bottom: 28px;
}

.details-body {
    margin: 0;
    color: var(--text);
    font-size: 0.98rem;
}

.eligibility-list {
    margin: 0;
    padding-left: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.eligibility-list li {
    color: var(--text);
    font-size: 0.95rem;
    display: flex;
    align-items: flex-start;
    gap: 8px;
}

.eligibility-list li::before {
    content: "\2713";
    color: var(--primary);
    font-weight: 700;
}

.details-actions {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
}

/* Forms */
.form-card {
    padding: 28px;
}

.form-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
    margin-bottom: 18px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 18px;
}

.form-grid-2 .form-group {
    margin-bottom: 0;
}

.form-label {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text);
}

.form-control {
    width: 100%;
    min-height: 44px;
    padding: 10px 14px;
    border: 1px solid var(--border);
    border-radius: 8px;
    font-family: inherit;
    font-size: 0.95rem;
    color: var(--text);
    background-color: var(--surface);
}

.form-control::placeholder {
    color: var(--text-muted);
}

textarea.form-control {
    resize: vertical;
    min-height: 120px;
}

.form-message {
    margin: 0 0 16px;
    padding: 12px 14px;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 500;
}

.form-error {
    background-color: var(--error-bg);
    color: var(--error-text);
}

.form-success {
    background-color: var(--success-bg);
    color: var(--success-text);
}

/* AI Matcher View */
.matcher-layout {
    display: grid;
    grid-template-columns: 1.45fr 0.85fr;
    gap: 24px;
    align-items: start;
}

.matches-panel {
    background-color: var(--hero-bg);
    border-radius: var(--radius-card);
    padding: 24px;
    border: 1px solid var(--accent-panel);
}

.matches-status {
    margin: 0 0 16px;
    color: var(--text-muted);
    font-size: 0.92rem;
}

.matches-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

/* Login View */
.login-container {
    display: flex;
    justify-content: center;
    padding-top: 24px;
    padding-bottom: 24px;
}

.login-card {
    width: 100%;
    max-width: 440px;
    padding: 36px 32px;
}

.login-logo-box {
    width: 72px;
    height: 72px;
    margin: 0 auto 20px;
    border-radius: 16px;
    background-color: var(--hero-bg);
    color: var(--primary);
    font-size: 1.5rem;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
}

.login-title {
    margin: 0 0 6px;
    text-align: center;
    color: var(--primary);
    font-size: 1.75rem;
    font-weight: 800;
}

.login-subtitle {
    margin: 0 0 24px;
    text-align: center;
    color: var(--text-muted);
    font-size: 0.95rem;
}

.login-signup-link {
    margin: 18px 0 12px;
    text-align: center;
    font-size: 0.9rem;
    font-weight: 600;
}

.login-note {
    margin: 0;
    text-align: center;
    color: var(--text-muted);
    font-size: 0.78rem;
}

/* Footer */
.footer {
    background-color: var(--surface);
    border-top: 1px solid var(--border);
    padding: 20px 0;
}

.footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
}

.footer-copy {
    margin: 0;
    color: var(--text-muted);
    font-size: 0.9rem;
}

.footer-link {
    color: var(--primary);
    font-weight: 600;
    font-size: 0.9rem;
}

.footer-link:hover {
    text-decoration: underline;
}

/* Tablet Breakpoint (1024px) */
@media (max-width: 1024px) {
    .hero-panel {
        grid-template-columns: 1fr;
        padding: 36px 28px 64px;
    }

    .filters-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .matcher-layout {
        grid-template-columns: 1fr;
    }
}

/* Mobile Breakpoint (768px) */
@media (max-width: 768px) {
    .nav-links,
    .nav-login-btn {
        display: none;
    }

    .hamburger-btn {
        display: inline-flex;
    }

    .grid-3,
    .form-grid-2,
    .filters-grid {
        grid-template-columns: 1fr;
    }

    .hero-title {
        font-size: 1.9rem;
    }

    .hero-search-bar,
    .search-bar-card {
        flex-direction: column;
        align-items: stretch;
    }

    .search-submit-btn {
        width: 100%;
    }

    .result-row {
        flex-direction: column;
        align-items: flex-start;
    }

    .row-actions {
        width: 100%;
        justify-content: flex-start;
    }

    .row-actions .btn {
        flex: 1;
    }

    .details-actions {
        flex-direction: column;
        align-items: stretch;
    }

    .login-card {
        padding: 28px 20px;
    }
}