/* =========================================================
   SCHOOL OS 3.0
   Main stylesheet
   Vanilla CSS · Responsive · iOS-first
   ========================================================= */

/* -------------------- 1. RESET -------------------- */

* {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
}

html {
    min-height: 100%;
    scroll-behavior: smooth;
    overscroll-behavior-y: contain;
}

body {
    margin: 0;
    min-height: 100vh;
    min-height: 100dvh;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display",
        "SF Pro Text", "Segoe UI", sans-serif;
    font-size: 15px;
    line-height: 1.45;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    overflow-x: hidden;
    transition:
        background-color 0.35s ease,
        color 0.35s ease;
}

button,
input,
select,
textarea {
    font: inherit;
}

button {
    color: inherit;
    cursor: pointer;
}

button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
}

button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

img,
svg {
    max-width: 100%;
}

.hidden {
    display: none !important;
}

/* -------------------- 2. THEMES -------------------- */

:root {
    color-scheme: dark;

    --accent: #8da8ff;
    --accent-rgb: 141, 168, 255;

    --background: #17191e;
    --background-secondary: #1d2026;
    --surface: #242830;
    --surface-raised: #2b303a;
    --surface-soft: #20242b;

    --text: #f1f2f5;
    --text-secondary: #a4a9b4;
    --text-muted: #777e8b;

    --border: rgba(255, 255, 255, 0.075);
    --divider: rgba(255, 255, 255, 0.08);

    --shadow-dark: rgba(0, 0, 0, 0.42);
    --shadow-light: rgba(255, 255, 255, 0.055);

    --success: #72c99b;
    --warning: #e8b86c;
    --danger: #e77d83;
    --info: #83a9ef;

    --radius-xs: 10px;
    --radius-sm: 14px;
    --radius-md: 19px;
    --radius-lg: 25px;
    --radius-xl: 31px;
    --radius-pill: 999px;

    --shadow-raised:
        7px 7px 17px var(--shadow-dark),
        -5px -5px 15px var(--shadow-light);

    --shadow-inset:
        inset 3px 3px 7px var(--shadow-dark),
        inset -3px -3px 7px var(--shadow-light);

    --shadow-soft:
        0 8px 24px rgba(0, 0, 0, 0.13);

    --topbar-height: 64px;
    --nav-height: 78px;
    --content-width: 760px;

    --safe-top: env(safe-area-inset-top, 0px);
    --safe-bottom: env(safe-area-inset-bottom, 0px);
}

body[data-theme="graphite"],
[data-theme="graphite"] {
    color-scheme: dark;

    --background: #17191e;
    --background-secondary: #1d2026;
    --surface: #242830;
    --surface-raised: #2b303a;
    --surface-soft: #20242b;

    --text: #f1f2f5;
    --text-secondary: #a4a9b4;
    --text-muted: #777e8b;

    --border: rgba(255, 255, 255, 0.075);
    --divider: rgba(255, 255, 255, 0.08);

    --shadow-dark: rgba(0, 0, 0, 0.42);
    --shadow-light: rgba(255, 255, 255, 0.055);
}

body[data-theme="silver"],
[data-theme="silver"] {
    color-scheme: light;

    --background: #e8eaf0;
    --background-secondary: #e1e4eb;
    --surface: #e8eaf0;
    --surface-raised: #f0f2f7;
    --surface-soft: #e2e5ec;

    --text: #242832;
    --text-secondary: #666d7b;
    --text-muted: #9299a5;

    --border: rgba(30, 40, 60, 0.08);
    --divider: rgba(30, 40, 60, 0.09);

    --shadow-dark: rgba(145, 151, 165, 0.38);
    --shadow-light: rgba(255, 255, 255, 0.95);

    --shadow-soft: 0 8px 24px rgba(50, 60, 80, 0.08);
}

body[data-theme="dark-blue"],
[data-theme="dark-blue"] {
    color-scheme: dark;

    --background: #101827;
    --background-secondary: #142033;
    --surface: #1a2940;
    --surface-raised: #22334e;
    --surface-soft: #17253a;

    --text: #edf3ff;
    --text-secondary: #a6b7d1;
    --text-muted: #7589a8;

    --border: rgba(190, 215, 255, 0.09);
    --divider: rgba(190, 215, 255, 0.09);

    --shadow-dark: rgba(0, 0, 0, 0.42);
    --shadow-light: rgba(180, 205, 255, 0.06);
}

