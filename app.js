
/* ============================================================
   SCHOOL OS 3.0
   Main application logic
   Version: 3.0.0
   ============================================================ */

'use strict';

/* ============================================================
   01. CONFIGURATION
   ============================================================ */

const SOS = {
    version: '3.0.0',
    storageKey: 'schoolOS_3_0_data',
    backupKey: 'schoolOS_3_0_backup',
    xp: {
        homework: 15,
        excellentGrade: 10,
        achievement: 0
    },
    levels: [
        { level: 1, xp: 0, name: 'Новичок' },
        { level: 2, xp: 100, name: 'Ученик' },
        { level: 3, xp: 250, name: 'Старательный' },
        { level: 4, xp: 450, name: 'Знаток' },
        { level: 5, xp: 700, name: 'Продвинутый' },
        { level: 6, xp: 1000, name: 'Эксперт' },
        { level: 7, xp: 1400, name: 'Мастер' },
        { level: 8, xp: 1900, name: 'Профессионал' },
        { level: 9, xp: 2500, name: 'Эрудит' },
        { level: 10, xp: 3300, name: 'Легенда' }
    ],
    themes: {
        graphite: {
            name: 'Graphite',
            background: '#171819',
            surface: '#222426',
            text: '#f2f2f2'
        },
        silver: {
            name: 'Silver',
            background: '#f1f2f4',
            surface: '#ffffff',
            text: '#202124'
        },
        blue: {
            name: 'Dark Blue',
            background: '#101a2b',
            surface: '#1a2940',
            text: '#f3f6fc'
        }
    }
};

const DAYS = [
    'Понедельник',
    'Вторник',
    'Среда',
    'Четверг',
    'Пятница'
];

const DEFAULT_SCHEDULE = {
    0: [
        'Английский язык',
        'Кембридж',
        'Геометрия',
        'Основы дизайна',
        'Русский язык',
        'Литература',
        'Прогулка / обед',
        'История'
    ],
    1: [
        'Алгебра',
        'Химия',
        'Биология',
        'География',
        'Физика',
        'Теория вероятности',
        'Прогулка / обед',
        'Обществознание'
    ],
    2: [
        'Алгебра',
        'Английский язык',
        'Русский язык',
        'Литература',
        'Информатика',
        'ОБЗР',
        'Прогулка / обед',
        'История'
    ],
    3: [
        'Биология',
        'Геометрия',
        'География',
        'История',
        'Химия',
        'Кембридж',
        'Прогулка / обед',
        'Теннис'
    ],
    4: [
        'Физкультура',
        'Русский язык',
        'Физика',
        'Алгебра',
        'Английский язык',
        'Музыка',
        'Прогулка / обед',
        'Технология ИКТ'
    ]
};

const DEFAULT_ACHIEVEMENTS = [
    {
        id: 'first_grade',
        title: 'Первый результат',
        description: 'Получи свою первую оценку.',
        icon: '★',
        rarity: 'Обычное',
        condition: 'Добавить первую оценку',
        unlocked: false,
        progress: 0,
        target: 1
    },
    {
        id: 'first_homework',
        title: 'Первый шаг',
        description: 'Выполни первое домашнее задание.',
        icon: '✓',
        rarity: 'Обычное',
        condition: 'Выполнить одно домашнее задание',
        unlocked: false,
        progress: 0,
        target: 1
    },
    {
        id: 'five_grades',
        title: 'Отличный старт',
        description: 'Получи пять оценок.',
        icon: '✦',
        rarity: 'Обычное',
        condition: 'Добавить пять оценок',
        unlocked: false,
        progress: 0,
        target: 5
    },
    {
        id: 'ten_homeworks',
        title: 'Дисциплина',
        description: 'Выполни десять домашних заданий.',
        icon: '◆',
        rarity: 'Редкое',
        condition: 'Выполнить десять домашних заданий',
        unlocked: false,
        progress: 0,
        target: 10
    },
    {
        id: 'excellent_average',
        title: 'На высоте',
        description: 'Добейся среднего балла не ниже 4.5.',
        icon: '⬡',
        rarity: 'Редкое',
        condition: 'Средний балл не ниже 4.5 при наличии пяти оценок',
        unlocked: false,
        progress: 0,
        target: 5
    },
    {
        id: 'twenty_grades',
        title: 'Стабильность',
        description: 'Получи двадцать оценок.',
        icon: '◎',
        rarity: 'Редкое',
        condition: 'Добавить двадцать оценок',
        unlocked: false,
        progress: 0,
        target: 20
    },
    {
        id: 'all_subjects',
        title: 'Широкий кругозор',
        description: 'Получи оценки по десяти разным предметам.',
        icon: '⌘',
        rarity: 'Секретное',
        condition: 'Получить оценки по десяти предметам',
        unlocked: false,
        progress: 0,
        target: 10
    }
];

/* ============================================================
   02. DATA MODEL
   ============================================================ */

function createInitialData() {
    return {
        version: SOS.version,

        onboardingComplete: false,

        profile: {
            firstName: '',
            lastName: '',
            className: '',
            schoolYear: '2026–2027',
            specialization: '',
            avatar: ''
        },

        settings: {
            theme: 'graphite',
            accent: '#a5a5a5',
            calendarMode: 'weekdays',
            notifications: true,
            reducedMotion: false
        },

        schedule: JSON.parse(JSON.stringify(DEFAULT_SCHEDULE)),

        grades: [],
        homework: [],

        xp: 0,

        achievements: JSON.parse(
            JSON.stringify(DEFAULT_ACHIEVEMENTS)
        ),

        notifications: [],

        selectedTab: 'home',

        selectedDay: getTodayDay(),

        calendarOffset: 0,

        updatedAt: Date.now()
    };
}

function loadData() {
    try {
        const raw = localStorage.getItem(SOS.storageKey);

        if (!raw) {
            return createInitialData();
        }

        const parsed = JSON.parse(raw);
        const initial = createInitialData();

        return {
            ...initial,
            ...parsed,

            profile: {
                ...initial.profile,
                ...(parsed.profile || {})
            },

            settings: {
                ...initial.settings,
                ...(parsed.settings || {})
            },

            schedule: {
                ...initial.schedule,
                ...(parsed.schedule || {})
            },

            grades: Array.isArray(parsed.grades)
                ? parsed.grades
                : [],

            homework: Array.isArray(parsed.homework)
                ? parsed.homework
                : [],

            achievements: Array.isArray(parsed.achievements)
                ? mergeAchievements(parsed.achievements)
                : initial.achievements,

            notifications: Array.isArray(parsed.notifications)
                ? parsed.notifications
                : []
        };
    } catch (error) {
        console.error('School OS: ошибка загрузки данных', error);
        return createInitialData();
    }
}

function mergeAchievements(saved) {
    return DEFAULT_ACHIEVEMENTS.map(defaultItem => {
        const existing = saved.find(
            item => item.id === defaultItem.id
        );

        return existing
            ? { ...defaultItem, ...existing }
            : { ...defaultItem };
    });
}

let state = loadData();

function saveData() {
    try {
        state.updatedAt = Date.now();

        localStorage.setItem(
            SOS.storageKey,
            JSON.stringify(state)
        );

        localStorage.setItem(
            SOS.backupKey,
            JSON.stringify(state)
        );

        return true;
    } catch (error) {
        console.error('School OS: ошибка сохранения', error);
        showToast('Не удалось сохранить данные');
        return false;
    }
}

/* ============================================================
   03. DOM HELPERS
   ============================================================ */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}

function uid() {
    return (
        Date.now().toString(36) +
        Math.random().toString(36).slice(2, 9)
    );
}

function formatDate(dateString) {
    if (!dateString) return 'Без даты';

    const date = new Date(dateString + 'T12:00:00');

    if (Number.isNaN(date.getTime())) {
        return 'Без даты';
    }

    return new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
}

function todayISO() {
    const date = new Date();
    const offset = date.getTimezoneOffset();

    return new Date(date.getTime() - offset * 60000)
        .toISOString()
        .slice(0, 10);
}

function getTodayDay() {
    const day = new Date().getDay();

    if (day === 0 || day === 6) {
        return 0;
    }

    return day - 1;
}

function getDayName(index) {
    return DAYS[index] || 'День';
}

function getAverage(grades = state.grades) {
    if (!grades.length) return 0;

    const total = grades.reduce(
        (sum, grade) => sum + Number(grade.value),
        0
    );

    return total / grades.length;
}

function getLevel(xp = state.xp) {
    let current = SOS.levels[0];
    let next = SOS.levels[1] || null;

    for (let i = 0; i < SOS.levels.length; i++) {
        if (xp >= SOS.levels[i].xp) {
            current = SOS.levels[i];
            next = SOS.levels[i + 1] || null;
        }
    }

    return {
        ...current,
        next,
        progress: next
            ? Math.min(
                100,
                ((xp - current.xp) /
                    (next.xp - current.xp)) * 100
            )
            : 100,
        remaining: next
            ? Math.max(0, next.xp - xp)
            : 0
    };
}

