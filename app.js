
/* =========================================================
   SCHOOL OS 3.0
   Main application logic
   Vanilla JavaScript
========================================================= */

(() => {
    "use strict";

    /* =====================================================
       CONFIGURATION
    ===================================================== */

    const STORAGE_KEY = "schoolOS_3_0";

    // Все настройки XP и уровней находятся здесь.
    const XP_CONFIG = {
        homework: 20,
        excellentGrade: 15,
        levelBase: 100,
        levelGrowth: 50
    };

    const THEMES = ["graphite", "silver", "dark-blue"];

    const ACCENTS = [
        "#8e9baa",
        "#8297cf",
        "#8aa995",
        "#b59bca",
        "#c69c83"
    ];

    const DAYS = [
        "Понедельник",
        "Вторник",
        "Среда",
        "Четверг",
        "Пятница"
    ];

    const DEFAULT_SCHEDULE = [
        [
            "Английский язык",
            "Кембридж",
            "Геометрия",
            "Основы дизайна",
            "Русский язык",
            "Литература",
            "Прогулка / обед",
            "История"
        ],
        [
            "Алгебра",
            "Химия",
            "Биология",
            "География",
            "Физика",
            "Теория вероятности",
            "Прогулка / обед",
            "Обществознание"
        ],
        [
            "Алгебра",
            "Английский язык",
            "Русский язык",
            "Литература",
            "Информатика",
            "ОБЗР",
            "Прогулка / обед",
            "История"
        ],
        [
            "Биология",
            "Геометрия",
            "География",
            "История",
            "Химия",
            "Кембридж",
            "Прогулка / обед",
            "Теннис"
        ],
        [
            "Физкультура",
            "Русский язык",
            "Физика",
            "Алгебра",
            "Английский язык",
            "Музыка",
            "Прогулка / обед",
            "Технология ИКТ"
        ]
    ];

    const ACHIEVEMENTS = [
        {
            id: "first-grade",
            name: "Первый результат",
            description: "Добавь свою первую оценку.",
            icon: "graduation-cap",
            rarity: "common",
            condition: "Получить первую оценку.",
            requirement: "Добавь хотя бы одну оценку.",
            type: "grades",
            target: 1
        },
        {
            id: "five-grades",
            name: "Первые пять",
            description: "Собери первые пять оценок.",
            icon: "book-open",
            rarity: "common",
            condition: "Добавить 5 оценок.",
            requirement: "Добавь ещё оценки в журнал.",
            type: "grades",
            target: 5
        },
        {
            id: "ten-grades",
            name: "Учебный ритм",
            description: "В твоём журнале уже десять оценок.",
            icon: "library",
            rarity: "common",
            condition: "Добавить 10 оценок.",
            requirement: "Добавь 10 оценок.",
            type: "grades",
            target: 10
        },
        {
            id: "first-five",
            name: "Отличный старт",
            description: "Получи свою первую пятёрку.",
            icon: "star",
            rarity: "common",
            condition: "Получить оценку 5.",
            requirement: "Получи пятёрку по любому предмету.",
            type: "fives",
            target: 1
        },
        {
            id: "five-fives",
            name: "Отличник",
            description: "Получи пять пятёрок.",
            icon: "award",
            rarity: "rare",
            condition: "Получить 5 пятёрок.",
            requirement: "Собери пять пятёрок.",
            type: "fives",
            target: 5
        },
        {
            id: "first-homework",
            name: "Дело сделано",
            description: "Выполни первое домашнее задание.",
            icon: "check-circle",
            rarity: "common",
            condition: "Выполнить задание.",
            requirement: "Выполни первое домашнее задание.",
            type: "completed",
            target: 1
        },
        {
            id: "five-homework",
            name: "Дисциплина",
            description: "Выполни пять домашних заданий.",
            icon: "clipboard-check",
            rarity: "common",
            condition: "Выполнить 5 заданий.",
            requirement: "Выполни ещё задания.",
            type: "completed",
            target: 5
        },
        {
            id: "ten-homework",
            name: "Системный подход",
            description: "Выполни десять домашних заданий.",
            icon: "target",
            rarity: "rare",
            condition: "Выполнить 10 заданий.",
            requirement: "Выполни 10 заданий.",
            type: "completed",
            target: 10
        },
        {
            id: "first-level",
            name: "Новый уровень",
            description: "Достигни второго уровня.",
            icon: "trending-up",
            rarity: "common",
            condition: "Достичь уровня 2.",
            requirement: "Получи достаточно XP.",
            type: "level",
            target: 2
        },
        {
            id: "level-five",
            name: "Пятый уровень",
            description: "Достигни пятого уровня.",
            icon: "medal",
            rarity: "rare",
            condition: "Достичь уровня 5.",
            requirement: "Продолжай получать опыт.",
            type: "level",
            target: 5
        },
        {
            id: "all-subjects",
            name: "Разносторонний",
            description: "Получи оценки по пяти разным предметам.",
            icon: "shapes",
            rarity: "rare",
            condition: "Оценки по 5 предметам.",
            requirement: "Добавь оценки по разным предметам.",
            type: "subjects",
            target: 5
        },
        {
            id: "secret-perfect",
            name: "Безупречная серия",
            description: "Получи десять пятёрок.",
            icon: "crown",
            rarity: "secret",
            condition: "Получить 10 пятёрок.",
            requirement: "Собери десять пятёрок.",
            type: "fives",
            target: 10,
            unlock: "five-fives"
        }
    ];


    /* =====================================================
       STATE
    ===================================================== */

    function createInitialState() {
        return {
            version: 3,

            onboardingComplete: false,

            profile: {
                firstname: "",
                lastname: "",
                class: "8",
                year: "2026/2027",
                specialization: "Общий",
                avatar: ""
            },

            settings: {
                theme: "graphite",
                accent: "#8e9baa",
                calendarMode: "weekdays",
                notifications: true
            },

            schedule: DEFAULT_SCHEDULE.map(day => [...day]),

            grades: [],
            homework: [],

            xp: 0,
            xpEvents: [],

            achievements: [],

            notifications: [],

            lastVisit: new Date().toISOString()
        };
    }

    let state = loadState();

    let currentTab = "home";
    let currentDate = new Date();
    let selectedDay = 0;

    let selectedSubject = null;
    let selectedLesson = null;

    let scheduleEditorDay = 0;
    let scheduleDraft = null;

    let analyticsPeriod = "all";
    let achievementCategory = "all";
    let homeworkFilter = "all";

    let confirmationCallback = null;


    /* =====================================================
       STORAGE
    ===================================================== */

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);

            if (!raw) {
                return createInitialState();
            }

            const parsed = JSON.parse(raw);
            const defaults = createInitialState();

            return {
                ...defaults,
                ...parsed,

                profile: {
                    ...defaults.profile,
                    ...(parsed.profile || {})
                },

                settings: {
                    ...defaults.settings,
                    ...(parsed.settings || {})
                },

                schedule: Array.isArray(parsed.schedule)
                    ? parsed.schedule
                    : defaults.schedule,

                grades: Array.isArray(parsed.grades)
                    ? parsed.grades
                    : [],

                homework: Array.isArray(parsed.homework)
                    ? parsed.homework
                    : [],

                xp: Number(parsed.xp) || 0,

                xpEvents: Array.isArray(parsed.xpEvents)
                    ? parsed.xpEvents
                    : [],

                achievements: Array.isArray(parsed.achievements)
                    ? parsed.achievements
                    : [],

                notifications: Array.isArray(parsed.notifications)
                    ? parsed.notifications
                    : []
            };
        } catch (error) {
            console.error("Не удалось загрузить данные:", error);
            return createInitialState();
        }
    }

    function saveState() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(state)
            );
        } catch (error) {
            console.error("Ошибка сохранения:", error);
            toast("Не удалось сохранить данные.", "error");
        }
    }


    /* =====================================================
       DOM HELPERS
    ===================================================== */

    const $ = (selector, root = document) =>
        root.querySelector(selector);

    const $$ = (selector, root = document) =>
        [...root.querySelectorAll(selector)];

    function byId(id) {
        return document.getElementById(id);
    }

    function setText(id, value) {
        const element = byId(id);
        if (element) element.textContent = value;
    }

    function show(element) {
        if (element) element.classList.remove("hidden");
    }

    function hide(element) {
        if (element) element.classList.add("hidden");
    }

    function setHTML(id, html) {
        const element = byId(id);
        if (element) element.innerHTML = html;
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function uid() {
        return crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }

    function todayISO() {
        const date = new Date();
        date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
        return date.toISOString().slice(0, 10);
    }

    function formatDate(dateString, options = {}) {
        if (!dateString) return "—";

        const date = new Date(`${dateString}T12:00:00`);

        if (Number.isNaN(date.getTime())) return "—";

        return date.toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
            ...options
        });
    }

    function getMonday(date) {
        const result = new Date(date);
        const day = result.getDay() || 7;

        result.setDate(result.getDate() - day + 1);
        result.setHours(12, 0, 0, 0);

        return result;
    }

    function addDays(date, amount) {
        const result = new Date(date);
        result.setDate(result.getDate() + amount);
        return result;
    }

    function weekdayIndex(date) {
        return (date.getDay() + 6) % 7;
    }

    function getAllSubjects() {
        const subjects = new Set();

        state.schedule.forEach(day => {
            day.forEach(subject => {
                if (subject && subject !== "Прогулка / обед") {
                    subjects.add(subject);
                }
            });
        });

        state.grades.forEach(grade => subjects.add(grade.subject));
        state.homework.forEach(task => subjects.add(task.subject));

        return [...subjects].filter(Boolean).sort((a, b) =>
            a.localeCompare(b, "ru")
        );
    }

    function getAverage(grades) {
        if (!grades.length) return null;

        const total = grades.reduce(
            (sum, grade) => sum + Number(grade.value),
            0
        );

        return total / grades.length;
    }

    function formatAverage(value) {
        return value === null || value === undefined
            ? "—"
            : value.toFixed(2);
    }

    function getLevelInfo(xp = state.xp) {
        let level = 1;
        let remaining = xp;

        while (remaining >= XP_CONFIG.levelBase +
            (level - 1) * XP_CONFIG.levelGrowth) {

            remaining -= XP_CONFIG.levelBase +
                (level - 1) * XP_CONFIG.levelGrowth;

            level++;
        }

        const required = XP_CONFIG.levelBase +
            (level - 1) * XP_CONFIG.levelGrowth;

        return {
            level,
            current: remaining,
            required,
            remaining: required - remaining,
            progress: Math.min(100, remaining / required * 100)
        };
    }


    /* =====================================================
       TOASTS
    ===================================================== */

    function toast(message, type = "success") {
        const container = byId("toast-container");
        if (!container) return;

        const item = document.createElement("div");
        item.className = `toast toast-${type}`;
        item.textContent = message;

        container.appendChild(item);

        requestAnimationFrame(() => {
            item.classList.add("visible");
        });

        setTimeout(() => {
            item.classList.remove("visible");

            setTimeout(() => item.remove(), 300);
        }, 3000);
    }


    /* =====================================================
       ICONS
    ===================================================== */

    function refreshIcons() {
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }


    /* =====================================================
       NAVIGATION
    ===================================================== */

    const PAGE_IDS = {
        home: "home-tab",
        grades: "grades-tab",
        analytics: "analytics-tab",
        profile: "profile-tab",
        "subject-detail": "subject-detail-screen",
        achievements: "achievements-screen",
        settings: "settings-screen",
        "schedule-editor": "schedule-editor-screen",
        "whats-new": "whats-new-screen",
        notifications: "notifications-screen",
        homework: "homework-screen"
    };

    function navigate(page) {
        const targetId = PAGE_IDS[page];
        if (!targetId) return;

        currentTab = page;

        $$(".tab-screen").forEach(screen => {
            screen.classList.toggle("active", screen.id === targetId);
            screen.classList.toggle("hidden", screen.id !== targetId);
        });

        $$(".nav-item").forEach((item, index) => {
            const active = item.dataset.target === page;

            item.classList.toggle("active", active);

            if (active) {
                item.setAttribute("aria-current", "page");
            } else {
                item.removeAttribute("aria-current");
            }

            if (active) {
                const indicator = byId("navigation-indicator");
                if (indicator) {
                    indicator.style.setProperty("--nav-index", index);
                }
            }
        });

        const bottomNav = byId("bottom-navigation");

        if (bottomNav) {
            bottomNav.classList.toggle(
                "nav-hidden",
                !["home", "grades", "analytics", "profile"].includes(page)
            );
        }

        closeSidebar();

        renderCurrentPage();
        refreshIcons();

        if (byId("app-content")) {
            byId("app-content").scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    }

    function renderCurrentPage() {
        switch (currentTab) {
            case "home":
                renderCalendar();
                renderLessons();
                break;

            case "grades":
                renderGrades();
                break;

            case "analytics":
                renderAnalytics();
                break;

            case "profile":
                renderProfile();
                break;

            case "subject-detail":
                renderSubjectDetail();
                break;

            case "achievements":
                renderAchievements();
                break;

            case "schedule-editor":
                renderScheduleEditor();
                break;

            case "notifications":
                renderNotifications();
                break;

            case "homework":
                renderHomework();
                break;
        }
    }


    /* =====================================================
       ONBOARDING
    ===================================================== */

    function showScreen(id) {
        [
            "welcome-screen",
            "registration-screen",
            "profile-setup-screen"
        ].forEach(screenId => {
            const element = byId(screenId);
            if (!element) return;

            element.classList.toggle("hidden", screenId !== id);
        });

        hide(byId("main-app"));
    }

    function finishOnboarding() {
        state.onboardingComplete = true;
        saveState();

        hide(byId("welcome-screen"));
        hide(byId("registration-screen"));
        hide(byId("profile-setup-screen"));

        show(byId("main-app"));

        applySettings();
        renderEverything();
        navigate("home");
    }

    function handleRegistration(event) {
        event.preventDefault();

        const firstname = byId("register-firstname").value.trim();
        const lastname = byId("register-lastname").value.trim();
        const studentClass = byId("register-class").value;
        const year = byId("register-year").value;
        const specialization = byId("register-specialization").value;

        if (!firstname || !lastname || !studentClass ||
            !year || !specialization) {
            toast("Заполни все поля.", "error");
            return;
        }

        state.profile = {
            ...state.profile,
            firstname,
            lastname,
            class: studentClass,
            year,
            specialization
        };

        saveState();

        showScreen("profile-setup-screen");
    }

    function handleAvatar(file) {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast("Выбери файл изображения.", "error");
            return;
        }

        if (file.size > 3 * 1024 * 1024) {
            toast("Размер фотографии не должен превышать 3 МБ.", "error");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            state.profile.avatar = reader.result;

            saveState();
            renderAvatars();

            const preview = byId("setup-avatar-preview");

            if (preview) {
                preview.innerHTML = `
                    <img src="${reader.result}" alt="Аватар">
                `;
            }

            toast("Фотография обновлена.");
        };

        reader.readAsDataURL(file);
    }


    /* =====================================================
       PROFILE
    ===================================================== */

    function renderAvatars() {
        const avatar = state.profile.avatar;

        const pairs = [
            ["topbar-avatar-image", "topbar-avatar"],
            ["profile-avatar-image", "profile-avatar"],
            ["sidebar-avatar-image", "sidebar-avatar"]
        ];

        pairs.forEach(([imageId, wrapperId]) => {
            const image = byId(imageId);
            const wrapper = byId(wrapperId);

            if (!image || !wrapper) return;

            if (avatar) {
                image.src = avatar;
                show(image);
                const icon = $("i", wrapper);
                if (icon) hide(icon);
            } else {
                image.removeAttribute("src");
                hide(image);

                const icon = $("i", wrapper);
                if (icon) show(icon);
            }
        });
    }

    function renderProfile() {
        const profile = state.profile;
        const fullName = `${profile.firstname} ${profile.lastname}`.trim();

        setText("profile-fullname", fullName || "Пользователь");
        setText("profile-class", `${profile.class} класс`);
        setText("profile-specialization", profile.specialization);

        setText("profile-info-firstname", profile.firstname || "—");
        setText("profile-info-lastname", profile.lastname || "—");
        setText("profile-info-year", profile.year || "—");
        setText("profile-info-specialization", profile.specialization || "—");

        setText("sidebar-user-name", fullName || "Пользователь");
        setText("sidebar-user-class", `${profile.class} класс`);

        const level = getLevelInfo();

        setText("profile-level", level.level);
        setText("profile-xp", `${state.xp} XP`);
        setText(
            "profile-xp-next",
            `${level.remaining} XP до следующего уровня`
        );

        const progress = byId("profile-xp-progress");
        const fill = byId("profile-xp-fill");

        if (progress) {
            progress.setAttribute(
                "aria-valuenow",
                Math.round(level.progress)
            );
        }

        if (fill) {
            fill.style.width = `${level.progress}%`;
        }

        const completed = state.homework.filter(task => task.completed).length;
        const unlocked = state.achievements.length;

        setText("profile-average", formatAverage(getAverage(state.grades)));
        setText("profile-grades-count", state.grades.length);
        setText("profile-tasks-count", completed);
        setText("profile-achievements-count", unlocked);

        renderAchievementPreview();
        renderAvatars();
    }

    function openProfileEditor() {
        byId("edit-firstname").value = state.profile.firstname;
        byId("edit-lastname").value = state.profile.lastname;
        byId("edit-class").value = state.profile.class;
        byId("edit-year").value = state.profile.year;
        byId("edit-specialization").value = state.profile.specialization;

        openModal("profile-modal-overlay");
    }

    function handleProfileEdit(event) {
        event.preventDefault();

        state.profile.firstname = byId("edit-firstname").value.trim();
        state.profile.lastname = byId("edit-lastname").value.trim();
        state.profile.class = byId("edit-class").value;
        state.profile.year = byId("edit-year").value;
        state.profile.specialization = byId("edit-specialization").value;

        saveState();
        closeModal("profile-modal-overlay");

        renderProfile();
        toast("Профиль обновлён.");
    }


    /* =====================================================
       THEMES AND SETTINGS
    ===================================================== */

    function applySettings() {
        const theme = THEMES.includes(state.settings.theme)
            ? state.settings.theme
            : "graphite";

        document.documentElement.dataset.theme = theme;

        document.documentElement.style.setProperty(
            "--accent",
            state.settings.accent
        );

        $$(".theme-option").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.theme === theme
            );
        });

        $$(".accent-option").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.accent === state.settings.accent
            );
        });

        $$(".calendar-mode-option").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.calendarMode === state.settings.calendarMode
            );
        });

        const notificationToggle = byId("internal-notifications-toggle");

        if (notificationToggle) {
            notificationToggle.checked = state.settings.notifications;
        }

        const colorInput = byId("custom-accent-color");

        if (colorInput) {
            colorInput.value = state.settings.accent;
        }

        renderCalendar();
    }

    function changeTheme(theme) {
        if (!THEMES.includes(theme)) return;

        state.settings.theme = theme;

        saveState();
        applySettings();

        toast(`Тема ${theme} применена.`);
    }

    function changeAccent(color) {
        if (!/^#[0-9a-f]{6}$/i.test(color)) return;

        state.settings.accent = color;

        saveState();
        applySettings();
    }

    function changeCalendarMode(mode) {
        if (!["weekdays", "dates"].includes(mode)) return;

        state.settings.calendarMode = mode;

        saveState();
        applySettings();
        renderCalendar();

        toast("Режим календаря изменён.");
    }


    /* =====================================================
       CALENDAR
    ===================================================== */

    function renderCalendar() {
        const mode = state.settings.calendarMode;

        const weekdays = byId("calendar-weekdays");
        const dates = byId("calendar-dates");
        const controls = byId("calendar-controls");

        if (!weekdays || !dates) return;

        weekdays.classList.toggle("hidden", mode !== "weekdays");
        dates.classList.toggle("hidden", mode !== "dates");

        if (controls) {
            controls.classList.toggle("hidden", mode !== "dates");
        }

        const monday = getMonday(currentDate);
        const friday = addDays(monday, 4);

        const monthTitle = monday.toLocaleDateString("ru-RU", {
            month: "long"
        });

        setText(
            "calendar-month-title",
            mode === "weekdays"
                ? "Расписание"
                : monthTitle.charAt(0).toUpperCase() + monthTitle.slice(1)
        );

        setText(
            "calendar-year-title",
            mode === "dates"
                ? monday.getFullYear()
                : ""
        );

        if (mode === "weekdays") {
            $$(".calendar-day", weekdays).forEach((button, index) => {
                button.classList.toggle("active", index === selectedDay);
            });

            const indicator = byId("calendar-indicator");

            if (indicator) {
                indicator.style.setProperty("--calendar-index", selectedDay);
            }
        } else {
            const buttons = $$(".calendar-date", dates);

            buttons.forEach((button, index) => {
                const date = addDays(monday, index);
                const iso = date.toISOString().slice(0, 10);

                button.dataset.date = iso;
                button.classList.toggle(
                    "active",
                    iso === currentDate.toISOString().slice(0, 10)
                );

                const number = $(".date-number", button);
                const weekday = $(".date-weekday", button);

                if (number) number.textContent = `${date.getDate()}-е`;
                if (weekday) {
                    weekday.textContent = DAYS[index];
                }
            });

            const index = weekdayIndex(currentDate);

            const indicator = byId("calendar-date-indicator");

            if (indicator) {
                indicator.style.setProperty("--calendar-index", index);
            }

            selectedDay = index;
        }

        renderLessons();
    }

    function renderLessons() {
        const list = byId("lessons-list");
        if (!list) return;

        const mode = state.settings.calendarMode;

        let date = currentDate;

        if (mode === "weekdays") {
            date = getMonday(currentDate);
            date = addDays(date, selectedDay);
        }

        const index = weekdayIndex(date);
        const subjects = state.schedule[index] || [];

        setText("lessons-day-title", DAYS[index]);

        setText(
            "lessons-date-subtitle",
            date.toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long"
            })
        );

        list.innerHTML = "";

        const lessons = subjects.filter(Boolean);

        lessons.forEach((subject, lessonIndex) => {
            const isBreak = subject === "Прогулка / обед";

            const card = document.createElement("button");

            card.type = "button";
            card.className = `lesson-card${isBreak ? " lesson-break" : ""}`;

            card.innerHTML = `
                <span class="lesson-number">${lessonIndex + 1}</span>
                <span class="lesson-information">
                    <strong>${escapeHTML(subject)}</strong>
                    <small>${isBreak ? "Перерыв" : "Открыть предмет"}</small>
                </span>
                <i data-lucide="${isBreak ? "coffee" : "chevron-right"}"></i>
            `;

            if (!isBreak) {
                card.addEventListener("click", () => {
                    selectedLesson = {
                        subject,
                        day: index,
                        number: lessonIndex + 1,
                        date: date.toISOString().slice(0, 10)
                    };

                    openLessonModal();
                });
            } else {
                card.disabled = true;
            }

            list.appendChild(card);
        });

        const empty = byId("lessons-empty");

        if (empty) {
            empty.classList.toggle("hidden", lessons.length > 0);
        }

        refreshIcons();
    }

    function changeWeek(amount) {
        currentDate = addDays(currentDate, amount * 7);
        renderCalendar();
    }


    /* =====================================================
       MODALS
    ===================================================== */

    function openModal(id) {
        const element = byId(id);
        if (!element) return;

        show(element);
        document.body.classList.add("modal-open");

        refreshIcons();
    }

    function closeModal(id) {
        const element = byId(id);
        if (!element) return;

        hide(element);

        if (!$(".modal-overlay:not(.hidden)")) {
            document.body.classList.remove("modal-open");
        }
    }

    function closeAllModals() {
        $$(".modal-overlay").forEach(modal => hide(modal));
        document.body.classList.remove("modal-open");
    }

    function setupModalClosers() {
        $$("[data-close-modal]").forEach(button => {
            button.addEventListener("click", () => {
                closeModal(button.dataset.closeModal);
            });
        });

        $$(".modal-overlay").forEach(overlay => {
            overlay.addEventListener("click", event => {
                if (event.target === overlay) {
                    closeModal(overlay.id);
                }
            });
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeAllModals();
                closeSidebar();
            }
        });
    }


    /* =====================================================
       LESSON MODAL
    ===================================================== */

    function openLessonModal() {
        if (!selectedLesson) return;

        setText("lesson-modal-title", selectedLesson.subject);
        setText("lesson-modal-day", DAYS[selectedLesson.day]);
        setText("lesson-modal-number", selectedLesson.number);

        renderLessonModalLists();

        openModal("lesson-modal-overlay");
    }

    function renderLessonModalLists() {
        if (!selectedLesson) return;

        const subject = selectedLesson.subject;

        const grades = state.grades
            .filter(grade => grade.subject === subject)
            .sort((a, b) => b.date.localeCompare(a.date));

        const homework = state.homework
            .filter(task => task.subject === subject)
            .sort((a, b) => b.date.localeCompare(a.date));

        const gradeList = byId("lesson-grades-list");
        const homeworkList = byId("lesson-homework-list");

        if (gradeList) {
            gradeList.innerHTML = grades.length
                ? grades.slice(0, 5).map(grade => `
                    <div class="lesson-grade-item">
                        <strong>${grade.value}</strong>
                        <span>${escapeHTML(formatDate(grade.date))}</span>
                    </div>
                `).join("")
                : `<p class="muted-text">Оценок пока нет.</p>`;
        }

        if (homeworkList) {
            homeworkList.innerHTML = homework.length
                ? homework.slice(0, 5).map(task => `
                    <div class="lesson-homework-item">
                        <span>${escapeHTML(task.description)}</span>
                        <small>${task.completed ? "Выполнено" : "Активно"}</small>
                    </div>
                `).join("")
                : `<p class="muted-text">Домашних заданий пока нет.</p>`;
        }

        refreshIcons();
    }


    /* =====================================================
       GRADES
    ===================================================== */

    function populateSubjectSelects() {
        const subjects = getAllSubjects();

        ["grade-subject", "homework-subject", "schedule-lesson-name"]
            .forEach(id => {
                const select = byId(id);
                if (!select) return;

                const current = select.value;

                select.innerHTML = `
                    <option value="" disabled selected>Выбери предмет</option>
                    ${subjects.map(subject => `
                        <option value="${escapeHTML(subject)}">
                            ${escapeHTML(subject)}
                        </option>
                    `).join("")}
                `;

                if (subjects.includes(current)) {
                    select.value = current;
                }
            });
    }

    function openGradeModal(subject = "", grade = null) {
        populateSubjectSelects();

        byId("grade-form").reset();

        byId("grade-edit-id").value = grade?.id || "";
        byId("grade-subject").value = grade?.subject || subject || "";
        byId("grade-value").value = grade?.value || "";
        byId("grade-date").value = grade?.date || todayISO();
        byId("grade-comment").value = grade?.comment || "";

        setText(
            "grade-modal-title",
            grade ? "Редактировать оценку" : "Новая оценка"
        );

        const deleteButton = byId("delete-grade-button");

        if (deleteButton) {
            deleteButton.classList.toggle("hidden", !grade);
        }

        openModal("grade-modal-overlay");
    }

    function handleGradeSubmit(event) {
        event.preventDefault();

        const id = byId("grade-edit-id").value;
        const subject = byId("grade-subject").value;
        const value = Number(byId("grade-value").value);
        const date = byId("grade-date").value;
        const comment = byId("grade-comment").value.trim();

        if (!subject || ![2, 3, 4, 5].includes(value) || !date) {
            toast("Проверь данные оценки.", "error");
            return;
        }

        if (id) {
            const existing = state.grades.find(item => item.id === id);

            if (existing) {
                existing.subject = subject;
                existing.value = value;
                existing.date = date;
                existing.comment = comment;
            }
        } else {
            const grade = {
                id: uid(),
                subject,
                value,
                date,
                comment,
                createdAt: new Date().toISOString()
            };

            state.grades.push(grade);

            if (value === 5) {
                awardXPOnce(`grade-${grade.id}`, XP_CONFIG.excellentGrade);
            }

            addNotification(
                "Новая оценка",
                `${subject}: ${value}`,
                "graduation-cap"
            );
        }

        saveState();
        closeModal("grade-modal-overlay");

        updateAchievements();
        renderEverything();

        if (selectedLesson) {
            renderLessonModalLists();
        }

        toast(id ? "Оценка обновлена." : "Оценка добавлена.");
    }

    function deleteGrade() {
        const id = byId("grade-edit-id").value;
        if (!id) return;

        confirmAction(
            "Удалить оценку?",
            "Эта запись будет удалена из журнала.",
            () => {
                state.grades = state.grades.filter(item => item.id !== id);

                saveState();
                closeModal("grade-modal-overlay");

                renderEverything();
                toast("Оценка удалена.");
            }
        );
    }

    function renderGrades() {
        const average = getAverage(state.grades);

        setText("grades-average", formatAverage(average));
        setText("grades-count", state.grades.length);

        const subjects = getAllSubjects();

        const subjectContainer = byId("subject-grades-list");

        if (subjectContainer) {
            const grouped = subjects.map(subject => {
                const grades = state.grades.filter(
                    grade => grade.subject === subject
                );

                return {
                    subject,
                    grades,
                    average: getAverage(grades)
                };
            }).filter(item => item.grades.length);

            subjectContainer.innerHTML = grouped.length
                ? grouped.map(item => `
                    <button
                        type="button"
                        class="subject-grade-card"
                        data-subject="${escapeHTML(item.subject)}"
                    >
                        <span>
                            <strong>${escapeHTML(item.subject)}</strong>
                            <small>${item.grades.length} оценок</small>
                        </span>
                        <strong>${formatAverage(item.average)}</strong>
                    </button>
                `).join("")
                : `<p class="muted-text">Добавленные оценки появятся здесь.</p>`;

            $$("[data-subject]", subjectContainer).forEach(button => {
                button.addEventListener("click", () => {
                    openSubjectDetail(button.dataset.subject);
                });
            });
        }

        const sorted = [...state.grades].sort((a, b) =>
            b.date.localeCompare(a.date)
        );

        const history = byId("grade-history-list");

        if (history) {
            history.innerHTML = sorted.length
                ? sorted.map(grade => `
                    <button
                        type="button"
                        class="grade-history-item"
                        data-grade-id="${grade.id}"
                    >
                        <span class="grade-history-value grade-${grade.value}">
                            ${grade.value}
                        </span>

                        <span class="grade-history-info">
                            <strong>${escapeHTML(grade.subject)}</strong>
                            <small>${escapeHTML(formatDate(grade.date))}</small>
                            ${grade.comment
                                ? `<small>${escapeHTML(grade.comment)}</small>`
                                : ""}
                        </span>

                        <i data-lucide="chevron-right"></i>
                    </button>
                `).join("")
                : "";
        }

        const empty = byId("grades-empty");
        if (empty) empty.classList.toggle("hidden", sorted.length > 0);

        const subjectFilter = byId("grade-subject");
        if (subjectFilter) populateSubjectSelects();

        refreshIcons();
    }


    /* =====================================================
       SUBJECT DETAILS
    ===================================================== */

    function openSubjectDetail(subject) {
        selectedSubject = subject;
        navigate("subject-detail");
    }

    function renderSubjectDetail() {
        if (!selectedSubject) return;

        const grades = state.grades
            .filter(grade => grade.subject === selectedSubject)
            .sort((a, b) => a.date.localeCompare(b.date));

        const average = getAverage(grades);

        setText("subject-detail-title", selectedSubject);
        setText("subject-detail-average", formatAverage(average));

        const gauge = byId("subject-gauge-progress");

        if (gauge) {
            gauge.style.strokeDasharray =
                `${average ? average / 5 * 100 : 0} 100`;
        }

        const history = byId("subject-grade-history");

        if (history) {
            history.innerHTML = grades.length
                ? [...grades].reverse().map(grade => `
                    <button
                        type="button"
                        class="grade-history-item"
                        data-grade-id="${grade.id}"
                    >
                        <span class="grade-history-value grade-${grade.value}">
                            ${grade.value}
                        </span>
                        <span class="grade-history-info">
                            <strong>${escapeHTML(formatDate(grade.date))}</strong>
                            <small>${escapeHTML(grade.comment || "Оценка")}</small>
                        </span>
                        <i data-lucide="pencil"></i>
                    </button>
                `).join("")
                : `<p class="muted-text">По этому предмету пока нет оценок.</p>`;
        }

        drawSubjectChart(grades);
        refreshIcons();
    }

    function drawSubjectChart(grades) {
        const line = byId("subject-chart-line");
        const area = byId("subject-chart-area");
        const points = byId("subject-chart-points");
        const grid = byId("subject-chart-grid");

        if (!line || !area || !points || !grid) return;

        if (!grades.length) {
            line.setAttribute("d", "");
            area.setAttribute("d", "");
            points.innerHTML = "";
            grid.innerHTML = "";
            return;
        }

        const width = 340;
        const height = 180;
        const padding = 24;

        const values = grades.map(item => Number(item.value));

        const coords = values.map((value, index) => ({
            x: values.length === 1
                ? width / 2
                : padding + index / (values.length - 1) * (width - padding * 2),

            y: height - padding -
                (value - 2) / 3 * (height - padding * 2)
        }));

        const path = coords.map((point, index) =>
            `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
        ).join(" ");

        line.setAttribute("d", path);

        area.setAttribute(
            "d",
            `${path} L ${coords[coords.length - 1].x} ${height - padding} L ${coords[0].x} ${height - padding} Z`
        );

        points.innerHTML = coords.map(point => `
            <circle cx="${point.x}" cy="${point.y}" r="4"></circle>
        `).join("");

        grid.innerHTML = [2, 3, 4, 5].map(value => {
            const y = height - padding -
                (value - 2) / 3 * (height - padding * 2);

            return `
                <line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}"></line>
            `;
        }).join("");
    }


    /* =====================================================
       ANALYTICS
    ===================================================== */

    function getPeriodGrades() {
        const now = new Date();

        return state.grades.filter(grade => {
            const date = new Date(`${grade.date}T12:00:00`);

            if (analyticsPeriod === "week") {
                const weekAgo = addDays(now, -7);
                return date >= weekAgo && date <= now;
            }

            if (analyticsPeriod === "month") {
                const monthAgo = new Date(now);
                monthAgo.setMonth(monthAgo.getMonth() - 1);

                return date >= monthAgo && date <= now;
            }

            return true;
        });
    }

    function renderAnalytics() {
        const grades = getPeriodGrades();
        const average = getAverage(grades);

        setText("analytics-average", formatAverage(average));
        setText("analytics-grade-count", grades.length);

        const gauge = byId("gauge-progress");

        if (gauge) {
            const progress = average ? average / 5 * 100 : 0;
            gauge.style.strokeDasharray = `${progress} 100`;
        }

        const chronological = [...grades].sort((a, b) =>
            a.date.localeCompare(b.date)
        );

        let change = "—";

        if (chronological.length >= 2) {
            const midpoint = Math.floor(chronological.length / 2);

            const first = getAverage(chronological.slice(0, midpoint));
            const second = getAverage(chronological.slice(midpoint));

            const difference = second - first;

            change = `${difference > 0 ? "+" : ""}${difference.toFixed(2)}`;
        }

        setText("analytics-change", change);

        const subjects = getAllSubjects();
        const container = byId("subject-analytics-list");

        if (container) {
            const data = subjects.map(subject => {
                const subjectGrades = grades.filter(
                    grade => grade.subject === subject
                );

                return {
                    subject,
                    average: getAverage(subjectGrades),
                    count: subjectGrades.length
                };
            }).filter(item => item.count);

            container.innerHTML = data.length
                ? data.map(item => `
                    <button
                        type="button"
                        class="subject-analytics-card"
                        data-subject="${escapeHTML(item.subject)}"
                    >
                        <span>
                            <strong>${escapeHTML(item.subject)}</strong>
                            <small>${item.count} оценок</small>
                        </span>

                        <strong>${formatAverage(item.average)}</strong>

                        <i data-lucide="chevron-right"></i>
                    </button>
                `).join("")
                : `<p class="muted-text">Пока недостаточно данных для аналитики.</p>`;

            $$("[data-subject]", container).forEach(button => {
                button.addEventListener("click", () => {
                    openSubjectDetail(button.dataset.subject);
                });
            });
        }

        $$(".period-option").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.period === analyticsPeriod
            );
        });

        refreshIcons();
    }


    /* =====================================================
       XP AND LEVELS
    ===================================================== */

    function awardXPOnce(eventId, amount) {
        if (state.xpEvents.includes(eventId)) return false;

        const oldLevel = getLevelInfo().level;

        state.xpEvents.push(eventId);
        state.xp += amount;

        const newLevel = getLevelInfo().level;

        if (newLevel > oldLevel) {
            addNotification(
                "Новый уровень!",
                `Ты достиг ${newLevel} уровня.`,
                "award"
            );

            toast(`Новый уровень: ${newLevel}!`);
        }

        saveState();
        return true;
    }


    /* =====================================================
       HOMEWORK
    ===================================================== */

    function openHomeworkModal(subject = "", task = null) {
        populateSubjectSelects();

        byId("homework-form").reset();

        byId("homework-edit-id").value = task?.id || "";
        byId("homework-subject").value = task?.subject || subject || "";
        byId("homework-date").value = task?.date || todayISO();
        byId("homework-description").value = task?.description || "";

        setText(
            "homework-modal-title",
            task ? "Редактировать задание" : "Новое задание"
        );

        const deleteButton = byId("delete-homework-button");

        if (deleteButton) {
            deleteButton.classList.toggle("hidden", !task);
        }

        openModal("homework-modal-overlay");
    }

    function handleHomeworkSubmit(event) {
        event.preventDefault();

        const id = byId("homework-edit-id").value;
        const subject = byId("homework-subject").value;
        const date = byId("homework-date").value;
        const description = byId("homework-description").value.trim();

        if (!subject || !date || !description) {
            toast("Заполни все поля.", "error");
            return;
        }

        if (id) {
            const task = state.homework.find(item => item.id === id);

            if (task) {
                task.subject = subject;
                task.date = date;
                task.description = description;
            }
        } else {
            state.homework.push({
                id: uid(),
                subject,
                date,
                description,
                completed: false,
                createdAt: new Date().toISOString()
            });
        }

        saveState();
        closeModal("homework-modal-overlay");

        renderEverything();
        toast(id ? "Задание обновлено." : "Задание добавлено.");
    }

    function toggleHomework(id, completed) {
        const task = state.homework.find(item => item.id === id);
        if (!task) return;

        if (task.completed === completed) return;

        task.completed = completed;

        if (completed) {
            awardXPOnce(`homework-${task.id}`, XP_CONFIG.homework);

            addNotification(
                "Задание выполнено",
                `${task.subject}: ${task.description}`,
                "check-circle"
            );
        }

        saveState();

        updateAchievements();
        renderEverything();

        toast(
            completed
                ? `Получено ${XP_CONFIG.homework} XP`
                : "Статус задания изменён."
        );
    }

    function deleteHomework() {
        const id = byId("homework-edit-id").value;
        if (!id) return;

        confirmAction(
            "Удалить задание?",
            "Задание будет удалено без возможности восстановления.",
            () => {
                state.homework = state.homework.filter(item => item.id !== id);

                saveState();
                closeModal("homework-modal-overlay");

                renderEverything();
                toast("Задание удалено.");
            }
        );
    }

    function renderHomework() {
        const tasks = [...state.homework].sort((a, b) =>
            a.date.localeCompare(b.date)
        );

        const completed = tasks.filter(task => task.completed).length;

        setText("homework-total", tasks.length);
        setText("homework-completed", completed);

        const filtered = tasks.filter(task => {
            if (homeworkFilter === "active") return !task.completed;
            if (homeworkFilter === "completed") return task.completed;
            return true;
        });

        const list = byId("homework-list");

        if (list) {
            list.innerHTML = filtered.map(task => `
                <div class="homework-card ${task.completed ? "completed" : ""}">
                    <label class="homework-checkbox">
                        <input
                            type="checkbox"
                            data-homework-toggle="${task.id}"
                            ${task.completed ? "checked" : ""}
                        >
                        <span></span>
                    </label>

                    <button
                        type="button"
                        class="homework-card-content"
                        data-homework-edit="${task.id}"
                    >
                        <strong>${escapeHTML(task.subject)}</strong>
                        <span>${escapeHTML(task.description)}</span>
                        <small>${escapeHTML(formatDate(task.date))}</small>
                    </button>

                    <button
                        type="button"
                        class="icon-button"
                        data-homework-edit="${task.id}"
                        aria-label="Редактировать"
                    >
                        <i data-lucide="pencil"></i>
                    </button>
                </div>
            `).join("");
        }

        const empty = byId("homework-empty");

        if (empty) {
            empty.classList.toggle("hidden", filtered.length > 0);
        }

        $$(".homework-filter").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.homeworkFilter === homeworkFilter
            );
        });

        refreshIcons();
    }


    /* =====================================================
       ACHIEVEMENTS
    ===================================================== */

    function getAchievementProgress(achievement) {
        switch (achievement.type) {
            case "grades":
                return state.grades.length;

            case "fives":
                return state.grades.filter(grade => grade.value === 5).length;

            case "completed":
                return state.homework.filter(task => task.completed).length;

            case "level":
                return getLevelInfo().level;

            case "subjects":
                return new Set(state.grades.map(grade => grade.subject)).size;

            default:
                return 0;
        }
    }

    function isAchievementUnlocked(achievement) {
        return state.achievements.includes(achievement.id);
    }

    function updateAchievements() {
        ACHIEVEMENTS.forEach(achievement => {
            if (isAchievementUnlocked(achievement)) return;

            if (achievement.unlock &&
                !state.achievements.includes(achievement.unlock)) {
                return;
            }

            const progress = getAchievementProgress(achievement);

            if (progress >= achievement.target) {
                state.achievements.push(achievement.id);

                addNotification(
                    "Новое достижение!",
                    achievement.name,
                    achievement.icon
                );

                toast(`Получено достижение: ${achievement.name}`);
            }
        });

        saveState();
    }

    function achievementCard(achievement) {
        const unlocked = isAchievementUnlocked(achievement);
        const progress = Math.min(
            getAchievementProgress(achievement),
            achievement.target
        );

        const lockedBy = achievement.unlock &&
            !state.achievements.includes(achievement.unlock);

        return `
            <button
                type="button"
                class="achievement-card ${unlocked ? "unlocked" : "locked"} rarity-${achievement.rarity}"
                data-achievement-id="${achievement.id}"
            >
                <span class="achievement-card-icon">
                    <i data-lucide="${achievement.icon}"></i>
                </span>

                <span class="achievement-card-info">
                    <strong>${escapeHTML(achievement.name)}</strong>
                    <small>${escapeHTML(achievement.description)}</small>
                    <span class="achievement-card-rarity">
                        ${achievement.rarity === "common"
                            ? "Обычное"
                            : achievement.rarity === "rare"
                                ? "Редкое"
                                : "Секретное"}
                    </span>
                </span>

                <span class="achievement-card-status">
                    ${unlocked ? "Получено" : lockedBy ? "Закрыто" : `${progress}/${achievement.target}`}
                </span>
            </button>
        `;
    }

    function renderAchievementPreview() {
        const container = byId("achievements-preview");
        if (!container) return;

        const unlocked = ACHIEVEMENTS.filter(item =>
            isAchievementUnlocked(item)
        );

        const items = unlocked.length
            ? unlocked.slice(0, 3)
            : ACHIEVEMENTS.slice(0, 3);

        container.innerHTML = items.map(achievementCard).join("");
        refreshIcons();
    }

    function renderAchievements() {
        const unlockedCount = state.achievements.length;

        setText("achievements-total", `${unlockedCount}/${ACHIEVEMENTS.length}`);

        const progress = byId("achievements-progress-fill");

        if (progress) {
            progress.style.width =
                `${unlockedCount / ACHIEVEMENTS.length * 100}%`;
        }

        setText(
            "achievements-progress-label",
            `Открыто ${unlockedCount} из ${ACHIEVEMENTS.length} достижений.`
        );

        const list = ACHIEVEMENTS.filter(achievement => {
            if (achievementCategory === "all") return true;
            return achievement.rarity === achievementCategory;
        });

        const container = byId("achievements-grid");

        if (container) {
            container.innerHTML = list.map(achievementCard).join("");
        }

        $$(".achievement-category").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.achievementCategory === achievementCategory
            );
        });

        refreshIcons();
    }

    function openAchievementDetail(id) {
        const achievement = ACHIEVEMENTS.find(item => item.id === id);
        if (!achievement) return;

        const unlocked = isAchievementUnlocked(achievement);
        const progress = Math.min(
            getAchievementProgress(achievement),
            achievement.target
        );

        const lockedBy = achievement.unlock &&
            !state.achievements.includes(achievement.unlock);

        setHTML(
            "achievement-detail-icon",
            `<i data-lucide="${achievement.icon}"></i>`
        );

        setText("achievement-detail-rarity",
            achievement.rarity === "common"
                ? "ОБЫЧНОЕ"
                : achievement.rarity === "rare"
                    ? "РЕДКОЕ"
                    : "СЕКРЕТНОЕ"
        );

        setText("achievement-modal-title", achievement.name);
        setText("achievement-detail-description", achievement.description);
        setText("achievement-requirement", achievement.condition);

        setText(
            "achievement-detail-status",
            unlocked ? "Получено" : "Не получено"
        );

        const unlockBox = byId("achievement-unlock-requirement");

        if (lockedBy) {
            setText(
                "achievement-unlock-requirement",
                `Сначала открой достижение: ${ACHIEVEMENTS.find(item =>
                    item.id === achievement.unlock
                )?.name || "предыдущее достижение"}`
            );

            show(unlockBox);
        } else {
            hide(unlockBox);
        }

        const progressBox = byId("achievement-detail-progress");

        if (achievement.type) {
            show(progressBox);

            const fill = byId("achievement-detail-progress-fill");

            if (fill) {
                fill.style.width =
                    `${progress / achievement.target * 100}%`;
            }

            setText(
                "achievement-detail-progress-text",
                `${progress} / ${achievement.target}`
            );
        } else {
            hide(progressBox);
        }

        openModal("achievement-modal-overlay");
        refreshIcons();
    }


    /* =====================================================
       NOTIFICATIONS
    ===================================================== */

    function addNotification(title, message, icon = "bell") {
        if (!state.settings.notifications) return;

        state.notifications.unshift({
            id: uid(),
            title,
            message,
            icon,
            date: new Date().toISOString(),
            read: false
        });

        state.notifications = state.notifications.slice(0, 100);

        saveState();
        renderNotificationDot();
    }

    function renderNotificationDot() {
        const dot = byId("notification-dot");
        if (!dot) return;

        const unread = state.notifications.some(item => !item.read);

        dot.classList.toggle("hidden", !unread);
    }

    function renderNotifications() {
        const list = byId("notifications-list");

        if (!list) return;

        list.innerHTML = state.notifications.length
            ? state.notifications.map(item => `
                <div class="notification-card ${item.read ? "read" : "unread"}">
                    <span class="notification-icon">
                        <i data-lucide="${escapeHTML(item.icon || "bell")}"></i>
                    </span>

                    <div class="notification-content">
                        <strong>${escapeHTML(item.title)}</strong>
                        <p>${escapeHTML(item.message)}</p>
                        <small>${escapeHTML(new Date(item.date).toLocaleString("ru-RU"))}</small>
                    </div>
                </div>
            `).join("")
            : "";

        const empty = byId("notifications-empty");

        if (empty) {
            empty.classList.toggle(
                "hidden",
                state.notifications.length > 0
            );
        }

        refreshIcons();
    }

    function markNotificationsRead() {
        state.notifications.forEach(item => {
            item.read = true;
        });

        saveState();
        renderNotifications();
        renderNotificationDot();
    }


    /* =====================================================
       SIDEBAR
    ===================================================== */

    function openSidebar() {
        const sidebar = byId("sidebar");
        const overlay = byId("sidebar-overlay");

        if (!sidebar || !overlay) return;

        sidebar.classList.add("open");
        overlay.classList.remove("hidden");

        sidebar.setAttribute("aria-hidden", "false");
        document.body.classList.add("sidebar-open");
    }

    function closeSidebar() {
        const sidebar = byId("sidebar");
        const overlay = byId("sidebar-overlay");

        if (!sidebar || !overlay) return;

        sidebar.classList.remove("open");
        overlay.classList.add("hidden");

        sidebar.setAttribute("aria-hidden", "true");
        document.body.classList.remove("sidebar-open");
    }


    /* =====================================================
       SCHEDULE EDITOR
    ===================================================== */

    function openScheduleEditor() {
        scheduleDraft = state.schedule.map(day => [...day]);

        scheduleEditorDay = 0;

        navigate("schedule-editor");
        renderScheduleEditor();
    }

    function renderScheduleEditor() {
        if (!scheduleDraft) {
            scheduleDraft = state.schedule.map(day => [...day]);
        }

        $$(".schedule-editor-day").forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.dataset.scheduleDay) === scheduleEditorDay
            );
        });

        const list = byId("schedule-editor-list");
        if (!list) return;

        const lessons = scheduleDraft[scheduleEditorDay] || [];

        list.innerHTML = lessons.map((subject, index) => `
            <div class="schedule-editor-item">
                <span class="schedule-editor-number">${index + 1}</span>
                <strong>${escapeHTML(subject)}</strong>

                <button
                    type="button"
                    class="icon-button"
                    data-edit-schedule-index="${index}"
                    aria-label="Редактировать урок"
                >
                    <i data-lucide="pencil"></i>
                </button>
            </div>
        `).join("");

        refreshIcons();
    }

    function openScheduleLessonModal(index = null) {
        populateSubjectSelects();

        byId("schedule-lesson-form").reset();

        byId("schedule-lesson-edit-index").value =
            index === null ? "" : String(index);

        const subject = index === null
            ? ""
            : scheduleDraft[scheduleEditorDay][index];

        const select = byId("schedule-lesson-name");
        const custom = byId("schedule-lesson-custom-name");

        if (getAllSubjects().includes(subject)) {
            select.value = subject;
            custom.value = "";
        } else {
            select.value = "";
            custom.value = subject || "";
        }

        setText(
            "schedule-lesson-modal-title",
            index === null ? "Добавить урок" : "Редактировать урок"
        );

        const deleteButton = byId("delete-schedule-lesson");

        if (deleteButton) {
            deleteButton.classList.toggle("hidden", index === null);
        }

        openModal("schedule-lesson-modal-overlay");
    }

    function handleScheduleLessonSubmit(event) {
        event.preventDefault();

        const indexValue = byId("schedule-lesson-edit-index").value;
        const index = indexValue === "" ? null : Number(indexValue);

        const customName = byId("schedule-lesson-custom-name").value.trim();
        const selectedName = byId("schedule-lesson-name").value;

        const name = customName || selectedName;

        if (!name) {
            toast("Укажи название предмета.", "error");
            return;
        }

        if (index === null) {
            scheduleDraft[scheduleEditorDay].push(name);
        } else {
            scheduleDraft[scheduleEditorDay][index] = name;
        }

        closeModal("schedule-lesson-modal-overlay");
        renderScheduleEditor();
    }

    function deleteScheduleLesson() {
        const index = Number(byId("schedule-lesson-edit-index").value);

        if (!Number.isInteger(index)) return;

        confirmAction(
            "Удалить урок?",
            "Урок будет удалён из черновика расписания.",
            () => {
                scheduleDraft[scheduleEditorDay].splice(index, 1);

                closeModal("schedule-lesson-modal-overlay");
                renderScheduleEditor();
            }
        );
    }

    function saveSchedule() {
        state.schedule = scheduleDraft.map(day => [...day]);

        saveState();

        populateSubjectSelects();
        renderCalendar();
        renderLessons();

        toast("Расписание сохранено.");
        navigate("home");
    }


    /* =====================================================
       CONFIRMATION
    ===================================================== */

    function confirmAction(title, message, callback) {
        setText("confirmation-title", title);
        setText("confirmation-message", message);

        confirmationCallback = callback;

        openModal("confirmation-modal-overlay");
    }

    function acceptConfirmation() {
        const callback = confirmationCallback;

        confirmationCallback = null;

        closeModal("confirmation-modal-overlay");

        if (typeof callback === "function") {
            callback();
        }
    }


    /* =====================================================
       IMPORT / EXPORT
    ===================================================== */

    function exportData() {
        const content = JSON.stringify(state, null, 2);

        const blob = new Blob(
            [content],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `school-os-backup-${todayISO()}.json`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        toast("Резервная копия подготовлена.");
    }

    function importData(file) {
        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {
            try {
                const imported = JSON.parse(reader.result);

                if (
                    !imported ||
                    typeof imported !== "object" ||
                    !imported.profile ||
                    !Array.isArray(imported.grades) ||
                    !Array.isArray(imported.homework) ||
                    !Array.isArray(imported.schedule)
                ) {
                    throw new Error("Неверная структура файла.");
                }

                confirmAction(
                    "Импортировать данные?",
                    "Текущие данные будут заменены содержимым резервной копии.",
                    () => {
                        localStorage.setItem(
                            STORAGE_KEY,
                            JSON.stringify(imported)
                        );

                        state = loadState();

                        applySettings();
                        renderEverything();
                        navigate("home");

                        toast("Данные импортированы.");
                    }
                );
            } catch (error) {
                console.error(error);
                toast("Файл повреждён или имеет неверный формат.", "error");
            }
        };

        reader.readAsText(file);
    }


    /* =====================================================
       PUSH NOTIFICATIONS
    ===================================================== */

    function explainPushNotifications() {
        toast(
            "Настоящие push-уведомления требуют сервера и настройки Push API.",
            "info"
        );
    }


    /* =====================================================
       RENDER ALL
    ===================================================== */

    function renderEverything() {
        populateSubjectSelects();

        renderCalendar();
        renderLessons();

        renderGrades();
        renderAnalytics();
        renderProfile();

        renderHomework();
        renderAchievements();
        renderNotifications();

        renderNotificationDot();
        renderAvatars();

        applySettings();
        refreshIcons();
    }


    /* =====================================================
       EVENT LISTENERS
    ===================================================== */

    function bindEvents() {

        // Onboarding

        byId("welcome-next")?.addEventListener("click", () => {
            showScreen("registration-screen");
        });

        byId("registration-back")?.addEventListener("click", () => {
            showScreen("welcome-screen");
        });

        byId("registration-form")?.addEventListener(
            "submit",
            handleRegistration
        );

        byId("finish-setup")?.addEventListener("click", finishOnboarding);

        byId("setup-avatar-input")?.addEventListener("change", event => {
            handleAvatar(event.target.files[0]);
        });


        // Main navigation

        $$(".nav-item").forEach(button => {
            button.addEventListener("click", () => {
                navigate(button.dataset.target);
            });
        });

        $$("[data-page]").forEach(button => {
            button.addEventListener("click", () => {
                navigate(button.dataset.page);
            });
        });


        // Sidebar

        byId("menu-trigger")?.addEventListener("click", openSidebar);
        byId("close-sidebar")?.addEventListener("click", closeSidebar);
        byId("sidebar-overlay")?.addEventListener("click", closeSidebar);


        // Notifications

        byId("notification-trigger")?.addEventListener("click", () => {
            navigate("notifications");
        });

        byId("mark-all-notifications-read")?.addEventListener(
            "click",
            markNotificationsRead
        );


        // Profile

        byId("topbar-avatar")?.addEventListener("click", () => {
            navigate("profile");
        });

        byId("edit-profile-button")?.addEventListener(
            "click",
            openProfileEditor
        );

        byId("profile-form")?.addEventListener(
            "submit",
            handleProfileEdit
        );

        byId("profile-avatar-edit")?.addEventListener("click", () => {
            byId("global-avatar-input")?.click();
        });

        byId("global-avatar-input")?.addEventListener("change", event => {
            handleAvatar(event.target.files[0]);
            event.target.value = "";
        });


        // Calendar

        $$(".calendar-day").forEach(button => {
            button.addEventListener("click", () => {
                selectedDay = Number(button.dataset.day);
                renderCalendar();
            });
        });

        $$(".calendar-date").forEach(button => {
            button.addEventListener("click", () => {
                if (!button.dataset.date) return;

                currentDate = new Date(
                    `${button.dataset.date}T12:00:00`
                );

                selectedDay = weekdayIndex(currentDate);

                renderCalendar();
            });
        });

        byId("calendar-prev")?.addEventListener("click", () => {
            changeWeek(-1);
        });

        byId("calendar-next")?.addEventListener("click", () => {
            changeWeek(1);
        });


        // Grades

        byId("add-grade-button")?.addEventListener("click", () => {
            openGradeModal();
        });

        byId("grade-form")?.addEventListener(
            "submit",
            handleGradeSubmit
        );

        byId("delete-grade-button")?.addEventListener(
            "click",
            deleteGrade
        );

        byId("grade-history-list")?.addEventListener("click", event => {
            const item = event.target.closest("[data-grade-id]");
            if (!item) return;

            const grade = state.grades.find(
                entry => entry.id === item.dataset.gradeId
            );

            if (grade) openGradeModal("", grade);
        });

        byId("subject-grade-history")?.addEventListener("click", event => {
            const item = event.target.closest("[data-grade-id]");
            if (!item) return;

            const grade = state.grades.find(
                entry => entry.id === item.dataset.gradeId
            );

            if (grade) openGradeModal("", grade);
        });

        byId("lesson-add-grade")?.addEventListener("click", () => {
            openGradeModal(selectedLesson?.subject || "");
        });

        byId("subject-add-grade")?.addEventListener("click", () => {
            openGradeModal(selectedSubject || "");
        });

        byId("grade-history-filter")?.addEventListener("click", () => {
            toast("История отсортирована по дате.");
        });


        // Subject details

        byId("subject-detail-back")?.addEventListener("click", () => {
            navigate("grades");
        });


        // Homework

        byId("homework-form")?.addEventListener(
            "submit",
            handleHomeworkSubmit
        );

        byId("delete-homework-button")?.addEventListener(
            "click",
            deleteHomework
        );

        byId("lesson-add-homework")?.addEventListener("click", () => {
            openHomeworkModal(selectedLesson?.subject || "");
        });

        byId("homework-list")?.addEventListener("change", event => {
            const checkbox = event.target.closest("[data-homework-toggle]");
            if (!checkbox) return;

            toggleHomework(
                checkbox.dataset.homeworkToggle,
                checkbox.checked
            );
        });

        byId("homework-list")?.addEventListener("click", event => {
            const button = event.target.closest("[data-homework-edit]");
            if (!button) return;

            const task = state.homework.find(
                item => item.id === button.dataset.homeworkEdit
            );

            if (task) openHomeworkModal("", task);
        });

        $$(".homework-filter").forEach(button => {
            button.addEventListener("click", () => {
                homeworkFilter = button.dataset.homeworkFilter;
                renderHomework();
            });
        });


        // Analytics

        $$(".period-option").forEach(button => {
            button.addEventListener("click", () => {
                analyticsPeriod = button.dataset.period;
                renderAnalytics();
            });
        });


        // Achievements

        byId("open-achievements")?.addEventListener("click", () => {
            navigate("achievements");
        });

        byId("achievements-back")?.addEventListener("click", () => {
            navigate("profile");
        });

        $$(".achievement-category").forEach(button => {
            button.addEventListener("click", () => {
                achievementCategory = button.dataset.achievementCategory;
                renderAchievements();
            });
        });

        document.addEventListener("click", event => {
            const card = event.target.closest("[data-achievement-id]");
            if (!card) return;

            openAchievementDetail(card.dataset.achievementId);
        });


        // Settings

        $$(".theme-option").forEach(button => {
            button.addEventListener("click", () => {
                changeTheme(button.dataset.theme);
            });
        });

        $$(".accent-option").forEach(button => {
            button.addEventListener("click", () => {
                changeAccent(button.dataset.accent);
            });
        });

        byId("custom-accent-color")?.addEventListener("input", event => {
            changeAccent(event.target.value);
        });

        $$(".calendar-mode-option").forEach(button => {
            button.addEventListener("click", () => {
                changeCalendarMode(button.dataset.calendarMode);
            });
        });

        byId("internal-notifications-toggle")?.addEventListener(
            "change",
            event => {
                state.settings.notifications = event.target.checked;
                saveState();

                renderNotificationDot();
            }
        );

        byId("enable-push-notifications")?.addEventListener(
            "click",
            explainPushNotifications
        );

        byId("settings-back")?.addEventListener("click", () => {
            navigate("home");
        });

        byId("open-schedule-editor")?.addEventListener(
            "click",
            openScheduleEditor
        );

        byId("edit-schedule-shortcut")?.addEventListener(
            "click",
            openScheduleEditor
        );


        // Schedule editor

        byId("schedule-editor-days")?.addEventListener("click", event => {
            const button = event.target.closest("[data-schedule-day]");
            if (!button) return;

            scheduleEditorDay = Number(button.dataset.scheduleDay);
            renderScheduleEditor();
        });

        byId("schedule-editor-list")?.addEventListener("click", event => {
            const button = event.target.closest("[data-edit-schedule-index]");
            if (!button) return;

            openScheduleLessonModal(
                Number(button.dataset.editScheduleIndex)
            );
        });

        byId("add-schedule-lesson")?.addEventListener("click", () => {
            openScheduleLessonModal();
        });

        byId("schedule-lesson-form")?.addEventListener(
            "submit",
            handleScheduleLessonSubmit
        );

        byId("delete-schedule-lesson")?.addEventListener(
            "click",
            deleteScheduleLesson
        );

        byId("save-schedule")?.addEventListener("click", saveSchedule);

        byId("schedule-editor-back")?.addEventListener("click", () => {
            navigate("settings");
        });


        // What's new

        byId("whats-new-back")?.addEventListener("click", () => {
            navigate("home");
        });


        // Notifications

        byId("notifications-back")?.addEventListener("click", () => {
            navigate("home");
        });


        // Homework screen

        byId("homework-back")?.addEventListener("click", () => {
            navigate("home");
        });


        // Data management

        byId("export-data")?.addEventListener("click", exportData);

        byId("import-data-button")?.addEventListener("click", () => {
            byId("import-data-input")?.click();
        });

        byId("import-data-input")?.addEventListener("change", event => {
            importData(event.target.files[0]);
            event.target.value = "";
        });


        // Confirmation

        byId("confirmation-cancel")?.addEventListener("click", () => {
            confirmationCallback = null;
            closeModal("confirmation-modal-overlay");
        });

        byId("confirmation-accept")?.addEventListener(
            "click",
            acceptConfirmation
        );


        // Modals

        setupModalClosers();
    }


    /* =====================================================
       INITIALIZATION
    ===================================================== */

    function initialize() {
        bindEvents();

        updateAchievements();

        if (state.onboardingComplete) {
            hide(byId("welcome-screen"));
            hide(byId("registration-screen"));
            hide(byId("profile-setup-screen"));

            show(byId("main-app"));

            applySettings();
            renderEverything();

            navigate("home");
        } else {
            hide(byId("main-app"));
            showScreen("welcome-screen");

            const theme = byId("setup-theme");

            if (theme) {
                theme.value = state.settings.theme;
            }
        }

        refreshIcons();

        console.info("School OS 3.0 initialized.");
    }


    // Start application after DOM is ready.
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

})();