/* -------------------- 3. GLOBAL LAYOUT -------------------- */

body {
    background: var(--background);
    color: var(--text);
}

#app,
.app,
.app-container {
    min-height: 100vh;
    min-height: 100dvh;
}

main,
.main-content,
.page-content {
    width: 100%;
    max-width: var(--content-width);
    margin-inline: auto;
    padding:
        16px
        18px
        calc(var(--nav-height) + var(--safe-bottom) + 28px);
}

.page {
    animation: page-enter 0.32s ease both;
}

.page-header {
    margin: 8px 0 22px;
}

.page-title {
    margin: 0;
    font-size: clamp(25px, 6vw, 32px);
    font-weight: 750;
    letter-spacing: -0.8px;
}

.page-subtitle {
    margin-top: 5px;
    color: var(--text-secondary);
    font-size: 14px;
}

.section {
    margin-top: 25px;
}

.section-title {
    margin: 0 0 13px;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.25px;
}

.muted {
    color: var(--text-secondary);
}

.small-text {
    font-size: 12px;
    color: var(--text-muted);
}

/* -------------------- 4. TOP BAR -------------------- */

.topbar {
    position: sticky;
    top: 0;
    z-index: 50;

    display: flex;
    align-items: center;
    justify-content: space-between;

    min-height: calc(var(--topbar-height) + var(--safe-top));
    padding:
        calc(var(--safe-top) + 7px)
        18px
        7px;

    background: color-mix(in srgb, var(--background) 88%, transparent);
    backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);

    border-bottom: 1px solid var(--border);
}

.topbar-left,
.topbar-right {
    display: flex;
    align-items: center;
    gap: 11px;
}

.topbar-title {
    font-size: 17px;
    font-weight: 750;
    letter-spacing: -0.35px;
}

.icon-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    width: 43px;
    height: 43px;
    flex: 0 0 auto;

    padding: 0;
    border: 1px solid var(--border);
    border-radius: 15px;

    color: var(--text);
    background: var(--surface);

    box-shadow: var(--shadow-raised);

    transition:
        transform 0.18s ease,
        background 0.25s ease,
        box-shadow 0.25s ease;
}

.icon-button:active {
    transform: scale(0.93);
    box-shadow: var(--shadow-inset);
}

.icon-button svg {
    width: 20px;
    height: 20px;
}

.notification-button {
    position: relative;
}

.notification-dot {
    position: absolute;
    top: 8px;
    right: 8px;

    width: 8px;
    height: 8px;

    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 0 3px var(--surface);
}

.avatar {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 42px;
    height: 42px;
    overflow: hidden;

    border-radius: 15px;
    background: var(--surface-raised);
    color: var(--text);

    box-shadow: var(--shadow-raised);

    font-weight: 750;
}

.avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* -------------------- 5. NEUMORPHIC CARDS -------------------- */

.card {
    padding: 17px;
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.card-soft {
    background: var(--surface-soft);
    box-shadow: var(--shadow-inset);
}

.card + .card {
    margin-top: 13px;
}

.card-title {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
}

.card-description {
    margin-top: 5px;
    color: var(--text-secondary);
    font-size: 13px;
}

.card:active {
    transition: transform 0.16s ease;
}

/* -------------------- 6. BUTTONS -------------------- */

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    min-height: 47px;
    padding: 0 19px;

    border: 1px solid var(--border);
    border-radius: 16px;

    color: var(--text);
    background: var(--surface);
    box-shadow: var(--shadow-raised);

    font-size: 14px;
    font-weight: 700;

    transition:
        transform 0.18s ease,
        filter 0.2s ease,
        box-shadow 0.2s ease;
}

.btn:active {
    transform: scale(0.97);
    box-shadow: var(--shadow-inset);
}