function getSubjectNames() {
    const names = new Set();

    Object.values(state.schedule).forEach(day => {
        day.forEach(subject => {
            if (subject && subject !== 'Прогулка / обед') {
                names.add(subject);
            }
        });
    });

    state.grades.forEach(grade => names.add(grade.subject));
    state.homework.forEach(task => names.add(task.subject));

    return [...names].sort((a, b) =>
        a.localeCompare(b, 'ru')
    );
}

function getInitials() {
    const first = state.profile.firstName?.trim() || '';
    const last = state.profile.lastName?.trim() || '';

    return (
        (first[0] || '') +
        (last[0] || '')
    ).toUpperCase() || 'SOS';
}

function setText(selector, value) {
    const element = $(selector);

    if (element) {
        element.textContent = value;
    }
}

/* ============================================================
   04. NOTIFICATIONS AND TOASTS
   ============================================================ */

function showToast(message, duration = 2800) {
    const container = $('#toastContainer');

    if (!container) {
        console.info(message);
        return;
    }

    const toast = document.createElement('div');

    toast.className = 'toast';
    toast.textContent = message;

    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('toast-visible');
    });

    setTimeout(() => {
        toast.classList.remove('toast-visible');

        setTimeout(() => toast.remove(), 300);
    }, duration);
}

function addNotification(title, description, type = 'general') {
    if (!state.settings.notifications) return;

    state.notifications.unshift({
        id: uid(),
        title,
        description,
        type,
        date: new Date().toISOString(),
        read: false
    });

    state.notifications = state.notifications.slice(0, 50);

    saveData();
    updateNotificationIndicator();
}

function updateNotificationIndicator() {
    const unread = state.notifications.filter(
        item => !item.read
    ).length;

    const dot = $('#notificationDot');

    if (dot) {
        dot.hidden = unread === 0;
        dot.textContent = unread > 9 ? '9+' : String(unread);
    }
}

/* ============================================================
   05. THEME SYSTEM
   ============================================================ */

function applyTheme() {
    const theme = state.settings.theme || 'graphite';
    const accent = state.settings.accent || '#a5a5a5';

    document.documentElement.dataset.theme = theme;

    document.documentElement.style.setProperty(
        '--accent',
        accent
    );

    document.documentElement.style.setProperty(
        '--accent-color',
        accent
    );

    const themeConfig = SOS.themes[theme];

    if (themeConfig) {
        document.documentElement.style.setProperty(
            '--theme-background',
            themeConfig.background
        );

        document.documentElement.style.setProperty(
            '--theme-surface',
            themeConfig.surface
        );

        document.documentElement.style.setProperty(
            '--theme-text',
            themeConfig.text
        );
    }

    document.documentElement.classList.toggle(
        'reduce-motion',
        Boolean(state.settings.reducedMotion)
    );
}

function changeTheme(theme) {
    if (!SOS.themes[theme]) return;

    state.settings.theme = theme;

    applyTheme();
    saveData();

    renderCurrentScreen();
    showToast(`Тема ${SOS.themes[theme].name} применена`);
}

function changeAccent(color) {
    if (!/^#[0-9a-f]{6}$/i.test(color)) return;

    state.settings.accent = color;

    applyTheme();
    saveData();
}

/* ============================================================
   06. NAVIGATION
   ============================================================ */

const TAB_NAMES = {
    home: 'Главное',
    grades: 'Оценки',
    analytics: 'Аналитика',
    profile: 'Профиль'
};

function navigate(tab) {
    if (!TAB_NAMES[tab]) return;

    state.selectedTab = tab;

    saveData();

    $$('.nav-item').forEach(item => {
        const active = item.dataset.tab === tab;

        item.classList.toggle('active', active);
        item.setAttribute('aria-current', active ? 'page' : 'false');
    });

    moveNavigationIndicator(tab);
    renderCurrentScreen();

    window.scrollTo({
        top: 0,
        behavior: state.settings.reducedMotion
            ? 'auto'
            : 'smooth'
    });
}

function moveNavigationIndicator(tab) {
    const nav = $('#bottomNav');
    const indicator = $('#navIndicator');
    const item = $(`.nav-item[data-tab="${tab}"]`);

    if (!nav || !indicator || !item) return;

    const navRect = nav.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();

    const left = itemRect.left - navRect.left;

    indicator.style.width = `${itemRect.width}px`;
    indicator.style.transform = `translateX(${left}px)`;
}

/* ============================================================
   07. MAIN RENDERER
   ============================================================ */

function renderCurrentScreen() {
    const main = $('#main');

    if (!main) return;

    const screens = {
        home: renderHome,
        grades: renderGrades,
        analytics: renderAnalytics,
        profile: renderProfile
    };

    const renderer = screens[state.selectedTab] || renderHome;

    main.innerHTML = '';
    main.appendChild(renderer());

    requestAnimationFrame(() => {
        moveNavigationIndicator(state.selectedTab);
    });
}

function createElement(tag, className, content = '') {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (content !== undefined && content !== null) {
        element.innerHTML = content;
    }

    return element;
}

/* ============================================================
   08. HOME SCREEN
   ============================================================ */

function renderHome() {
    const screen = createElement('section', 'screen home-screen');

    const heading = createElement(
        'div',
        'screen-heading',
        `
            <div>
                <p class="eyebrow">SCHOOL OS 3.0</p>
                <h1>Расписание</h1>
                <p class="screen-subtitle">
                    ${escapeHTML(state.profile.firstName || 'Твой учебный день')}
                </p>
            </div>
        `
    );

    screen.appendChild(heading);
    screen.appendChild(renderCalendar());
    screen.appendChild(renderDayLessons());

    return screen;
}

function renderCalendar() {
    const wrapper = createElement('section', 'calendar-section');

    const controls = createElement(
        'div',
        'calendar-controls',
        `
            <div>
                <h2>Календарь</h2>
                <p class="muted">
                    ${state.settings.calendarMode === 'weekdays'
                        ? 'Выбери день недели'
                        : 'Выбери дату'}
                </p>
            </div>

            <button class="icon-button calendar-mode-button"
                    id="calendarModeBtn"
                    type="button"
                    aria-label="Изменить режим календаря">
                ${state.settings.calendarMode === 'weekdays'
                    ? '▦'
                    : '☷'}
            </button>
        `
    );

    wrapper.appendChild(controls);

    const calendar = createElement('div', 'calendar');

    if (state.settings.calendarMode === 'weekdays') {
        calendar.classList.add('calendar-weekdays');

        DAYS.forEach((day, index) => {
            const button = createElement(
                'button',
                `calendar-day ${state.selectedDay === index ? 'selected' : ''}`,
                `
                    <span class="calendar-day-name">
                        ${day}
                    </span>
                `
            );

            button.type = 'button';
            button.dataset.day = index;

            calendar.appendChild(button);
        });
    } else {
        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() + state.calendarOffset);

        const year = date.getFullYear();
        const month = date.getMonth();

        const monthTitle = createElement(
            'div',
            'calendar-month-heading',
            `
                <button class="icon-button"
                        data-calendar-shift="-1"
                        aria-label="Предыдущий месяц">‹</button>

                <strong>
                    ${new Intl.DateTimeFormat('ru-RU', {
                        month: 'long',
                        year: 'numeric'
                    }).format(date)}
                </strong>

                <button class="icon-button"
                        data-calendar-shift="1"
                        aria-label="Следующий месяц">›</button>
            `
        );

        calendar.appendChild(monthTitle);

        const grid = createElement('div', 'calendar-date-grid');

        ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
            .forEach(day => {
                grid.appendChild(
                    createElement('div', 'calendar-weekday-label', day)
                );
            });

        const firstDay = new Date(year, month, 1).getDay();
        const offset = (firstDay + 6) % 7;
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < offset; i++) {
            grid.appendChild(
                createElement('div', 'calendar-empty')
            );
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const dateButton = createElement(
                'button',
                'calendar-date',
                `
                    <span class="calendar-date-number">${day}</span>
                    <span class="calendar-date-weekday">
                        ${new Intl.DateTimeFormat('ru-RU', {
                            weekday: 'short'
                        }).format(new Date(year, month, day))}
                    </span>
                `
            );

            dateButton.type = 'button';
            dateButton.dataset.date = [
                year,
                String(month + 1).padStart(2, '0'),
                String(day).padStart(2, '0')
            ].join('-');

            const selectedDate = dateButton.dataset.date;

            if (selectedDate === todayISO()) {
                dateButton.classList.add('today');
            }

            if (selectedDate === state.selectedDate) {
                dateButton.classList.add('selected');
            }

            grid.appendChild(dateButton);
        }

        calendar.appendChild(grid);
    }

    wrapper.appendChild(calendar);

    return wrapper;
}