.btn-primary {
    color: #fff;
    background: var(--accent);
    border-color: transparent;
    box-shadow:
        0 7px 18px rgba(var(--accent-rgb), 0.25),
        inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

.btn-secondary {
    background: var(--surface-raised);
}

.btn-danger {
    color: var(--danger);
}

.btn-block {
    width: 100%;
}

.btn-small {
    min-height: 37px;
    padding-inline: 13px;
    border-radius: 12px;
    font-size: 12px;
}

/* -------------------- 7. BOTTOM NAVIGATION -------------------- */

.bottom-nav {
    position: fixed;
    z-index: 100;

    left: 50%;
    bottom: calc(12px + var(--safe-bottom));
    transform: translateX(-50%);

    display: grid;
    grid-template-columns: repeat(4, 1fr);
    align-items: center;

    width: min(440px, calc(100% - 28px));
    height: var(--nav-height);

    padding: 7px;

    border: 1px solid var(--border);
    border-radius: 25px;

    background: color-mix(in srgb, var(--surface) 91%, transparent);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);

    box-shadow:
        0 12px 32px rgba(0, 0, 0, 0.22),
        inset 0 1px 0 var(--shadow-light);
}

.nav-indicator {
    position: absolute;
    top: 7px;
    left: 7px;

    width: calc((100% - 14px) / 4);
    height: calc(100% - 14px);

    border-radius: 19px;
    background: var(--surface-raised);

    box-shadow:
        var(--shadow-raised),
        inset 0 1px 0 var(--shadow-light);

    transform: translateX(calc(var(--active-index, 0) * 100%));

    transition:
        transform 0.42s cubic-bezier(0.22, 1, 0.36, 1),
        background 0.3s ease;

    pointer-events: none;
}

.nav-item {
    position: relative;
    z-index: 1;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    height: 100%;
    min-width: 0;

    padding: 4px 2px;
    border: 0;
    border-radius: 17px;

    color: var(--text-muted);
    background: transparent;

    font-size: 10px;
    font-weight: 650;

    transition: color 0.25s ease;
}

.nav-item svg {
    width: 21px;
    height: 21px;
    stroke-width: 1.8;
}

.nav-item.active {
    color: var(--accent);
}

.nav-item.active svg {
    stroke-width: 2.3;
}

/* -------------------- 8. CALENDAR -------------------- */

.calendar {
    padding: 16px;
    border-radius: var(--radius-xl);
    background: var(--surface);
    box-shadow: var(--shadow-raised);
    border: 1px solid var(--border);
}

.calendar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 15px;
}

.calendar-month {
    font-size: 17px;
    font-weight: 750;
}

.calendar-controls {
    display: flex;
    gap: 8px;
}

.calendar-days {
    position: relative;

    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 5px;
}

.calendar-day {
    position: relative;
    z-index: 1;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    min-width: 0;
    min-height: 64px;

    padding: 8px 2px;

    border: 0;
    border-radius: 17px;

    color: var(--text-secondary);
    background: transparent;

    transition: color 0.25s ease;
}

.calendar-day.active {
    color: var(--accent);
}

.calendar-day-name {
    font-size: 11px;
    font-weight: 650;
    text-align: center;
}

.calendar-day-number {
    font-size: 19px;
    font-weight: 800;
    line-height: 1;
}

.calendar-day-date {
    font-size: 10px;
    color: var(--text-muted);
}

.calendar-day-indicator {
    position: absolute;
    inset: 0;
    z-index: -1;

    border-radius: 17px;
    background: var(--surface-raised);
    box-shadow: var(--shadow-raised);

    opacity: 0;
    transform: scale(0.88);

    transition:
        transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
        opacity 0.25s ease;
}

.calendar-day.active .calendar-day-indicator {
    opacity: 1;
    transform: scale(1);
}

/* Режим с названиями дней недели без чисел */

.calendar.mode-weekdays .calendar-day-number,
.calendar.mode-weekdays .calendar-day-date {
    display: none;
}

.calendar.mode-weekdays .calendar-day {
    min-height: 55px;
}

.calendar.mode-weekdays .calendar-day-name {
    font-size: 12px;
}

/* Режим с числом даты и названием дня */

.calendar.mode-dates .calendar-day-name {
    order: 2;
    font-size: 10px;
}

.calendar.mode-dates .calendar-day-number {
    order: 1;
}

/* -------------------- 9. LESSONS -------------------- */