function renderDayLessons() {
    const wrapper = createElement('section', 'lessons-section');

    const heading = createElement(
        'div',
        'section-heading',
        `
            <div>
                <h2>Уроки</h2>
                <p class="muted">
                    ${getDayName(state.selectedDay)}
                </p>
            </div>

            <span class="section-count">
                ${(state.schedule[state.selectedDay] || []).length}
            </span>
        `
    );

    wrapper.appendChild(heading);

    const lessons = state.schedule[state.selectedDay] || [];

    if (!lessons.length) {
        wrapper.appendChild(
            createElement(
                'div',
                'empty-state',
                `
                    <div class="empty-state-icon">▦</div>
                    <h3>Уроков нет</h3>
                    <p>Для этого дня пока не добавлено расписание.</p>
                `
            )
        );

        return wrapper;
    }

    const list = createElement('div', 'lesson-list');

    lessons.forEach((subject, index) => {
        const isBreak = subject === 'Прогулка / обед';

        const card = createElement(
            'button',
            `lesson-card ${isBreak ? 'lesson-break' : ''}`,
            `
                <span class="lesson-number">
                    ${String(index + 1).padStart(2, '0')}
                </span>

                <span class="lesson-content">
                    <strong>${escapeHTML(subject)}</strong>
                    <small>
                        ${isBreak ? 'Перерыв' : 'Открыть предмет'}
                    </small>
                </span>

                <span class="lesson-arrow">›</span>
            `
        );

        card.type = 'button';

        if (!isBreak) {
            card.addEventListener('click', () => {
                openSubject(subject);
            });
        } else {
            card.disabled = true;
        }

        list.appendChild(card);
    });

    wrapper.appendChild(list);

    return wrapper;
}

/* ============================================================
   09. SUBJECT DETAILS
   ============================================================ */

function openSubject(subject) {
    const grades = state.grades
        .filter(item => item.subject === subject)
        .sort((a, b) => b.date.localeCompare(a.date));

    const tasks = state.homework
        .filter(item => item.subject === subject)
        .sort((a, b) => a.date.localeCompare(b.date));

    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">ПРЕДМЕТ</p>
                <h2 id="modalTitle">${escapeHTML(subject)}</h2>
            </div>
            <button class="modal-close" data-close-modal aria-label="Закрыть">×</button>
        </div>

        <div class="subject-summary">
            <div class="subject-stat">
                <span>Средний балл</span>
                <strong>
                    ${grades.length
                        ? getAverage(grades).toFixed(2)
                        : '—'}
                </strong>
            </div>

            <div class="subject-stat">
                <span>Оценок</span>
                <strong>${grades.length}</strong>
            </div>

            <div class="subject-stat">
                <span>Заданий</span>
                <strong>${tasks.length}</strong>
            </div>
        </div>

        <div class="modal-section">
            <h3>Последние оценки</h3>

            ${grades.length
                ? grades.slice(0, 5).map(grade => `
                    <div class="mini-list-row">
                        <strong class="grade-number grade-${grade.value}">
                            ${grade.value}
                        </strong>
                        <span>${formatDate(grade.date)}</span>
                    </div>
                `).join('')
                : '<p class="muted">Оценок пока нет.</p>'}
        </div>

        <div class="modal-section">
            <h3>Домашние задания</h3>

            ${tasks.length
                ? tasks.slice(0, 5).map(task => `
                    <div class="mini-list-row">
                        <span>${escapeHTML(task.title)}</span>
                        <span>${task.done ? 'Выполнено' : formatDate(task.date)}</span>
                    </div>
                `).join('')
                : '<p class="muted">Заданий пока нет.</p>'}
        </div>

        <div class="modal-actions modal-actions-column">
            <button class="primary-button"
                    data-add-grade="${escapeHTML(subject)}">
                + Добавить оценку
            </button>

            <button class="secondary-button"
                    data-add-homework="${escapeHTML(subject)}">
                + Добавить домашнее задание
            </button>
        </div>
    `);
}

/* ============================================================
   10. GRADES
   ============================================================ */

function renderGrades() {
    const screen = createElement('section', 'screen grades-screen');

    screen.innerHTML = `
        <div class="screen-heading">
            <div>
                <p class="eyebrow">УЧЕБНЫЕ РЕЗУЛЬТАТЫ</p>
                <h1>Оценки</h1>
                <p class="screen-subtitle">История твоих результатов</p>
            </div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <span>Средний балл</span>
                <strong>${state.grades.length
                    ? getAverage().toFixed(2)
                    : '—'}</strong>
            </div>

            <div class="stat-card">
                <span>Всего оценок</span>
                <strong>${state.grades.length}</strong>
            </div>
        </div>

        <div class="section-heading">
            <h2>История</h2>

            <button class="text-button" id="addGradeBtn">
                + Добавить
            </button>
        </div>

        <div class="filter-row">
            <select id="gradeSubjectFilter" aria-label="Фильтр по предмету">
                <option value="">Все предметы</option>
                ${getSubjectNames().map(subject => `
                    <option value="${escapeHTML(subject)}">
                        ${escapeHTML(subject)}
                    </option>
                `).join('')}
            </select>

            <select id="gradeSort" aria-label="Сортировка оценок">
                <option value="date-desc">Сначала новые</option>
                <option value="date-asc">Сначала старые</option>
                <option value="grade-desc">По убыванию оценки</option>
                <option value="grade-asc">По возрастанию оценки</option>
            </select>
        </div>

        <div id="gradeList" class="grade-list"></div>
    `;

    renderGradeList(screen);

    return screen;
}

function renderGradeList(parent = $('#main')) {
    if (!parent) return;

    const container = $('#gradeList', parent);
    if (!container) return;

    const filter = $('#gradeSubjectFilter', parent)?.value || '';
    const sort = $('#gradeSort', parent)?.value || 'date-desc';

    let grades = [...state.grades];

    if (filter) {
        grades = grades.filter(
            grade => grade.subject === filter
        );
    }

    const sorts = {
        'date-desc': (a, b) => b.date.localeCompare(a.date),
        'date-asc': (a, b) => a.date.localeCompare(b.date),
        'grade-desc': (a, b) => b.value - a.value,
        'grade-asc': (a, b) => a.value - b.value
    };

    grades.sort(sorts[sort] || sorts['date-desc']);

    container.innerHTML = '';

    if (!grades.length) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">✦</div>
                <h3>Оценок пока нет</h3>
                <p>Добавь первую оценку, чтобы начать историю результатов.</p>
                <button class="primary-button" id="emptyAddGrade">
                    Добавить оценку
                </button>
            </div>
        `;

        return;
    }

    grades.forEach(grade => {
        const item = createElement(
            'article',
            'grade-card',
            `
                <div class="grade-card-number grade-${grade.value}">
                    ${grade.value}
                </div>

                <div class="grade-card-info">
                    <strong>${escapeHTML(grade.subject)}</strong>
                    <span>${formatDate(grade.date)}</span>
                    ${grade.comment
                        ? `<small>${escapeHTML(grade.comment)}</small>`
                        : ''}
                </div>

                <div class="grade-card-actions">
                    <button class="icon-button"
                            data-edit-grade="${grade.id}"
                            aria-label="Редактировать оценку">✎</button>

                    <button class="icon-button"
                            data-delete-grade="${grade.id}"
                            aria-label="Удалить оценку">×</button>
                </div>
            `
        );

        container.appendChild(item);
    });
}

function openGradeForm(existing = null, presetSubject = '') {
    const grade = existing || {
        id: '',
        subject: presetSubject,
        value: 5,
        date: todayISO(),
        comment: ''
    };

    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">УЧЕБНЫЕ РЕЗУЛЬТАТЫ</p>
                <h2 id="modalTitle">
                    ${existing ? 'Изменить оценку' : 'Новая оценка'}
                </h2>
            </div>
            <button class="modal-close" data-close-modal>×</button>
        </div>

        <form id="gradeForm" class="app-form">
            <label>
                Предмет
                <select name="subject" required>
                    <option value="">Выбери предмет</option>
                    ${getSubjectNames().map(subject => `
                        <option value="${escapeHTML(subject)}"
                            ${subject === grade.subject ? 'selected' : ''}>
                            ${escapeHTML(subject)}
                        </option>
                    `).join('')}
                </select>
            </label>

            <label>
                Оценка
                <select name="value" required>
                    ${[2, 3, 4, 5].map(value => `
                        <option value="${value}"
                            ${Number(grade.value) === value ? 'selected' : ''}>
                            ${value}
                        </option>
                    `).join('')}
                </select>
            </label>

            <label>
                Дата
                <input type="date" name="date"
                       value="${escapeHTML(grade.date)}" required>
            </label>

            <label>
                Комментарий
                <textarea name="comment"
                    placeholder="Необязательно">${escapeHTML(grade.comment || '')}</textarea>
            </label>

            <button class="primary-button" type="submit">
                ${existing ? 'Сохранить изменения' : 'Добавить оценку'}
            </button>
        </form>
    `);

    $('#gradeForm').addEventListener('submit', event => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        const subject = String(form.get('subject') || '').trim();
        const value = Number(form.get('value'));
        const date = String(form.get('date') || '');

        if (!subject || ![2, 3, 4, 5].includes(value) || !date) {
            showToast('Проверь заполнение формы');
            return;
        }

        if (existing) {
            const index = state.grades.findIndex(
                item => item.id === existing.id
            );

            if (index !== -1) {
                state.grades[index] = {
                    ...state.grades[index],
                    subject,
                    value,
                    date,
                    comment: String(form.get('comment') || '').trim()
                };
            }
        } else {
            state.grades.push({
                id: uid(),
                subject,
                value,
                date,
                comment: String(form.get('comment') || '').trim(),
                createdAt: Date.now()
            });

            if (value === 5) {
                addXP(SOS.xp.excellentGrade, 'За отличную оценку');
            }

            addNotification(
                'Добавлена оценка',
                `${subject}: ${value}`,
                'grade'
            );
        }

        checkAchievements();
        saveData();
        closeModal();
        renderCurrentScreen();

        showToast(existing ? 'Оценка обновлена' : 'Оценка добавлена');
    });
}

/* ============================================================
   11. HOMEWORK
   ============================================================ */

function openHomeworkForm(existing = null, presetSubject = '') {
    const task = existing || {
        id: '',
        subject: presetSubject,
        title: '',
        description: '',
        date: todayISO(),
        done: false
    };

    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">УЧЕБНЫЕ ЗАДАЧИ</p>
                <h2 id="modalTitle">
                    ${existing ? 'Изменить задание' : 'Новое задание'}
                </h2>
            </div>
            <button class="modal-close" data-close-modal>×</button>
        </div>

        <form id="homeworkForm" class="app-form">
            <label>
                Предмет
                <select name="subject" required>
                    <option value="">Выбери предмет</option>
                    ${getSubjectNames().map(subject => `
                        <option value="${escapeHTML(subject)}"
                            ${subject === task.subject ? 'selected' : ''}>
                            ${escapeHTML(subject)}
                        </option>
                    `).join('')}
                </select>
            </label>

            <label>
                Задание
                <input name="title"
                       value="${escapeHTML(task.title)}"
                       placeholder="Например, упражнения 12–15"
                       required maxlength="120">
            </label>

            <label>
                Подробности
                <textarea name="description"
                    placeholder="Дополнительная информация">${escapeHTML(task.description || '')}</textarea>
            </label>

            <label>
                Срок выполнения
                <input type="date" name="date"
                       value="${escapeHTML(task.date)}" required>
            </label>

            <button class="primary-button" type="submit">
                ${existing ? 'Сохранить изменения' : 'Добавить задание'}
            </button>
        </form>
    `);

    $('#homeworkForm').addEventListener('submit', event => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        const subject = String(form.get('subject') || '').trim();
        const title = String(form.get('title') || '').trim();
        const date = String(form.get('date') || '');

        if (!subject || !title || !date) {
            showToast('Заполни обязательные поля');
            return;
        }

        if (existing) {
            const index = state.homework.findIndex(
                item => item.id === existing.id
            );

            if (index !== -1) {
                state.homework[index] = {
                    ...state.homework[index],
                    subject,
                    title,
                    description: String(form.get('description') || '').trim(),
                    date
                };
            }
        } else {
            state.homework.push({
                id: uid(),
                subject,
                title,
                description: String(form.get('description') || '').trim(),
                date,
                done: false,
                rewardClaimed: false,
                createdAt: Date.now()
            });

            addNotification(
                'Новое домашнее задание',
                `${subject}: ${title}`,
                'homework'
            );
        }

        saveData();
        closeModal();
        renderCurrentScreen();

        showToast(existing ? 'Задание обновлено' : 'Задание добавлено');
    });
}

function toggleHomework(id) {
    const task = state.homework.find(item => item.id === id);

    if (!task) return;

    task.done = !task.done;

    if (task.done && !task.rewardClaimed) {
        task.rewardClaimed = true;
        addXP(SOS.xp.homework, 'За выполнение домашнего задания');

        addNotification(
            'Задание выполнено',
            `${task.title}: получено ${SOS.xp.homework} XP`,
            'homework'
        );
    }

    saveData();
    checkAchievements();
    renderCurrentScreen();
}

function renderHomeworkList(tasks) {
    if (!tasks.length) {
        return `
            <div class="empty-state compact">
                <h3>Заданий пока нет</h3>
                <p>Добавь домашнюю работу, чтобы отслеживать прогресс.</p>
            </div>
        `;
    }

    return tasks.map(task => `
        <article class="homework-card ${task.done ? 'completed' : ''}">
            <label class="homework-check">
                <input type="checkbox"
                    data-toggle-homework="${task.id}"
                    ${task.done ? 'checked' : ''}>
                <span class="custom-checkbox"></span>
            </label>

            <div class="homework-info">
                <strong>${escapeHTML(task.title)}</strong>
                <span>${escapeHTML(task.subject)}</span>
                <small>${formatDate(task.date)}</small>

                ${task.description
                    ? `<p>${escapeHTML(task.description)}</p>`
                    : ''}
            </div>

            <div class="homework-actions">
                <button class="icon-button"
                    data-edit-homework="${task.id}"
                    aria-label="Изменить задание">✎</button>

                <button class="icon-button"
                    data-delete-homework="${task.id}"
                    aria-label="Удалить задание">×</button>
            </div>
        </article>
    `).join('');
}

/* ============================================================
   12. XP AND LEVELS
   ============================================================ */

function addXP(amount, reason = '') {
    const value = Math.max(0, Number(amount) || 0);

    if (!value) return;

    const previousLevel = getLevel().level;

    state.xp += value;

    const currentLevel = getLevel().level;

    if (currentLevel > previousLevel) {
        addNotification(
            'Новый уровень!',
            `Ты достиг уровня ${currentLevel}: ${currentLevel ? getLevel().name : ''}`,
            'level'
        );

        showToast(`Новый уровень — ${currentLevel}!`);
    }

    if (reason) {
        console.info(`School OS: +${value} XP — ${reason}`);
    }

    saveData();
}

function renderXPCard() {
    const level = getLevel();

    return `
        <div class="xp-card">
            <div class="xp-card-top">
                <div>
                    <span class="muted">ТВОЙ УРОВЕНЬ</span>
                    <h3>${level.level} · ${escapeHTML(level.name)}</h3>
                </div>

                <strong>${state.xp} XP</strong>
            </div>

            <div class="progress-track">
                <div class="progress-fill"
                     style="width:${level.progress}%"></div>
            </div>

            <div class="xp-card-bottom">
                <span>${level.progress.toFixed(0)}%</span>
                <span>
                    ${level.next
                        ? `${level.remaining} XP до следующего уровня`
                        : 'Максимальный уровень'}
                </span>
            </div>
        </div>
    `;
}

/* ============================================================
   13. ACHIEVEMENTS
   ============================================================ */

function checkAchievements() {
    const totalGrades = state.grades.length;

    const completedTasks = state.homework.filter(
        task => task.done
    ).length;

    const uniqueSubjects = new Set(
        state.grades.map(grade => grade.subject)
    ).size;

    const average = getAverage();

    const progress = {
        first_grade: totalGrades,
        first_homework: completedTasks,
        five_grades: totalGrades,
        ten_homeworks: completedTasks,
        excellent_average:
            totalGrades >= 5 && average >= 4.5 ? 5 : 0,
        twenty_grades: totalGrades,
        all_subjects: uniqueSubjects
    };

    state.achievements.forEach(achievement => {
        achievement.progress = Math.min(
            achievement.target,
            progress[achievement.id] || 0
        );

        if (
            !achievement.unlocked &&
            achievement.progress >= achievement.target
        ) {
            achievement.unlocked = true;
            achievement.unlockedAt = new Date().toISOString();

            addNotification(
                'Новое достижение',
                achievement.title,
                'achievement'
            );

            showToast(`Достижение: ${achievement.title}`);
        }
    });

    saveData();
}

function renderAchievements() {
    const achievements = state.achievements;

    return `
        <div class="achievement-list">
            ${achievements.map(item => `
                <article class="achievement-card
                    ${item.unlocked ? 'unlocked' : 'locked'}
                    rarity-${item.rarity.toLowerCase()}">

                    <div class="achievement-icon">
                        ${escapeHTML(item.icon)}
                    </div>

                    <div class="achievement-info">
                        <div class="achievement-title-row">
                            <strong>${escapeHTML(item.title)}</strong>
                            <span>${escapeHTML(item.rarity)}</span>
                        </div>

                        <p>${escapeHTML(item.description)}</p>

                        <small>${escapeHTML(item.condition)}</small>

                        <div class="progress-track">
                            <div class="progress-fill"
                                style="width:${item.target
                                    ? (item.progress / item.target) * 100
                                    : 0}%"></div>
                        </div>

                        <small>
                            ${item.unlocked
                                ? 'Получено'
                                : `${item.progress} / ${item.target}`}
                        </small>
                    </div>
                </article>
            `).join('')}
        </div>
    `;
}

/* ============================================================
   14. ANALYTICS
   ============================================================ */