.lessons-list {
    display: flex;
    flex-direction: column;
    gap: 11px;
}

.lesson-card {
    position: relative;

    display: flex;
    align-items: center;
    gap: 13px;

    min-height: 75px;
    padding: 13px 15px;

    border: 1px solid var(--border);
    border-radius: 21px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);

    transition:
        transform 0.2s ease,
        border-color 0.2s ease,
        background 0.25s ease;
}

.lesson-card:active {
    transform: scale(0.985);
}

.lesson-number {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 34px;
    height: 34px;
    flex: 0 0 auto;

    border-radius: 12px;

    color: var(--text-secondary);
    background: var(--surface-soft);
    box-shadow: var(--shadow-inset);

    font-size: 12px;
    font-weight: 750;
}

.lesson-info {
    flex: 1;
    min-width: 0;
}

.lesson-name {
    overflow: hidden;
    text-overflow: ellipsis;

    font-size: 14px;
    font-weight: 700;
}

.lesson-meta {
    margin-top: 4px;
    color: var(--text-muted);
    font-size: 11px;
}

.lesson-arrow {
    flex: 0 0 auto;
    color: var(--text-muted);
}

.lesson-card.completed {
    opacity: 0.62;
}

.lesson-card.current {
    border-color: rgba(var(--accent-rgb), 0.55);
}

.lesson-card.current .lesson-number {
    color: var(--accent);
}

/* -------------------- 10. GRADES -------------------- */

.grade-list {
    display: flex;
    flex-direction: column;
    gap: 9px;
}

.grade-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;

    padding: 13px 15px;

    border: 1px solid var(--border);
    border-radius: 17px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.grade-subject {
    min-width: 0;
    font-size: 13px;
    font-weight: 700;
}

.grade-date {
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 11px;
}

.grade-value {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 39px;
    height: 39px;
    flex: 0 0 auto;

    border-radius: 13px;

    background: var(--surface-raised);
    box-shadow: var(--shadow-raised);

    font-size: 17px;
    font-weight: 850;
}

.grade-value.grade-5 {
    color: var(--success);
}

.grade-value.grade-4 {
    color: #9bcf9a;
}

.grade-value.grade-3 {
    color: var(--warning);
}

.grade-value.grade-2 {
    color: var(--danger);
}

/* -------------------- 11. ANALYTICS -------------------- */

.analytics-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
}

.stat-card {
    min-width: 0;
    padding: 16px;

    border: 1px solid var(--border);
    border-radius: 21px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.stat-label {
    color: var(--text-secondary);
    font-size: 12px;
}

.stat-value {
    margin-top: 7px;
    font-size: 27px;
    font-weight: 850;
    letter-spacing: -0.8px;
}

.stat-caption {
    margin-top: 4px;
    color: var(--text-muted);
    font-size: 11px;
}

.gauge-container {
    position: relative;
    width: 100%;
    max-width: 270px;
    margin: 12px auto 0;
}

.gauge {
    display: block;
    width: 100%;
    overflow: visible;
}

.gauge-track {
    fill: none;
    stroke: var(--surface-raised);
    stroke-width: 13;
    stroke-linecap: round;
}

.gauge-progress {
    fill: none;
    stroke: var(--accent);
    stroke-width: 13;
    stroke-linecap: round;

    stroke-dasharray: 283;
    stroke-dashoffset: 283;

    transition:
        stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1),
        stroke 0.4s ease;
}

.gauge-value {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 5px;

    text-align: center;

    font-size: 32px;
    font-weight: 850;
    letter-spacing: -1px;
}

.gauge-caption {
    display: block;
    margin-top: 4px;
    color: var(--text-secondary);
    font-size: 12px;
    font-weight: 500;
}

.period-selector {
    display: flex;
    align-items: center;
    gap: 5px;

    padding: 5px;

    border-radius: 16px;
    background: var(--surface-soft);
    box-shadow: var(--shadow-inset);
}

.period-option {
    flex: 1;
    min-height: 35px;

    padding: 5px 8px;

    border: 0;
    border-radius: 12px;

    color: var(--text-secondary);
    background: transparent;

    font-size: 11px;
    font-weight: 700;
}