function renderAnalytics() {
    const screen = createElement('section', 'screen analytics-screen');

    const average = getAverage();
    const level = getLevel();

    screen.innerHTML = `
        <div class="screen-heading">
            <div>
                <p class="eyebrow">ТВОЙ ПРОГРЕСС</p>
                <h1>Аналитика</h1>
                <p class="screen-subtitle">Учебная статистика</p>
            </div>
        </div>

        <div class="analytics-overview">
            <div class="average-gauge-card">
                <h2>Средний балл</h2>

                ${renderGauge(average)}

                <p>
                    ${state.grades.length
                        ? `${state.grades.length} оценок`
                        : 'Добавь оценки для расчёта'}
                </p>
            </div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <span>Всего оценок</span>
                <strong>${state.grades.length}</strong>
            </div>

            <div class="stat-card">
                <span>Выполнено ДЗ</span>
                <strong>
                    ${state.homework.filter(task => task.done).length}
                </strong>
            </div>

            <div class="stat-card">
                <span>Накоплено XP</span>
                <strong>${state.xp}</strong>
            </div>

            <div class="stat-card">
                <span>Уровень</span>
                <strong>${level.level}</strong>
            </div>
        </div>

        <section class="analytics-section">
            <div class="section-heading">
                <h2>Динамика оценок</h2>

                <select id="analyticsPeriod">
                    <option value="all">Всё время</option>
                    <option value="30">30 дней</option>
                    <option value="90">90 дней</option>
                    <option value="180">180 дней</option>
                </select>
            </div>

            <div id="gradeDynamics" class="chart-container">
                ${renderDynamicsChart('all')}
            </div>
        </section>

        <section class="analytics-section">
            <div class="section-heading">
                <h2>Предметы</h2>
            </div>

            <div class="subject-analytics-list">
                ${renderSubjectAnalytics()}
            </div>
        </section>

        <section class="analytics-section">
            <div class="section-heading">
                <h2>Достижения</h2>
                <span class="muted">
                    ${state.achievements.filter(item => item.unlocked).length}
                    получено
                </span>
            </div>

            ${renderAchievements()}
        </section>
    `;

    return screen;
}

function renderGauge(average) {
    const value = Math.max(0, Math.min(5, average));
    const percent = value / 5;

    const circumference = Math.PI * 100;
    const offset = circumference * (1 - percent);

    return `
        <div class="gauge-wrapper">
            <svg viewBox="0 0 220 130"
                 class="average-gauge"
                 role="img"
                 aria-label="Средний балл ${value.toFixed(2)} из 5">

                <defs>
                    <linearGradient id="gaugeGradient"
                        x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#e85b54"/>
                        <stop offset="35%" stop-color="#f0a34b"/>
                        <stop offset="65%" stop-color="#b8d98b"/>
                        <stop offset="100%" stop-color="#347d52"/>
                    </linearGradient>
                </defs>

                <path
                    d="M 10 110 A 100 100 0 0 1 210 110"
                    fill="none"
                    stroke="currentColor"
                    opacity=".12"
                    stroke-width="16"
                    stroke-linecap="round"/>

                <path
                    d="M 10 110 A 100 100 0 0 1 210 110"
                    fill="none"
                    stroke="url(#gaugeGradient)"
                    stroke-width="16"
                    stroke-linecap="round"
                    stroke-dasharray="${circumference}"
                    stroke-dashoffset="${offset}"
                    class="gauge-progress"/>

                <text x="110" y="94"
                    text-anchor="middle"
                    class="gauge-value">
                    ${value.toFixed(2)}
                </text>

                <text x="110" y="115"
                    text-anchor="middle"
                    class="gauge-caption">
                    ИЗ 5.00
                </text>
            </svg>
        </div>
    `;
}

function renderDynamicsChart(period = 'all') {
    let grades = [...state.grades];

    if (period !== 'all') {
        const cutoff = new Date();

        cutoff.setDate(
            cutoff.getDate() - Number(period)
        );

        grades = grades.filter(
            grade => new Date(grade.date) >= cutoff
        );
    }

    grades.sort((a, b) => a.date.localeCompare(b.date));

    if (!grades.length) {
        return `
            <div class="empty-state compact">
                <p>Недостаточно данных для графика.</p>
            </div>
        `;
    }

    const grouped = {};

    grades.forEach(grade => {
        if (!grouped[grade.date]) {
            grouped[grade.date] = [];
        }

        grouped[grade.date].push(Number(grade.value));
    });

    const points = Object.entries(grouped).map(
        ([date, values]) => ({
            date,
            average: values.reduce((a, b) => a + b, 0) / values.length
        })
    );

    const width = 600;
    const height = 220;
    const padding = 35;

    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const xStep = points.length > 1
        ? chartWidth / (points.length - 1)
        : 0;

    const coordinates = points.map((point, index) => ({
        x: padding + index * xStep,
        y: padding + chartHeight -
            ((point.average - 2) / 3) * chartHeight
    }));

    const path = coordinates.map((point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    ).join(' ');

    const dots = coordinates.map(point => `
        <circle cx="${point.x}" cy="${point.y}" r="4"
            class="chart-point"/>
    `).join('');

    return `
        <svg viewBox="0 0 ${width} ${height}"
             class="dynamics-chart"
             role="img"
             aria-label="График изменения среднего балла">

            ${[2, 3, 4, 5].map(value => {
                const y = padding + chartHeight -
                    ((value - 2) / 3) * chartHeight;

                return `
                    <line x1="${padding}" y1="${y}"
                          x2="${width - padding}" y2="${y}"
                          class="chart-grid-line"/>

                    <text x="12" y="${y + 4}"
                          class="chart-axis-label">${value}</text>
                `;
            }).join('')}

            <path d="${path}"
                fill="none"
                class="chart-line"
                stroke-linecap="round"
                stroke-linejoin="round"/>

            ${dots}
        </svg>

        <div class="chart-caption">
            <span>${formatDate(points[0].date)}</span>
            <span>${formatDate(points[points.length - 1].date)}</span>
        </div>
    `;
}

function renderSubjectAnalytics() {
    const subjects = getSubjectNames();

    if (!subjects.length) {
        return `
            <div class="empty-state compact">
                <p>Предметная статистика появится после добавления оценок.</p>
            </div>
        `;
    }

    return subjects.map(subject => {
        const grades = state.grades.filter(
            grade => grade.subject === subject
        );

        const average = getAverage(grades);

        return `
            <button class="subject-analytics-card"
                data-subject-analytics="${escapeHTML(subject)}">

                <div class="subject-analytics-info">
                    <strong>${escapeHTML(subject)}</strong>
                    <span>${grades.length} оценок</span>
                </div>

                <div class="subject-analytics-score">
                    <strong>${grades.length ? average.toFixed(2) : '—'}</strong>
                    <span>/ 5</span>
                </div>
            </button>
        `;
    }).join('');
}

function openSubjectAnalytics(subject) {
    const grades = state.grades
        .filter(grade => grade.subject === subject)
        .sort((a, b) => a.date.localeCompare(b.date));

    const average = getAverage(grades);

    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">СТАТИСТИКА ПРЕДМЕТА</p>
                <h2 id="modalTitle">${escapeHTML(subject)}</h2>
            </div>
            <button class="modal-close" data-close-modal>×</button>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <span>Средний балл</span>
                <strong>${grades.length ? average.toFixed(2) : '—'}</strong>
            </div>

            <div class="stat-card">
                <span>Оценок</span>
                <strong>${grades.length}</strong>
            </div>
        </div>

        <div class="modal-section">
            <h3>История оценок</h3>

            ${grades.length
                ? grades.slice().reverse().map(grade => `
                    <div class="mini-list-row">
                        <strong class="grade-number grade-${grade.value}">
                            ${grade.value}
                        </strong>
                        <span>${formatDate(grade.date)}</span>
                    </div>
                `).join('')
                : '<p class="muted">Пока нет оценок по этому предмету.</p>'}
        </div>
    `);
}

/* ============================================================
   15. PROFILE
   ============================================================ */

function renderProfile() {
    const screen = createElement('section', 'screen profile-screen');

    const profile = state.profile;
    const level = getLevel();

    screen.innerHTML = `
        <div class="screen-heading">
            <div>
                <p class="eyebrow">ТВОЙ АККАУНТ</p>
                <h1>Профиль</h1>
            </div>

            <button class="text-button" id="editProfileBtn">
                Изменить
            </button>
        </div>

        <section class="profile-card">
            <div class="profile-avatar-large">
                ${escapeHTML(getInitials())}
            </div>

            <div class="profile-name">
                <h2>
                    ${escapeHTML(profile.firstName || 'Имя')}
                    ${escapeHTML(profile.lastName || '')}
                </h2>

                <p>
                    ${escapeHTML(profile.className || 'Класс не указан')}
                    · ${escapeHTML(profile.schoolYear || '')}
                </p>

                ${profile.specialization
                    ? `<span>${escapeHTML(profile.specialization)}</span>`
                    : ''}
            </div>
        </section>

        ${renderXPCard()}

        <section class="profile-section">
            <div class="section-heading">
                <h2>Учебная статистика</h2>
            </div>

            <div class="stats-grid">
                <div class="stat-card">
                    <span>Средний балл</span>
                    <strong>
                        ${state.grades.length
                            ? getAverage().toFixed(2)
                            : '—'}
                    </strong>
                </div>

                <div class="stat-card">
                    <span>Оценок</span>
                    <strong>${state.grades.length}</strong>
                </div>

                <div class="stat-card">
                    <span>Выполнено ДЗ</span>
                    <strong>
                        ${state.homework.filter(item => item.done).length}
                    </strong>
                </div>

                <div class="stat-card">
                    <span>Достижения</span>
                    <strong>
                        ${state.achievements.filter(item => item.unlocked).length}
                    </strong>
                </div>
            </div>
        </section>

        <section class="profile-section">
            <div class="section-heading">
                <h2>Достижения</h2>
            </div>

            ${renderAchievements()}
        </section>

        <section class="profile-section">
            <div class="section-heading">
                <h2>Домашние задания</h2>

                <button class="text-button" id="addHomeworkBtn">
                    + Добавить
                </button>
            </div>

            <div class="homework-list">
                ${renderHomeworkList(
                    [...state.homework].sort((a, b) =>
                        a.date.localeCompare(b.date)
                    )
                )}
            </div>
        </section>
    `;

    return screen;
}

function openProfileForm() {
    const profile = state.profile;

    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">ЛИЧНЫЕ ДАННЫЕ</p>
                <h2 id="modalTitle">Редактировать профиль</h2>
            </div>

            <button class="modal-close" data-close-modal>×</button>
        </div>

        <form id="profileForm" class="app-form">
            <label>
                Имя
                <input name="firstName"
                    value="${escapeHTML(profile.firstName)}"
                    required maxlength="40">
            </label>

            <label>
                Фамилия
                <input name="lastName"
                    value="${escapeHTML(profile.lastName)}"
                    required maxlength="40">
            </label>

            <label>
                Класс
                <input name="className"
                    value="${escapeHTML(profile.className)}"
                    placeholder="Например, 8 класс" required>
            </label>

            <label>
                Учебный год
                <input name="schoolYear"
                    value="${escapeHTML(profile.schoolYear)}"
                    required>
            </label>

            <label>
                Специализация
                <input name="specialization"
                    value="${escapeHTML(profile.specialization)}"
                    placeholder="Необязательно">
            </label>

            <button class="primary-button" type="submit">
                Сохранить профиль
            </button>
        </form>
    `);

    $('#profileForm').addEventListener('submit', event => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        state.profile = {
            ...state.profile,
            firstName: String(form.get('firstName') || '').trim(),
            lastName: String(form.get('lastName') || '').trim(),
            className: String(form.get('className') || '').trim(),
            schoolYear: String(form.get('schoolYear') || '').trim(),
            specialization: String(form.get('specialization') || '').trim()
        };

        saveData();
        closeModal();
        updateProfileHeader();
        renderCurrentScreen();

        showToast('Профиль обновлён');
    });
}

function updateProfileHeader() {
    setText('#avatarInitials', getInitials());
    setText('#drawerAvatar', getInitials());

    setText(
        '#drawerUserName',
        `${state.profile.firstName} ${state.profile.lastName}`.trim() || 'Пользователь'
    );

    setText(
        '#drawerUserClass',
        state.profile.className || 'Класс не указан'
    );
}

/* ============================================================
   16. MODAL SYSTEM
   ============================================================ */

function openModal(content) {
    const layer = $('#modalLayer');
    const modal = $('#modal');

    if (!layer || !modal) return;

    modal.innerHTML = content;

    layer.hidden = false;
    layer.classList.add('modal-open');

    document.body.classList.add('modal-active');

    requestAnimationFrame(() => {
        modal.classList.add('modal-visible');
    });
}

function closeModal() {
    const layer = $('#modalLayer');
    const modal = $('#modal');

    if (!layer || !modal) return;

    modal.classList.remove('modal-visible');
    layer.classList.remove('modal-open');

    document.body.classList.remove('modal-active');

    setTimeout(() => {
        layer.hidden = true;
        modal.innerHTML = '';
    }, state.settings.reducedMotion ? 0 : 220);
}

/* ============================================================
   17. DRAWER
   ============================================================ */

function openDrawer() {
    const drawer = $('#drawer');
    const scrim = $('#scrim');

    if (!drawer || !scrim) return;

    drawer.classList.add('drawer-open');
    scrim.classList.add('scrim-visible');

    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-active');
}

function closeDrawer() {
    const drawer = $('#drawer');
    const scrim = $('#scrim');

    if (!drawer || !scrim) return;

    drawer.classList.remove('drawer-open');
    scrim.classList.remove('scrim-visible');

    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-active');
}

/* ============================================================
   18. SETTINGS
   ============================================================ */

function renderSettings() {
    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">ПЕРСОНАЛИЗАЦИЯ</p>
                <h2 id="modalTitle">Настройки</h2>
            </div>

            <button class="modal-close" data-close-modal>×</button>
        </div>

        <div class="settings-section">
            <h3>Внешний вид</h3>

            <div class="theme-options">
                ${Object.entries(SOS.themes).map(([key, theme]) => `
                    <button class="theme-option
                        ${state.settings.theme === key ? 'selected' : ''}"
                        data-theme="${key}">

                        <span class="theme-preview theme-${key}"></span>
                        <strong>${theme.name}</strong>
                        ${state.settings.theme === key ? '<span>✓</span>' : ''}
                    </button>
                `).join('')}
            </div>

            <label class="settings-row">
                <span>Акцентный цвет</span>
                <input type="color" id="accentPicker"
                    value="${escapeHTML(state.settings.accent)}">
            </label>
        </div>

        <div class="settings-section">
            <h3>Календарь</h3>

            <label class="settings-row">
                <span>Режим отображения</span>

                <select id="calendarModeSetting">
                    <option value="weekdays"
                        ${state.settings.calendarMode === 'weekdays' ? 'selected' : ''}>
                        Дни недели
                    </option>

                    <option value="dates"
                        ${state.settings.calendarMode === 'dates' ? 'selected' : ''}>
                        Даты
                    </option>
                </select>
            </label>
        </div>

        <div class="settings-section">
            <h3>Уведомления</h3>

            <label class="settings-row">
                <span>Внутренние уведомления</span>
                <input type="checkbox" id="notificationsSetting"
                    ${state.settings.notifications ? 'checked' : ''}>
            </label>
        </div>

        <div class="settings-section">
            <h3>Доступность</h3>

            <label class="settings-row">
                <span>Уменьшить анимацию</span>
                <input type="checkbox" id="motionSetting"
                    ${state.settings.reducedMotion ? 'checked' : ''}>
            </label>
        </div>

        <div class="settings-section">
            <h3>Данные</h3>

            <div class="settings-actions">
                <button class="secondary-button" id="exportDataBtn">
                    Экспортировать данные
                </button>

                <button class="secondary-button" id="importDataBtn">
                    Импортировать данные
                </button>
            </div>

            <p class="muted small">
                Данные сохраняются на этом устройстве.
                Экспорт позволяет создать резервную копию.
            </p>
        </div>
    `);
}

/* ============================================================
   19. SCHEDULE EDITOR
   ============================================================ */

function renderScheduleEditor() {
    const daysHTML = DAYS.map((day, index) => `
        <section class="schedule-editor-day">
            <div class="section-heading">
                <h3>${day}</h3>
                <button class="text-button"
                    data-add-schedule="${index}">
                    + Урок
                </button>
            </div>

            <div class="schedule-editor-list">
                ${(state.schedule[index] || []).map((subject, lessonIndex) => `
                    <div class="schedule-editor-row">
                        <span>${String(lessonIndex + 1).padStart(2, '0')}</span>
                        <strong>${escapeHTML(subject)}</strong>

                        <button class="icon-button"
                            data-edit-schedule="${index}:${lessonIndex}"
                            aria-label="Изменить урок">✎</button>

                        <button class="icon-button"
                            data-delete-schedule="${index}:${lessonIndex}"
                            aria-label="Удалить урок">×</button>
                    </div>
                `).join('')}
            </div>
        </section>
    `).join('');

    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">УПРАВЛЕНИЕ</p>
                <h2 id="modalTitle">Расписание</h2>
            </div>
            <button class="modal-close" data-close-modal>×</button>
        </div>

        <div class="schedule-editor">
            ${daysHTML}
        </div>
    `);
}