.period-option.active {
    color: var(--text);
    background: var(--surface-raised);
    box-shadow: var(--shadow-raised);
}

.subject-analytics-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;

    padding: 13px 0;
    border-bottom: 1px solid var(--divider);
}

.subject-analytics-row:last-child {
    border-bottom: 0;
}

.subject-average {
    font-weight: 800;
}

/* -------------------- 12. CHARTS -------------------- */

.chart-container {
    width: 100%;
    min-height: 170px;
    padding: 12px 0;
}

.chart-container canvas,
.chart-container svg {
    display: block;
    width: 100%;
    max-width: 100%;
}

.chart-labels {
    display: flex;
    justify-content: space-between;
    gap: 5px;

    margin-top: 8px;

    color: var(--text-muted);
    font-size: 10px;
}

/* -------------------- 13. HOMEWORK -------------------- */

.homework-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.homework-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;

    padding: 14px;

    border: 1px solid var(--border);
    border-radius: 18px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.homework-checkbox {
    appearance: none;
    -webkit-appearance: none;

    width: 23px;
    height: 23px;
    flex: 0 0 auto;

    margin: 1px 0 0;

    border: 2px solid var(--text-muted);
    border-radius: 8px;

    background: var(--surface-soft);

    cursor: pointer;

    transition:
        background 0.2s ease,
        border-color 0.2s ease,
        transform 0.2s ease;
}

.homework-checkbox:checked {
    border-color: var(--accent);
    background: var(--accent);
}

.homework-checkbox:checked::after {
    content: "✓";
    display: block;

    color: #fff;
    text-align: center;

    font-size: 14px;
    font-weight: 900;
    line-height: 19px;
}

.homework-content {
    flex: 1;
    min-width: 0;
}

.homework-title {
    font-size: 13px;
    font-weight: 700;
}

.homework-meta {
    margin-top: 4px;
    color: var(--text-muted);
    font-size: 11px;
}

.homework-item.completed .homework-title {
    color: var(--text-muted);
    text-decoration: line-through;
}

/* -------------------- 14. XP AND LEVEL -------------------- */