function openScheduleItemForm(dayIndex, lessonIndex = null) {
    const existing = lessonIndex !== null
        ? state.schedule[dayIndex][lessonIndex]
        : '';

    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">${getDayName(dayIndex).toUpperCase()}</p>
                <h2 id="modalTitle">
                    ${lessonIndex === null ? 'Добавить урок' : 'Изменить урок'}
                </h2>
            </div>
            <button class="modal-close" data-close-modal>×</button>
        </div>

        <form id="scheduleItemForm" class="app-form">
            <label>
                Название предмета
                <input name="subject"
                    value="${escapeHTML(existing)}"
                    placeholder="Например, Математика"
                    required maxlength="80">
            </label>

            <button class="primary-button" type="submit">
                Сохранить
            </button>
        </form>
    `);

    $('#scheduleItemForm').addEventListener('submit', event => {
        event.preventDefault();

        const subject = new FormData(event.currentTarget)
            .get('subject')
            .toString()
            .trim();

        if (!subject) return;

        if (lessonIndex === null) {
            state.schedule[dayIndex].push(subject);
        } else {
            state.schedule[dayIndex][lessonIndex] = subject;
        }

        saveData();
        renderScheduleEditor();
        showToast('Расписание обновлено');
    });
}

/* ============================================================
   20. NOTIFICATIONS SCREEN
   ============================================================ */

function renderNotifications() {
    const notifications = state.notifications;

    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">ЦЕНТР УВЕДОМЛЕНИЙ</p>
                <h2 id="modalTitle">Уведомления</h2>
            </div>

            <button class="modal-close" data-close-modal>×</button>
        </div>

        <div class="notification-actions">
            <button class="text-button" id="markAllReadBtn">
                Прочитать все
            </button>
            <button class="text-button" id="clearNotificationsBtn">
                Очистить
            </button>
        </div>

        <div class="notification-list">
            ${notifications.length
                ? notifications.map(item => `
                    <article class="notification-card
                        ${item.read ? 'read' : 'unread'}">

                        <div class="notification-type">
                            ${item.type === 'grade' ? '★'
                                : item.type === 'homework' ? '✓'
                                : item.type === 'achievement' ? '✦'
                                : item.type === 'level' ? '◆'
                                : '•'}
                        </div>

                        <div>
                            <strong>${escapeHTML(item.title)}</strong>
                            <p>${escapeHTML(item.description)}</p>
                            <small>
                                ${new Date(item.date).toLocaleString('ru-RU')}
                            </small>
                        </div>
                    </article>
                `).join('')
                : `
                    <div class="empty-state">
                        <h3>Пока тихо</h3>
                        <p>Здесь появятся важные события.</p>
                    </div>
                `}
        </div>
    `);

    state.notifications.forEach(item => {
        item.read = true;
    });

    saveData();
    updateNotificationIndicator();
}

/* ============================================================
   21. WHAT'S NEW
   ============================================================ */

function renderWhatsNew() {
    openModal(`
        <div class="modal-header">
            <div>
                <p class="eyebrow">РЕЛИЗ 3.0.0</p>
                <h2 id="modalTitle">Что нового?</h2>
            </div>

            <button class="modal-close" data-close-modal>×</button>
        </div>

        <div class="release-hero">
            <span class="release-version">3.0</span>
            <h3>School OS 3.0</h3>
            <p>Новая версия твоего учебного пространства.</p>
        </div>

        <div class="release-list">
            <article>
                <span>01</span>
                <div>
                    <strong>Новый интерфейс</strong>
                    <p>Обновлённая визуальная система, темы и плавная навигация.</p>
                </div>
            </article>

            <article>
                <span>02</span>
                <div>
                    <strong>Учебная статистика</strong>
                    <p>Средний балл, динамика оценок и статистика по предметам.</p>
                </div>
            </article>

            <article>
                <span>03</span>
                <div>
                    <strong>Система прогресса</strong>
                    <p>XP, уровни и достижения за учебные результаты.</p>
                </div>
            </article>

            <article>
                <span>04</span>
                <div>
                    <strong>Домашние задания</strong>
                    <p>Создание, редактирование и отметка выполненных заданий.</p>
                </div>
            </article>

            <article>
                <span>05</span>
                <div>
                    <strong>Персонализация</strong>
                    <p>Настраиваемая тема, акцентный цвет и календарь.</p>
                </div>
            </article>
        </div>

        <p class="muted small">
            Версия ${SOS.version}
        </p>
    `);
}


/* ============================================================
   22. ONBOARDING — FIXED FOR CURRENT HTML
   ============================================================ */

function showOnboardingStep(stepId) {
    const onboarding = document.getElementById('onboarding');
    const application = document.getElementById('application');

    if (onboarding) onboarding.hidden = false;
    if (application) application.hidden = true;

    document.querySelectorAll('.onboarding-step').forEach(step => {
        step.classList.toggle('active', step.id === stepId);
    });

    const nav = document.getElementById('bottomNav');
    if (nav) nav.hidden = true;
}

function renderWelcome() {
    showOnboardingStep('welcomeStep');
}

function renderRegistration() {
    showOnboardingStep('registrationStep');
}

function renderProfileConfirmation() {
    const profile = state.profile;

    const initials = (
        (profile.firstName?.[0] || '') +
        (profile.lastName?.[0] || '')
    ).toUpperCase();

    const previewAvatar = document.getElementById('previewAvatar');
    const previewName = document.getElementById('previewName');
    const previewClass = document.getElementById('previewClass');
    const previewYear = document.getElementById('previewYear');
    const previewSpecialization =
        document.getElementById('previewSpecialization');

    if (previewAvatar) previewAvatar.textContent = initials || '?';

    if (previewName) {
        previewName.textContent =
            `${profile.firstName} ${profile.lastName}`;
    }

    if (previewClass) {
        previewClass.textContent = profile.className;
    }

    if (previewYear) {
        previewYear.textContent = profile.schoolYear;
    }

    if (previewSpecialization) {
        previewSpecialization.textContent =
            profile.specialization || 'Общая';
    }

    showOnboardingStep('profileConfirmStep');
}

function bindOnboardingEvents() {
    const startButton = document.getElementById('startOnboarding');
    const registrationForm =
        document.getElementById('registrationForm');
    const editButton = document.getElementById('editRegistration');
    const confirmButton = document.getElementById('confirmProfile');

    if (startButton && !startButton.dataset.bound) {
        startButton.dataset.bound = 'true';

        startButton.addEventListener('click', () => {
            renderRegistration();
        });
    }

    if (registrationForm && !registrationForm.dataset.bound) {
        registrationForm.dataset.bound = 'true';

        registrationForm.addEventListener('submit', event => {
            event.preventDefault();

            const form = new FormData(registrationForm);

            const firstName = String(
                form.get('firstName') || ''
            ).trim();

            const lastName = String(
                form.get('lastName') || ''
            ).trim();

            const schoolClass = String(
                form.get('schoolClass') || ''
            ).trim();

            const schoolYear = String(
                form.get('schoolYear') || ''
            ).trim();

            const specialization = String(
                form.get('specialization') || 'Общая'
            ).trim();

            if (
                !firstName ||
                !lastName ||
                !schoolClass ||
                !schoolYear
            ) {
                alert('Заполни все обязательные поля.');
                return;
            }

            state.profile = {
                firstName,
                lastName,
                className: `${schoolClass} класс`,
                schoolYear: schoolYear.replace('/', '–'),
                specialization,
                avatar: ''
            };

            renderProfileConfirmation();
        });
    }

    if (editButton && !editButton.dataset.bound) {
        editButton.dataset.bound = 'true';

        editButton.addEventListener('click', () => {
            renderRegistration();
        });
    }

    if (confirmButton && !confirmButton.dataset.bound) {
        confirmButton.dataset.bound = 'true';

        confirmButton.addEventListener('click', () => {
            if (
                !state.profile.firstName ||
                !state.profile.lastName
            ) {
                renderRegistration();
                return;
            }

            state.onboardingComplete = true;
            state.selectedTab = 'home';
            state.selectedDay = getTodayDay();

            saveData();

            const onboarding =
                document.getElementById('onboarding');

            const application =
                document.getElementById('application');

            if (onboarding) onboarding.hidden = true;
            if (application) application.hidden = false;

            initializeApplication();

            showToast('Добро пожаловать в School OS 3.0');
        });
    }
}
/* ============================================================
   23. EXPORT / IMPORT
   ============================================================ */

function exportData() {
    const backup = {
        application: 'School OS',
        version: SOS.version,
        exportedAt: new Date().toISOString(),
        data: state
    };

    const blob = new Blob(
        [JSON.stringify(backup, null, 2)],
        { type: 'application/json' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `school-os-backup-${todayISO()}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    showToast('Резервная копия подготовлена');
}

function importData(file) {
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
        showToast('Файл слишком большой');
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        try {
            const parsed = JSON.parse(reader.result);

            const imported = parsed.data || parsed;

            if (
                !imported ||
                typeof imported !== 'object' ||
                !imported.profile ||
                !Array.isArray(imported.grades) ||
                !Array.isArray(imported.homework)
            ) {
                throw new Error('Неверный формат резервной копии');
            }

            const confirmation = window.confirm(
                'Импорт заменит текущие данные School OS. Продолжить?'
            );

            if (!confirmation) return;

            state = {
                ...createInitialData(),
                ...imported,
                achievements: mergeAchievements(
                    imported.achievements || []
                )
            };

            saveData();
            applyTheme();
            updateProfileHeader();
            closeModal();
            renderCurrentScreen();

            showToast('Данные успешно импортированы');
        } catch (error) {
            console.error(error);
            showToast('Не удалось прочитать резервную копию');
        }
    };

    reader.onerror = () => {
        showToast('Ошибка чтения файла');
    };

    reader.readAsText(file);
}

/* ============================================================
   24. EVENT DELEGATION
   ============================================================ */

function bindEvents() {
    document.addEventListener('click', event => {
        const target = event.target.closest('button');

        if (!target) return;

        if (target.dataset.tab) {
            navigate(target.dataset.tab);
            return;
        }

        if (target.id === 'menuBtn') {
            openDrawer();
            return;
        }

        if (target.id === 'closeDrawer' ||
            target.id === 'scrim') {
            closeDrawer();
            return;
        }

        if (target.id === 'avatarBtn') {
            navigate('profile');
            return;
        }

        if (target.id === 'notificationsBtn') {
            renderNotifications();
            return;
        }

        if (target.hasAttribute('data-close-modal')) {
            closeModal();
            return;
        }

        if (target.id === 'calendarModeBtn') {
            state.settings.calendarMode =
                state.settings.calendarMode === 'weekdays'
                    ? 'dates'
                    : 'weekdays';

            saveData();
            renderCurrentScreen();
            return;
        }

        if (target.dataset.day !== undefined) {
            state.selectedDay = Number(target.dataset.day);

            saveData();
            renderCurrentScreen();
            return;
        }

        if (target.dataset.date) {
            state.selectedDate = target.dataset.date;

            const date = new Date(
                target.dataset.date + 'T12:00:00'
            );

            const day = date.getDay();

            if (day >= 1 && day <= 5) {
                state.selectedDay = day - 1;
            }

            saveData();
            renderCurrentScreen();
            return;
        }

        if (target.dataset.calendarShift) {
            state.calendarOffset += Number(
                target.dataset.calendarShift
            );

            renderCurrentScreen();
            return;
        }

        if (target.id === 'addGradeBtn' ||
            target.id === 'emptyAddGrade') {
            openGradeForm();
            return;
        }

        if (target.id === 'addHomeworkBtn') {
            openHomeworkForm();
            return;
        }

        if (target.id === 'editProfileBtn') {
            openProfileForm();
            return;
        }

        if (target.dataset.addGrade !== undefined) {
            openGradeForm(null, target.dataset.addGrade);
            return;
        }

        if (target.dataset.addHomework !== undefined) {
            openHomeworkForm(null, target.dataset.addHomework);
            return;
        }

        if (target.dataset.editGrade) {
            const grade = state.grades.find(
                item => item.id === target.dataset.editGrade
            );

            if (grade) openGradeForm(grade);
            return;
        }

        if (target.dataset.deleteGrade) {
            deleteGrade(target.dataset.deleteGrade);
            return;
        }

        if (target.dataset.editHomework) {
            const task = state.homework.find(
                item => item.id === target.dataset.editHomework
            );

            if (task) openHomeworkForm(task);
            return;
        }

        if (target.dataset.deleteHomework) {
            deleteHomework(target.dataset.deleteHomework);
            return;
        }

        if (target.dataset.subjectAnalytics) {
            openSubjectAnalytics(target.dataset.subjectAnalytics);
            return;
        }

        if (target.dataset.theme) {
            changeTheme(target.dataset.theme);
            renderSettings();
            return;
        }

        if (target.dataset.addSchedule !== undefined) {
            openScheduleItemForm(
                Number(target.dataset.addSchedule)
            );
            return;
        }

        if (target.dataset.editSchedule) {
            const [day, index] = target.dataset.editSchedule
                .split(':')
                .map(Number);

            openScheduleItemForm(day, index);
            return;
        }

        if (target.dataset.deleteSchedule) {
            const [day, index] = target.dataset.deleteSchedule
                .split(':')
                .map(Number);

            if (window.confirm('Удалить этот урок из расписания?')) {
                state.schedule[day].splice(index, 1);
                saveData();
                renderScheduleEditor();
            }

            return;
        }

        if (target.id === 'markAllReadBtn') {
            state.notifications.forEach(item => {
                item.read = true;
            });

            saveData();
            updateNotificationIndicator();
            renderNotifications();
            return;
        }

        if (target.id === 'clearNotificationsBtn') {
            if (window.confirm('Удалить все уведомления?')) {
                state.notifications = [];
                saveData();
                updateNotificationIndicator();
                renderNotifications();
            }

            return;
        }

        if (target.id === 'exportDataBtn') {
            exportData();
            return;
        }

        if (target.id === 'importDataBtn') {
            $('#importFile')?.click();
            return;
        }

        if (target.id === 'welcomeContinue') {
            renderRegistration();
            return;
        }

        const drawerLink = target.closest('.drawer-link');

        if (drawerLink) {
            const screen = drawerLink.dataset.screen;

            closeDrawer();

            if (screen === 'settings') renderSettings();
            if (screen === 'schedule') renderScheduleEditor();
            if (screen === 'notifications') renderNotifications();
            if (screen === 'whatsnew') renderWhatsNew();

            return;
        }
    });

    document.addEventListener('change', event => {
        const target = event.target;

        if (target.matches('[data-toggle-homework]')) {
            toggleHomework(target.dataset.toggleHomework);
            return;
        }

        if (target.id === 'gradeSubjectFilter' ||
            target.id === 'gradeSort') {
            renderGradeList();
            return;
        }

        if (target.id === 'analyticsPeriod') {
            const chart = $('#gradeDynamics');

            if (chart) {
                chart.innerHTML = renderDynamicsChart(target.value);
            }

            return;
        }

        if (target.id === 'accentPicker') {
            changeAccent(target.value);
            return;
        }

        if (target.id === 'calendarModeSetting') {
            state.settings.calendarMode = target.value;

            saveData();
            renderSettings();
            return;
        }

        if (target.id === 'notificationsSetting') {
            state.settings.notifications = target.checked;

            saveData();
            showToast('Настройки уведомлений сохранены');
            return;
        }

        if (target.id === 'motionSetting') {
            state.settings.reducedMotion = target.checked;

            applyTheme();
            saveData();
            return;
        }

        if (target.id === 'importFile') {
            importData(target.files?.[0]);
            target.value = '';
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeModal();
            closeDrawer();
        }
    });

    $('#modalLayer')?.addEventListener('click', event => {
        if (event.target.id === 'modalLayer') {
            closeModal();
        }
    });
}

/* ============================================================
   25. DELETE OPERATIONS
   ============================================================ */

function deleteGrade(id) {
    const grade = state.grades.find(item => item.id === id);

    if (!grade) return;

    if (!window.confirm(
        `Удалить оценку ${grade.value} по предмету «${grade.subject}»?`
    )) {
        return;
    }

    state.grades = state.grades.filter(
        item => item.id !== id
    );

    checkAchievements();
    saveData();
    renderCurrentScreen();

    showToast('Оценка удалена');
}

function deleteHomework(id) {
    const task = state.homework.find(item => item.id === id);

    if (!task) return;

    if (!window.confirm(
        `Удалить домашнее задание «${task.title}»?`
    )) {
        return;
    }

    state.homework = state.homework.filter(
        item => item.id !== id
    );

    saveData();
    renderCurrentScreen();

    showToast('Задание удалено');
}

/* ============================================================
   26. APPLICATION INITIALIZATION
   ============================================================ */

function initializeApplication() {
    applyTheme();
    updateProfileHeader();
    updateNotificationIndicator();

    const nav = $('#bottomNav');

    if (nav) {
        nav.hidden = false;
    }

    $$('.nav-item').forEach(item => {
        const active = item.dataset.tab === state.selectedTab;

        item.classList.toggle('active', active);
    });

    bindEvents();

    renderCurrentScreen();

    window.addEventListener('resize', () => {
        moveNavigationIndicator(state.selectedTab);
    });

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            saveData();
            updateNotificationIndicator();
        }
    });

    checkAchievements();
}


/* ============================================================
   27. STARTUP — FIXED INITIALIZATION
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen =
        document.getElementById('appLoading');

    const onboarding =
        document.getElementById('onboarding');

    const application =
        document.getElementById('application');

    try {
        // Подключаем обработчики регистрации.
        bindOnboardingEvents();

        // Проверяем, действительно ли профиль заполнен.
        const hasProfile =
            Boolean(
                state.profile &&
                state.profile.firstName &&
                state.profile.lastName &&
                state.profile.className
            );

        // Без завершённой регистрации всегда показываем welcome.
        if (!state.onboardingComplete || !hasProfile) {
            state.onboardingComplete = false;

            if (application) application.hidden = true;

            renderWelcome();
        } else {
            // Зарегистрированный пользователь попадает в приложение.
            if (onboarding) onboarding.hidden = true;
            if (application) application.hidden = false;

            initializeApplication();
        }

        console.info(
            `%cSchool OS ${SOS.version} — READY`,
            'font-weight:bold;font-size:14px;'
        );

    } catch (error) {
        console.error(
            'School OS startup error:',
            error
        );

        // При ошибке не оставляем пользователя на вечной заставке.
        if (application) application.hidden = true;

        if (onboarding) {
            onboarding.hidden = false;
            renderWelcome();
        }

        alert(
            'Не удалось полностью запустить School OS. ' +
            'Подробности доступны в консоли браузера.'
        );

    } finally {
        // Заставка больше не блокирует интерфейс.
        if (loadingScreen) {
            loadingScreen.hidden = true;
            loadingScreen.setAttribute('aria-hidden', 'true');
        }
    }
});