.level-card {
    padding: 20px;

    border: 1px solid var(--border);
    border-radius: 25px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.level-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.level-number {
    font-size: 27px;
    font-weight: 850;
}

.xp-value {
    color: var(--accent);
    font-size: 13px;
    font-weight: 750;
}

.progress-track {
    width: 100%;
    height: 10px;
    overflow: hidden;

    margin-top: 15px;

    border-radius: var(--radius-pill);
    background: var(--surface-soft);
    box-shadow: var(--shadow-inset);
}

.progress-fill {
    width: var(--progress, 0%);
    height: 100%;

    border-radius: inherit;
    background: var(--accent);

    transition: width 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

/* -------------------- 15. ACHIEVEMENTS -------------------- */

.achievement-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 11px;
}

.achievement-card {
    min-width: 0;
    padding: 15px;

    border: 1px solid var(--border);
    border-radius: 20px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.achievement-icon {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 45px;
    height: 45px;

    margin-bottom: 12px;

    border-radius: 15px;
    background: var(--surface-raised);
    box-shadow: var(--shadow-raised);

    font-size: 22px;
}

.achievement-name {
    font-size: 13px;
    font-weight: 750;
}

.achievement-description {
    margin-top: 5px;
    color: var(--text-secondary);
    font-size: 11px;
}

.achievement-rarity {
    display: inline-flex;
    margin-top: 10px;
    padding: 4px 8px;

    border-radius: 8px;

    color: var(--text-secondary);
    background: var(--surface-soft);

    font-size: 10px;
    font-weight: 700;
}

.achievement-card.locked {
    opacity: 0.55;
}

.achievement-card.secret.locked .achievement-description {
    filter: blur(4px);
    user-select: none;
}

/* -------------------- 16. PROFILE -------------------- */

.profile-header {
    display: flex;
    flex-direction: column;
    align-items: center;

    padding: 23px 18px;

    border: 1px solid var(--border);
    border-radius: 25px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.profile-avatar {
    width: 92px;
    height: 92px;
    overflow: hidden;

    border: 3px solid var(--surface-raised);
    border-radius: 30px;

    background: var(--surface-soft);
    box-shadow: var(--shadow-raised);
}

.profile-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.profile-name {
    margin-top: 14px;
    font-size: 21px;
    font-weight: 800;
}

.profile-class {
    margin-top: 4px;
    color: var(--text-secondary);
    font-size: 13px;
}

/* -------------------- 17. FORMS -------------------- */

.form-group {
    display: flex;
    flex-direction: column;
    gap: 7px;

    margin-bottom: 15px;
}

.form-label {
    color: var(--text-secondary);
    font-size: 12px;
    font-weight: 700;
}

.form-input,
.form-select,
.form-textarea {
    width: 100%;
    min-height: 48px;

    padding: 12px 14px;

    border: 1px solid var(--border);
    border-radius: 15px;

    color: var(--text);
    background: var(--surface-soft);

    box-shadow: var(--shadow-inset);

    outline: none;

    transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease;
}

.form-input::placeholder,
.form-textarea::placeholder {
    color: var(--text-muted);
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
    border-color: var(--accent);
    box-shadow:
        var(--shadow-inset),
        0 0 0 3px rgba(var(--accent-rgb), 0.12);
}

.form-textarea {
    min-height: 100px;
    resize: vertical;
}

.form-select {
    appearance: none;
    -webkit-appearance: none;
}

/* -------------------- 18. WELCOME AND REGISTRATION -------------------- */

.welcome-screen,
.onboarding-screen {
    display: flex;
    flex-direction: column;
    justify-content: center;

    min-height: 100vh;
    min-height: 100dvh;

    padding:
        calc(var(--safe-top) + 30px)
        24px
        calc(var(--safe-bottom) + 30px);
}

.welcome-content,
.onboarding-content {
    width: 100%;
    max-width: 430px;
    margin: auto;
}

.welcome-logo {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 76px;
    height: 76px;

    margin-bottom: 30px;

    border-radius: 25px;

    color: var(--accent);
    background: var(--surface);
    box-shadow: var(--shadow-raised);

    font-size: 25px;
    font-weight: 900;
    letter-spacing: -1px;
}

.welcome-title {
    margin: 0;
    font-size: clamp(34px, 9vw, 48px);
    font-weight: 850;
    line-height: 1.08;
    letter-spacing: -1.8px;
}

.welcome-description {
    max-width: 340px;
    margin: 15px 0 30px;

    color: var(--text-secondary);
    font-size: 15px;
    line-height: 1.6;
}

.welcome-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

/* -------------------- 19. SIDE MENU -------------------- */

.menu-overlay {
    position: fixed;
    inset: 0;
    z-index: 200;

    background: rgba(0, 0, 0, 0.48);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);

    opacity: 0;
    visibility: hidden;

    transition:
        opacity 0.28s ease,
        visibility 0.28s ease;
}

.menu-overlay.open {
    opacity: 1;
    visibility: visible;
}

.side-menu {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 201;

    width: min(340px, 87vw);

    padding:
        calc(var(--safe-top) + 20px)
        18px
        calc(var(--safe-bottom) + 20px);

    overflow-y: auto;

    background: var(--background-secondary);
    border-right: 1px solid var(--border);

    box-shadow: 15px 0 40px rgba(0, 0, 0, 0.2);

    transform: translateX(-105%);
    transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

.side-menu.open {
    transform: translateX(0);
}

.menu-heading {
    margin: 12px 0 22px;
    font-size: 22px;
    font-weight: 850;
}

.menu-item {
    display: flex;
    align-items: center;
    gap: 13px;

    width: 100%;
    min-height: 49px;

    padding: 10px 12px;

    border: 0;
    border-radius: 15px;

    color: var(--text);
    background: transparent;

    text-align: left;
    font-size: 14px;
    font-weight: 650;

    transition: background 0.2s ease;
}

.menu-item:active,
.menu-item.active {
    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.menu-item svg {
    width: 20px;
    height: 20px;
    color: var(--text-secondary);
}

/* -------------------- 20. SETTINGS -------------------- */

.settings-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.settings-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;

    min-height: 58px;
    padding: 12px 14px;

    border: 1px solid var(--border);
    border-radius: 17px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.settings-label {
    font-size: 13px;
    font-weight: 700;
}

.settings-description {
    margin-top: 3px;
    color: var(--text-muted);
    font-size: 11px;
}

.theme-options {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.theme-option {
    min-width: 0;
    padding: 10px 7px;

    border: 2px solid transparent;
    border-radius: 17px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);

    text-align: center;
    font-size: 11px;
    font-weight: 700;
}

.theme-option.active {
    border-color: var(--accent);
}

.theme-preview {
    width: 100%;
    height: 48px;
    margin-bottom: 8px;
    border-radius: 11px;
}

.theme-preview.graphite {
    background: linear-gradient(135deg, #17191e, #343943);
}

.theme-preview.silver {
    background: linear-gradient(135deg, #e8eaf0, #bfc5d1);
}

.theme-preview.dark-blue {
    background: linear-gradient(135deg, #101827, #2d4668);
}

.accent-picker {
    width: 45px;
    height: 38px;
    padding: 3px;

    border: 1px solid var(--border);
    border-radius: 11px;

    background: var(--surface);
    cursor: pointer;
}

/* -------------------- 21. TOGGLES -------------------- */

.toggle {
    position: relative;

    width: 48px;
    height: 28px;
    flex: 0 0 auto;

    padding: 0;

    border: 0;
    border-radius: 99px;

    background: var(--surface-soft);
    box-shadow: var(--shadow-inset);

    transition: background 0.25s ease;
}

.toggle::after {
    content: "";

    position: absolute;
    top: 4px;
    left: 4px;

    width: 20px;
    height: 20px;

    border-radius: 50%;

    background: var(--text-secondary);
    box-shadow: var(--shadow-raised);

    transition:
        transform 0.25s ease,
        background 0.25s ease;
}

.toggle.active {
    background: var(--accent);
}

.toggle.active::after {
    transform: translateX(20px);
    background: #fff;
}

/* -------------------- 22. MODALS -------------------- */

.modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 300;

    display: flex;
    align-items: flex-end;
    justify-content: center;

    padding: 14px;

    background: rgba(0, 0, 0, 0.52);
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);

    opacity: 0;
    visibility: hidden;

    transition:
        opacity 0.25s ease,
        visibility 0.25s ease;
}

.modal-overlay.open {
    opacity: 1;
    visibility: visible;
}

.modal {
    width: 100%;
    max-width: 500px;
    max-height: min(85vh, 720px);
    max-height: min(85dvh, 720px);

    overflow-y: auto;

    padding: 22px;

    border: 1px solid var(--border);
    border-radius: 27px;

    background: var(--background-secondary);
    box-shadow: 0 20px 70px rgba(0, 0, 0, 0.35);

    transform: translateY(25px);
    transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.modal-overlay.open .modal {
    transform: translateY(0);
}

.modal-handle {
    width: 38px;
    height: 4px;

    margin: -9px auto 20px;

    border-radius: 99px;
    background: var(--text-muted);
    opacity: 0.5;
}

.modal-title {
    margin: 0 0 17px;
    font-size: 20px;
    font-weight: 800;
}

/* -------------------- 23. NOTIFICATIONS -------------------- */

.notification-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.notification-item {
    display: flex;
    gap: 12px;

    padding: 13px;

    border: 1px solid var(--border);
    border-radius: 17px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);
}

.notification-icon {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 39px;
    height: 39px;
    flex: 0 0 auto;

    border-radius: 13px;
    background: var(--surface-raised);
}

.notification-title {
    font-size: 13px;
    font-weight: 750;
}

.notification-text {
    margin-top: 4px;
    color: var(--text-secondary);
    font-size: 11px;
}

.notification-time {
    margin-top: 5px;
    color: var(--text-muted);
    font-size: 10px;
}

/* -------------------- 24. EMPTY STATES -------------------- */

.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    padding: 34px 18px;

    color: var(--text-secondary);
    text-align: center;
}

.empty-state-icon {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 58px;
    height: 58px;

    margin-bottom: 13px;

    border-radius: 20px;

    background: var(--surface);
    box-shadow: var(--shadow-raised);

    font-size: 24px;
}

.empty-state-title {
    color: var(--text);
    font-size: 15px;
    font-weight: 750;
}

.empty-state-description {
    max-width: 260px;
    margin-top: 6px;
    font-size: 12px;
}

/* -------------------- 25. TOASTS -------------------- */

.toast-container {
    position: fixed;
    z-index: 500;

    top: calc(var(--safe-top) + 14px);
    left: 50%;
    transform: translateX(-50%);

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    width: min(420px, calc(100% - 28px));

    pointer-events: none;
}

.toast {
    width: 100%;
    padding: 13px 16px;

    border: 1px solid var(--border);
    border-radius: 16px;

    color: var(--text);
    background: var(--surface-raised);

    box-shadow: var(--shadow-raised);

    font-size: 13px;
    font-weight: 650;
    text-align: center;

    animation: toast-enter 0.3s ease both;
}

/* -------------------- 26. WHAT'S NEW -------------------- */

.update-item {
    padding: 15px 0;
    border-bottom: 1px solid var(--divider);
}

.update-item:last-child {
    border-bottom: 0;
}

.update-version {
    color: var(--accent);
    font-size: 11px;
    font-weight: 800;
}

.update-title {
    margin-top: 5px;
    font-size: 14px;
    font-weight: 750;
}

.update-description {
    margin-top: 5px;
    color: var(--text-secondary);
    font-size: 12px;
}

/* -------------------- 27. SCHEDULE MANAGEMENT -------------------- */

.schedule-editor-day {
    margin-bottom: 17px;
}

.schedule-editor-title {
    margin-bottom: 9px;
    font-size: 14px;
    font-weight: 800;
}

.schedule-editor-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;

    padding: 11px 13px;

    border-bottom: 1px solid var(--divider);
}

.schedule-editor-item:last-child {
    border-bottom: 0;
}

.schedule-editor-item input {
    min-width: 0;
    flex: 1;
}

/* -------------------- 28. ACCESSIBILITY -------------------- */

button,
a,
input,
select,
textarea {
    touch-action: manipulation;
}

@media (hover: hover) and (pointer: fine) {
    .lesson-card:hover,
    .grade-row:hover,
    .achievement-card:hover {
        transform: translateY(-2px);
    }

    .icon-button:hover,
    .btn:hover {
        filter: brightness(1.07);
    }

    .menu-item:hover {
        background: var(--surface);
    }
}

/* -------------------- 29. TABLET AND DESKTOP -------------------- */

@media (min-width: 700px) {
    main,
    .main-content,
    .page-content {
        padding-top: 25px;
        padding-inline: 28px;
    }

    .topbar {
        padding-inline: max(28px, calc((100vw - 900px) / 2));
    }

    .bottom-nav {
        width: 440px;
    }

    .lessons-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .achievement-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .analytics-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .modal-overlay {
        align-items: center;
    }

    .modal {
        border-radius: 27px;
    }
}

@media (min-width: 1050px) {
    :root {
        --content-width: 900px;
    }

    .page-title {
        font-size: 34px;
    }

    .lessons-list {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

/* -------------------- 30. SMALL PHONES -------------------- */

@media (max-width: 370px) {
    main,
    .main-content,
    .page-content {
        padding-inline: 13px;
    }

    .calendar {
        padding: 12px 9px;
    }

    .calendar-day {
        min-height: 57px;
    }

    .calendar-day-name {
        font-size: 10px;
    }

    .nav-item {
        font-size: 9px;
    }

    .analytics-grid {
        gap: 8px;
    }

    .stat-card {
        padding: 12px;
    }

    .achievement-grid {
        gap: 8px;
    }
}

/* -------------------- 31. ANIMATIONS -------------------- */

@keyframes page-enter {
    from {
        opacity: 0;
        transform: translateY(7px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes toast-enter {
    from {
        opacity: 0;
        transform: translateY(-9px) scale(0.98);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

@keyframes fade-in {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes scale-in {
    from {
        opacity: 0;
        transform: scale(0.96);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

.animate-fade {
    animation: fade-in 0.3s ease both;
}

.animate-scale {
    animation: scale-in 0.3s ease both;
}

/* -------------------- 32. REDUCED MOTION -------------------- */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}

/* -------------------- END -------------------- */
