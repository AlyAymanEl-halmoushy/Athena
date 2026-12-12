document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // IMAGE SOURCES
    // =========================

    const images = {
        hero: "https://images.pexels.com/photos/4761799/pexels-photo-4761799.jpeg?auto=compress&cs=tinysrgb&w=1800",

        Boxing: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNy8XFoCnVuz-2F1tVwvueoy31E-FSPy-aQRAfyctTyQ&s=10",
        boxing: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2Glsu17lw-9SsaUCYixSpMsIwq899ev5Uh6CTy7e869-2PHX6TqJD32k-8zpnVsHBh0vNiVJ403au1xDQ7KuCBtZW4D3dHlpX3yv92szT1O07zW45&s=10&ec=121966380",
        boxing_2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWwZsAN76Pt8QoD0ZJQMdeKrtSqn3o_0nwgO2QpRqoqA&s=10",

        MMA: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtVPhRFIr7GRz9XhCe0EqU0HKTFEBTBUK8njubbJVfpw&s=10",
        mma: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQORYNdOyOvZHNav4X7S98c16lohp4CoPLM7NLTRMcQMw&s=10",
        mma_2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEyfxD4FS0dW3WlRJlS-2N3uOnBhgQqx1qOoZXsizQ5Q&s=10",

        MuayThai: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShysPC8y0U7KFVnKeETEroT2RUnZPRpuZrMw7SDxYM5Q&s=10",
        muayThai: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTByYBTUKqHGdLRxx6-GO1DRMrROn9YYG7svN0tFhjXtg&s=10",
        muayThai_2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEK95or8IUqtUPmW7g1rqkvAhDEKCjJUrbeoW6Kf8tbw&s=10",

        BJJ: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBgnFn9NQTXLqYADH-swfw7ClCfzcgYAYGl5G4ixZXcA&s=10",
        bjj: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxIzyJMQuslGPMYjjnF532FyUJeF9YagARzRRJcVrBeg&s=10",
        bjj_2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOJ2-qG-ex7C8ubs2ezxzQHg-Kt05zvPFF_sjbaW5oUA&s=10",

        Wrestling: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8yOwvUuQOyPhUfP2wt9NUHLt7po0keVlEQ-AgOfPghw&s=10",
        wrestling: "https://i.ebayimg.com/00/s/MTYwMFgxMTMy/z/NsYAAOSwIQRlwKyu/$_57.JPG?set_id=880000500F",
        wrestling_2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3jfs4W6PjiDk8uzn_WkN1Uq0qKFp34MC2mpEVaxv9gQ&s=10",

        Kickboxing: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH7nIyPE8L95z1oGrmrG2u3F-sd4C17jBlhPmyIIUrug&s=10",
        kickboxing: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0BbySPAVoIzV_X7vhA-UYRrXdxREXKBOdGZBd3hy273-6TteWdcHMMkU&s=10",
        kickboxing_2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_0Ux79Ozis3P6sZNMavgibud17ZqdeoHdDNGjXl2_sQ&s=10",

        Judo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRySX88kvfuUx_CmUO4lHmxKmOIeOf1QM_sj5vs7n-xBw&s=10",
        judo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe2Vnpx_UmCIUBX1VOIyFw8bOwJ5gSOXl6Yu1v85uGYw&s=10",
        judo_2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4icZgE8nZ-AwvruHGdjzoUQ2whUFnuby4Vj_l0zN9ZA&s=10",

        Karate: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU3roRHXN6o55hfSY1qAiA2e2kfpjfR7yCqAIZl_qAqw&s=10",
        karate: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV4zbesxqiXsohcdcwcktT8ApzukrHSPh8OzMMLL_Xog&s=10",
        karate_2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoEnsTEacErIQ7V1ghEyjNSgMK4sdPtzfISh0RQzrZTw&s=10"
    };


    // =========================
    // HERO BACKGROUND
    // =========================

    const hero = document.querySelector(".hero-bg");

    if (hero) {
        hero.style.backgroundImage = `
            linear-gradient(90deg, rgba(0,0,0,0.90), rgba(0,0,0,0.35)),
            url("${images.hero}")
        `;
    }


    // =========================
    // DISCIPLINE IMAGES
    // =========================

    const disciplineImages = {
        boxing: images.Boxing,
        mma: images.MMA,
        "muay-thai": images.muayThai,
        bjj: images.BJJ,
        wrestling: images.Wrestling,
        kickboxing: images.Kickboxing,
        judo: images.Judo,
        karate: images.Karate
    };

    document.querySelectorAll(".discipline-card").forEach(card => {
        const sport = card.dataset.sport;
        const background = card.querySelector(".card-bg");

        if (background && disciplineImages[sport]) {
            background.style.backgroundImage = `url("${disciplineImages[sport]}")`;
        }
    });


    // =========================
    // FIGHTERS DATA
    // =========================

    const fighters = [
        { name: "mohamed aly klay", discipline: "Boxing", country: "USA", image: images.boxing },
        { name: "Conor McGregor", discipline: "MMA", country: "Ireland", image: images.mma },
        { name: "Saenchai", discipline: "Muay Thai", country: "Thailand", image: images.muayThai_2 },
        { name: "Roger Gracie", discipline: "BJJ", country: "Brazil", image: images.bjj_2 },
        { name: "Ernesto Hoost", discipline: "Kickboxing", country: "Netherlands", image: images.kickboxing_2 },
        { name: "Khabib Nurmagomedov", discipline: "MMA", country: "Russia", image: images.mma_2 },
        { name: "Mike Tyson", discipline: "Boxing", country: "USA", image: images.boxing_2 },
        { name: "Buakaw Banchamek", discipline: "Muay Thai", country: "Thailand", image: images.muayThai }
    ];


    // =========================
    // FIGHTERS RENDER
    // =========================

    const fightersGrid = document.getElementById("fightersGrid");

    function renderFighters(filter = "all") {

        if (!fightersGrid) return;

        fightersGrid.innerHTML = "";

        const filteredFighters =
            filter === "all"
                ? fighters
                : fighters.filter(fighter => {
                    if (filter === "muay-thai") {
                        return fighter.discipline === "Muay Thai";
                    }
                    return fighter.discipline.toLowerCase() === filter.toLowerCase();
                });

        filteredFighters.forEach(fighter => {

            const card = document.createElement("article");
            card.className = "fighter-card reveal visible";

            card.innerHTML = `
                <div
                    class="fighter-image"
                    style="background-image:
                        linear-gradient(to top, rgba(0,0,0,0.90), rgba(0,0,0,0.05)),
                        url('${fighter.image}');"
                ></div>

                <div class="fighter-info">
                    <h3>${fighter.name}</h3>
                    <p>${fighter.discipline} · ${fighter.country}</p>
                </div>
            `;

            fightersGrid.appendChild(card);
        });
    }

    renderFighters();


    // =========================
    // FIGHTER FILTER
    // =========================

    document.querySelectorAll(".filter-btn").forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".filter-btn").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            renderFighters(button.dataset.filter || "all");
        });
    });


    // =========================
    // EVENTS
    // =========================

    const events = [
        { day: "12", month: "SEP", title: "Athena Fight Night", location: "Cairo — Main Arena", type: "MMA & Boxing" },
        { day: "28", month: "SEP", title: "Warrior Training Camp", location: "ATHENA Academy", type: "Training Camp" },
        { day: "10", month: "OCT", title: "Athena Combat Championship", location: "Grand Arena", type: "Championship" }
    ];

    const eventsList = document.getElementById("eventsList");

    if (eventsList) {

        eventsList.innerHTML = "";

        events.forEach(event => {

            const card = document.createElement("article");
            card.className = "event-card reveal visible";

            card.innerHTML = `
                <div class="event-date">
                    <span class="day">${event.day}</span>
                    <span class="month">${event.month}</span>
                </div>

                <div class="event-info">
                    <h3>${event.title}</h3>
                    <p>${event.location} · ${event.type}</p>
                </div>

                <a href="#" class="fancy event-btn" role="button">
                    <span class="top-key"></span>
                    <span class="text">Buy Tickets</span>
                    <span class="bottom-key-1"></span>
                    <span class="bottom-key-2"></span>
                </a>
            `;

            eventsList.appendChild(card);
        });

        // Event delegation: works for every rendered event button
        eventsList.addEventListener("click", e => {
            if (e.target.closest(".event-btn")) {
                e.preventDefault();
                if (window.athenaToast) {
                    window.athenaToast("Ticket sales open soon.");
                }
            }
        });
    }


    // =========================
    // NEWS IMAGES
    // =========================

    const newsImages = [images.mma, images.boxing, images.judo];

    document.querySelectorAll(".news-image").forEach((element, index) => {

        if (newsImages[index]) {
            element.style.backgroundImage = `
                linear-gradient(to top, rgba(0,0,0,0.80), rgba(0,0,0,0.05)),
                url("${newsImages[index]}")
            `;
        }
    });


    // =========================
    // MOBILE MENU
    // =========================

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    if (hamburger && navLinks) {

        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
            });
        });
    }


    // =========================
    // SMOOTH SCROLL
    // =========================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const id = link.getAttribute("href");

            if (!id || id === "#") {
                return;
            }

            const target = document.querySelector(id);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });


    // =========================
    // ACTIVE NAV LINK ON SCROLL
    // =========================

    const sectionLinks = document.querySelectorAll(".nav-link");
    const sections = Array.from(sectionLinks)
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    function updateActiveLink() {
        const position = window.scrollY + 140;
        let currentId = sections.length ? sections[0].id : "";

        sections.forEach(section => {
            if (section.offsetTop <= position) {
                currentId = section.id;
            }
        });

        sectionLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${currentId}`
            );
        });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();


    // =========================
    // REVEAL ANIMATION
    // =========================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.10 }
        );

        revealElements.forEach(element => observer.observe(element));

    } else {
        revealElements.forEach(element => element.classList.add("visible"));
    }


    // =========================
    // HERO COUNTERS
    // =========================

    document.querySelectorAll(".stat-number").forEach(counter => {

        const target = Number(counter.dataset.count);

        if (!target) return;

        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 60));

        const updateCounter = () => {

            current += increment;

            if (current >= target) {
                counter.textContent = target.toLocaleString();
                return;
            }

            counter.textContent = current.toLocaleString();
            requestAnimationFrame(updateCounter);
        };

        updateCounter();
    });


    // =========================
    // DARK / LIGHT MODE
    // =========================

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("athena-theme");
    } catch (error) {
        savedTheme = null;
    }

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");

        if (themeIcon) {
            themeIcon.textContent = "☾";
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("light-mode");

            const isLight = document.body.classList.contains("light-mode");

            try {
                localStorage.setItem("athena-theme", isLight ? "light" : "dark");
            } catch (error) {
                /* storage unavailable — ignore */
            }

            if (themeIcon) {
                themeIcon.textContent = isLight ? "☾" : "☀";
            }
        });
    }


    // =========================
    // NUTRITION CALCULATOR
    // =========================

    const calculator = document.getElementById("calculator");

    if (calculator) {

        const FIELDS = {
            age:    { label: "AGE",    unit: "YEARS", decimals: 0, intDigits: 3, min: 1,  max: 120, hint: "Type your age" },
            height: { label: "HEIGHT", unit: "CM",    decimals: 1, intDigits: 3, min: 50, max: 250, hint: "Type your height in cm" },
            weight: { label: "WEIGHT", unit: "KG",    decimals: 1, intDigits: 3, min: 10, max: 300, hint: "Type your weight in kg" }
        };

        const state = {
            values: { age: "", height: "", weight: "" },
            gender: null,
            activity: null,
            activityName: "",
            active: "age",
            showing: "entry",
            message: "",
            isError: false,
            result: null
        };

        const calcLabel = document.getElementById("calcLabel");
        const calcUnit = document.getElementById("calcUnit");
        const calcMain = document.getElementById("calcMain");
        const calcSub = document.getElementById("calcSub");

        const valueEls = {
            age: document.getElementById("calcAgeVal"),
            height: document.getElementById("calcHeightVal"),
            weight: document.getElementById("calcWeightVal")
        };

        const nutritionBmr = document.getElementById("nutritionBmr");
        const nutritionTdee = document.getElementById("nutritionTdee");
        const nutritionActivityResult = document.getElementById("nutritionActivityResult");

        const fieldKeys = calculator.querySelectorAll("[data-field]");
        const genderKeys = calculator.querySelectorAll("[data-gender]");
        const activityKeys = calculator.querySelectorAll("[data-activity]");

        function render() {

            if (state.showing === "result" && state.result) {
                calcLabel.textContent = "DAILY NEED";
                calcUnit.textContent = "KCAL / DAY";
                calcMain.textContent = String(state.result.tdee);
            } else {
                const field = FIELDS[state.active];
                calcLabel.textContent = field.label;
                calcUnit.textContent = field.unit;
                calcMain.textContent = state.values[state.active] || "0";
            }

            calcSub.textContent = state.message || (state.showing === "entry" ? FIELDS[state.active].hint : "");
            calcSub.classList.toggle("is-error", state.isError);

            Object.keys(valueEls).forEach(key => {
                valueEls[key].textContent = state.values[key] || "—";
            });

            fieldKeys.forEach(btn => btn.classList.toggle("is-on", btn.dataset.field === state.active));
            genderKeys.forEach(btn => btn.classList.toggle("is-on", btn.dataset.gender === state.gender));
            activityKeys.forEach(btn => btn.classList.toggle("is-on", Number(btn.dataset.activity) === state.activity));
        }

        function flash(buttons) {
            buttons.forEach(btn => btn.classList.add("is-missing"));
            setTimeout(() => buttons.forEach(btn => btn.classList.remove("is-missing")), 1200);
        }

        function fail(message, buttons) {
            state.message = message;
            state.isError = true;
            state.showing = "entry";
            flash(buttons);
        }

        function addDigit(digit) {

            const field = FIELDS[state.active];
            let text = state.values[state.active];

            if (text.includes(".")) {
                if (text.split(".")[1].length >= field.decimals) return;
                text += digit;
            } else if (text === "0") {
                text = digit;
            } else {
                if (text.length >= field.intDigits) return;
                text += digit;
            }

            state.values[state.active] = text;
        }

        function addDot() {

            const field = FIELDS[state.active];
            const text = state.values[state.active];

            if (field.decimals === 0) {
                state.message = "Whole numbers only";
                return;
            }

            if (text.includes(".")) return;

            state.values[state.active] = text === "" ? "0." : text + ".";
        }

        function compute() {

            const keyFor = name => Array.from(fieldKeys).filter(btn => btn.dataset.field === name);

            for (const name of ["age", "height", "weight"]) {
                if (state.values[name] === "") {
                    fail("Enter your " + FIELDS[name].label.toLowerCase() + " first", keyFor(name));
                    return;
                }
            }

            for (const name of ["age", "height", "weight"]) {
                const value = Number(state.values[name]);
                const field = FIELDS[name];
                if (!(value >= field.min && value <= field.max)) {
                    fail(field.label + " must be " + field.min + " to " + field.max, keyFor(name));
                    return;
                }
            }

            if (!state.gender) {
                fail("Choose male or female", Array.from(genderKeys));
                return;
            }

            if (!state.activity) {
                fail("Choose an activity level", Array.from(activityKeys));
                return;
            }

            const age = Number(state.values.age);
            const height = Number(state.values.height);
            const weight = Number(state.values.weight);

            const base = (10 * weight) + (6.25 * height) - (5 * age);
            const bmr = Math.round(state.gender === "male" ? base + 5 : base - 161);
            const tdee = Math.round((state.gender === "male" ? base + 5 : base - 161) * state.activity);

            state.result = { bmr: bmr, tdee: tdee };
            state.showing = "result";
            state.message = "BMR " + bmr.toLocaleString("en-US") + "  ·  " + state.activityName;

            nutritionBmr.textContent = bmr.toLocaleString("en-US");
            nutritionTdee.textContent = tdee.toLocaleString("en-US");
            nutritionActivityResult.textContent = "×" + state.activity;
        }

        function clearAll() {
            state.values = { age: "", height: "", weight: "" };
            state.gender = null;
            state.activity = null;
            state.activityName = "";
            state.active = "age";
            state.showing = "entry";
            state.result = null;

            nutritionBmr.textContent = "—";
            nutritionTdee.textContent = "—";
            nutritionActivityResult.textContent = "—";
        }

        function press(key) {

            state.message = "";
            state.isError = false;

            if (state.showing === "result" && key !== "equals") {
                state.showing = "entry";
            }

            if (/^\d$/.test(key)) {
                addDigit(key);
            } else if (key === ".") {
                addDot();
            } else if (key === "back") {
                state.values[state.active] = state.values[state.active].slice(0, -1);
            } else if (key === "clear") {
                clearAll();
            } else if (key === "equals") {
                compute();
            }

            render();
        }

        calculator.addEventListener("click", event => {

            const button = event.target.closest("button");
            if (!button || !calculator.contains(button)) return;

            if (button.dataset.key) {
                press(button.dataset.key);
                return;
            }

            state.message = "";
            state.isError = false;
            state.showing = "entry";

            if (button.dataset.field) {
                state.active = button.dataset.field;
            } else if (button.dataset.gender) {
                state.gender = button.dataset.gender;
                state.message = state.gender === "male" ? "Male selected" : "Female selected";
            } else if (button.dataset.activity) {
                state.activity = Number(button.dataset.activity);
                state.activityName = button.dataset.name + " (×" + state.activity + ")";
                state.message = state.activityName;
            }

            render();
        });

        // keyboard: digits, ".", Backspace, Escape (clear) and Enter or "=" (calculate)
        calculator.addEventListener("keydown", event => {

            if (event.ctrlKey || event.metaKey || event.altKey) return;

            let key = null;

            if (/^\d$/.test(event.key)) key = event.key;
            else if (event.key === "." || event.key === ",") key = ".";
            else if (event.key === "Backspace") key = "back";
            else if (event.key === "Escape") key = "clear";
            else if (event.key === "=" || (event.key === "Enter" && event.target === calculator)) key = "equals";

            if (key === null) return;

            event.preventDefault();
            press(key);

            const button = calculator.querySelector('[data-key="' + key + '"]');
            if (button) {
                button.classList.add("is-pressed");
                setTimeout(() => button.classList.remove("is-pressed"), 120);
            }
        });

        render();
    }


    // =========================
    // ATHENA CHATBOT
    // =========================

    const chatbotMessages = document.getElementById("chatbotMessages");
    const chatbotOptions = document.getElementById("chatbotOptions");
    const chatbotReset = document.getElementById("chatbotReset");

    let chatbotLanguage = null;

    const chatbotData = {

        en: {
            welcome: "Welcome to ATHENA Assistant. Choose a category to continue.",

            language: [
                { text: "English", action: "language", value: "en" },
                { text: "العربية", action: "language", value: "ar" }
            ],

            categories: [
                { text: "🥊 Boxing", action: "category", value: "boxing" },
                { text: "🥋 MMA", action: "category", value: "mma" },
                { text: "🧘 BJJ", action: "category", value: "bjj" },
                { text: "🏃 Training", action: "category", value: "training" },
                { text: "🥗 Nutrition", action: "category", value: "nutrition" },
                { text: "📅 Events", action: "category", value: "events" }
            ],

            questions: {

                boxing: [
                    {
                        text: "What is Boxing?",
                        answer: "Boxing is a combat sport focused on punches, movement, defense, timing and strategy."
                    },
                    {
                        text: "What skills are important?",
                        answer: "Footwork, balance, defense, timing, conditioning and proper punching technique are important."
                    },
                    { text: "Back to categories", action: "categories" }
                ],

                mma: [
                    {
                        text: "What is MMA?",
                        answer: "MMA combines techniques from multiple combat sports, including striking, wrestling and grappling."
                    },
                    {
                        text: "What should beginners learn?",
                        answer: "Beginners usually benefit from learning basic striking, movement, wrestling and grappling fundamentals with a qualified coach."
                    },
                    { text: "Back to categories", action: "categories" }
                ],

                bjj: [
                    {
                        text: "What is BJJ?",
                        answer: "Brazilian Jiu-Jitsu focuses mainly on grappling, positional control and submissions."
                    },
                    {
                        text: "Is BJJ only about strength?",
                        answer: "No. Technique, positioning, timing and leverage are major parts of BJJ."
                    },
                    { text: "Back to categories", action: "categories" }
                ],

                training: [
                    {
                        text: "How should I start?",
                        answer: "Start with basic technique, mobility, conditioning and supervised practice. Consistency is more important than rushing."
                    },
                    {
                        text: "How often should I train?",
                        answer: "A suitable schedule depends on your age, experience, recovery and coaching environment."
                    },
                    { text: "Back to categories", action: "categories" }
                ],

                nutrition: [
                    {
                        text: "What does ATHENA Nutrition do?",
                        answer: "Use the Nutrition section to estimate your daily energy needs from the information you enter."
                    },
                    {
                        text: "What should athletes focus on?",
                        answer: "A balanced diet, adequate hydration, regular meals and enough energy for training are important."
                    },
                    { text: "Back to categories", action: "categories" }
                ],

                events: [
                    {
                        text: "Upcoming events",
                        answer: "Check the Events section on ATHENA for the currently listed events."
                    },
                    {
                        text: "Where are events shown?",
                        answer: "ATHENA events are displayed in the Events section of the website."
                    },
                    { text: "Back to categories", action: "categories" }
                ]
            }
        },


        ar: {
            welcome: "أهلاً بك في مساعد ATHENA. اختار القسم اللي عايز تعرف عنه.",

            language: [
                { text: "English", action: "language", value: "en" },
                { text: "العربية", action: "language", value: "ar" }
            ],

            categories: [
                { text: "🥊 الملاكمة", action: "category", value: "boxing" },
                { text: "🥋 MMA", action: "category", value: "mma" },
                { text: "🧘 BJJ", action: "category", value: "bjj" },
                { text: "🏃 التدريب", action: "category", value: "training" },
                { text: "🥗 التغذية", action: "category", value: "nutrition" },
                { text: "📅 الأحداث", action: "category", value: "events" }
            ],

            questions: {

                boxing: [
                    {
                        text: "ما هي الملاكمة؟",
                        answer: "الملاكمة رياضة قتالية تعتمد على اللكم، الحركة، الدفاع، التوقيت والاستراتيجية."
                    },
                    {
                        text: "ما أهم مهارات الملاكمة؟",
                        answer: "حركة القدمين، التوازن، الدفاع، التوقيت، اللياقة وتنفيذ اللكمات بطريقة صحيحة من أهم المهارات."
                    },
                    { text: "العودة للأقسام", action: "categories" }
                ],

                mma: [
                    {
                        text: "ما هي MMA؟",
                        answer: "MMA رياضة قتالية تجمع بين أكثر من أسلوب، مثل الضرب والمصارعة والـGrappling."
                    },
                    {
                        text: "ماذا يتعلم المبتدئ؟",
                        answer: "يفضل أن يبدأ المبتدئ بأساسيات الضرب والحركة والمصارعة والـGrappling مع مدرب مؤهل."
                    },
                    { text: "العودة للأقسام", action: "categories" }
                ],

                bjj: [
                    {
                        text: "ما هو BJJ؟",
                        answer: "Brazilian Jiu-Jitsu يركز بشكل أساسي على الـGrappling والتحكم في الوضعيات وتقنيات الإخضاع."
                    },
                    {
                        text: "هل BJJ يعتمد على القوة فقط؟",
                        answer: "لا. التقنية، الوضعية، التوقيت واستخدام الـLeverage من أهم عناصر BJJ."
                    },
                    { text: "العودة للأقسام", action: "categories" }
                ],

                training: [
                    {
                        text: "كيف أبدأ التدريب؟",
                        answer: "ابدأ بأساسيات التقنية والحركة واللياقة والتدريب تحت إشراف مدرب مناسب. الاستمرارية أهم من الاستعجال."
                    },
                    {
                        text: "كم مرة أتدرب؟",
                        answer: "الجدول المناسب يختلف حسب العمر والخبرة والتعافي وبيئة التدريب."
                    },
                    { text: "العودة للأقسام", action: "categories" }
                ],

                nutrition: [
                    {
                        text: "قسم Nutrition بيعمل إيه؟",
                        answer: "قسم Nutrition يقدر يعطيك تقديراً لاحتياجاتك اليومية من الطاقة بناءً على البيانات التي تدخلها."
                    },
                    {
                        text: "إيه المهم في تغذية الرياضي؟",
                        answer: "التغذية المتوازنة، شرب المياه بشكل كافٍ، انتظام الوجبات وتوفير الطاقة اللازمة للتدريب أمور مهمة."
                    },
                    { text: "العودة للأقسام", action: "categories" }
                ],

                events: [
                    {
                        text: "الأحداث القادمة",
                        answer: "يمكنك مشاهدة الأحداث الموجودة حالياً في قسم Events على موقع ATHENA."
                    },
                    {
                        text: "فين الأحداث؟",
                        answer: "كل الأحداث الموجودة على الموقع يتم عرضها في قسم Events."
                    },
                    { text: "العودة للأقسام", action: "categories" }
                ]
            }
        }
    };


    const robotEl = document.getElementById("robot");

    const chatbotReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // every message/option set goes through a queue so the bot "types" one reply at a time
    let chatbotToken = 0;
    let chatbotChain = Promise.resolve();

    const chatbotWait = ms => new Promise(resolve => setTimeout(resolve, ms));

    function chatbotQueue(task) {
        const token = chatbotToken;
        chatbotChain = chatbotChain.then(() => (token === chatbotToken ? task(token) : null));
    }

    function robotSpeaking(on) {
        if (robotEl) robotEl.classList.toggle("is-speaking", on);
    }

    function chatbotScroll() {
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }


    // =========================
    // ROBOT VOICE (text to speech)
    // =========================

    const chatbotVoiceBtn = document.getElementById("chatbotVoice");
    const ttsSupported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

    let ttsOn = true;
    let ttsVoices = [];
    let ttsWarnedArabic = false;

    try {
        ttsOn = localStorage.getItem("athena-voice") !== "off";
    } catch (error) {
        ttsOn = true;
    }

    function ttsLoadVoices() {
        ttsVoices = window.speechSynthesis.getVoices() || [];
    }

    function ttsPickVoice(lang) {

        const list = ttsVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith(lang));

        if (!list.length) return null;

        const prefer = lang === "ar" ? ["ar-eg", "ar-sa"] : ["en-us", "en-gb"];

        for (const code of prefer) {
            const match = list.find(v => v.lang.toLowerCase().replace("_", "-") === code);
            if (match) return match;
        }

        return list[0];
    }

    function ttsStop() {
        if (ttsSupported) window.speechSynthesis.cancel();
    }

    function ttsBusy() {
        return ttsSupported && (window.speechSynthesis.speaking || window.speechSynthesis.pending);
    }

    function ttsSpeak(text) {

        if (!ttsSupported || !ttsOn) return;

        // browsers only allow speech after the visitor has clicked or tapped the page
        if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;

        const clean = text
            .replace(/[\p{Extended_Pictographic}\u200d\ufe0f]/gu, "")
            .replace(/\s*[·•|→←]\s*/g, ", ")
            .replace(/\s+/g, " ")
            .trim();

        if (!clean) return;

        // "English / عربي" lines are spoken one language at a time; long text is spoken sentence by sentence
        const parts = [];

        clean.split(/\s+\/\s+/).forEach(part => {
            part.split(/(?<=[.!?؟…])\s+/).forEach(sentence => {
                if (sentence.trim()) parts.push(sentence.trim());
            });
        });

        parts.forEach(part => {

            const arabic = /[\u0600-\u06FF]/.test(part);
            const utterance = new SpeechSynthesisUtterance(part);
            const voice = ttsPickVoice(arabic ? "ar" : "en");

            if (voice) {
                utterance.voice = voice;
                utterance.lang = voice.lang;
            } else {
                utterance.lang = arabic ? "ar-EG" : "en-US";

                if (arabic && ttsVoices.length && !ttsWarnedArabic && window.athenaToast) {
                    ttsWarnedArabic = true;
                    window.athenaToast("No Arabic voice is installed on this device.");
                }
            }

            utterance.rate = 1;
            utterance.pitch = arabic ? 1 : 0.85;

            utterance.onstart = () => robotSpeaking(true);

            const finished = () => {
                setTimeout(() => {
                    if (!ttsBusy()) robotSpeaking(false);
                }, 60);
            };

            utterance.onend = finished;
            utterance.onerror = finished;

            window.speechSynthesis.speak(utterance);
        });
    }

    function ttsRender() {

        if (!chatbotVoiceBtn) return;

        chatbotVoiceBtn.classList.toggle("is-off", !ttsOn);
        chatbotVoiceBtn.setAttribute("aria-pressed", ttsOn ? "true" : "false");
        chatbotVoiceBtn.setAttribute(
            "aria-label",
            ttsOn ? "Turn the robot's voice off" : "Turn the robot's voice on"
        );
        chatbotVoiceBtn.title = ttsOn ? "Voice on" : "Voice off";
    }

    if (ttsSupported) {

        ttsLoadVoices();

        if (window.speechSynthesis.addEventListener) {
            window.speechSynthesis.addEventListener("voiceschanged", ttsLoadVoices);
        }

        // stop talking when the visitor leaves the page
        window.addEventListener("pagehide", ttsStop);
    }

    if (chatbotVoiceBtn) {

        if (!ttsSupported) {
            chatbotVoiceBtn.hidden = true;
        }

        ttsRender();

        chatbotVoiceBtn.addEventListener("click", () => {

            ttsOn = !ttsOn;

            try {
                localStorage.setItem("athena-voice", ttsOn ? "on" : "off");
            } catch (error) {
                /* storage unavailable — ignore */
            }

            ttsRender();
            ttsStop();

            if (ttsOn) {
                // let the visitor hear it straight away: read the last thing the robot said
                const spoken = chatbotMessages ? chatbotMessages.querySelectorAll(".chatbot-message.bot:not(.typing)") : [];
                const last = spoken[spoken.length - 1];
                ttsSpeak(last ? last.textContent : "Hello, I am Athena.");
            } else {
                robotSpeaking(false);
            }
        });
    }


    function chatbotAddMessage(text, type = "bot") {

        if (!chatbotMessages) return;

        chatbotQueue(async token => {

            if (type === "bot") {

                const typing = document.createElement("div");
                typing.className = "chatbot-message bot typing";
                typing.innerHTML = "<i></i><i></i><i></i>";
                chatbotMessages.appendChild(typing);
                chatbotScroll();

                robotSpeaking(true);

                await chatbotWait(chatbotReducedMotion ? 0 : Math.min(900, 350 + text.length * 8));

                if (token !== chatbotToken) return;

                typing.remove();
            }

            const message = document.createElement("div");
            message.className = `chatbot-message ${type}`;
            message.textContent = text;

            // Arabic text should read right-to-left
            if (/[\u0600-\u06FF]/.test(text)) {
                message.dir = "rtl";
            }

            chatbotMessages.appendChild(message);
            chatbotScroll();

            if (type === "bot") {
                ttsSpeak(text);
            }
        });
    }


    function chatbotShowOptions(options) {

        if (!chatbotOptions) return;

        chatbotQueue(() => {

            chatbotOptions.innerHTML = "";

            options.forEach(option => {

                const button = document.createElement("button");
                button.className = "chatbot-option";
                button.type = "button";
                button.textContent = option.text;

                button.addEventListener("click", () => chatbotHandleOption(option));

                chatbotOptions.appendChild(button);
            });

            if (!ttsBusy()) robotSpeaking(false);
        });
    }


    function chatbotStart() {

        if (!chatbotMessages || !chatbotOptions) {
            return;
        }

        // cancel anything still being "typed" or spoken
        chatbotToken += 1;
        chatbotChain = Promise.resolve();
        ttsStop();

        chatbotMessages.innerHTML = "";
        chatbotOptions.innerHTML = "";
        chatbotLanguage = null;
        robotSpeaking(false);

        chatbotAddMessage("Welcome to ATHENA Assistant / أهلاً بك في مساعد ATHENA");
        chatbotAddMessage("Choose your language / اختار اللغة", "bot");

        chatbotShowOptions(chatbotData.en.language);
    }


    function chatbotHandleOption(option) {

        // remove the buttons right away so they cannot be clicked twice
        if (chatbotOptions) chatbotOptions.innerHTML = "";

        // a new choice interrupts whatever the robot was still saying
        ttsStop();

        if (option.action === "language") {

            chatbotLanguage = option.value;

            const data = chatbotData[chatbotLanguage];

            chatbotAddMessage(option.value === "ar" ? "العربية" : "English", "user");
            chatbotAddMessage(data.welcome, "bot");
            chatbotShowOptions(data.categories);

            return;
        }

        if (!chatbotLanguage) {
            chatbotStart();
            return;
        }

        const data = chatbotData[chatbotLanguage];

        if (option.action === "category") {

            chatbotAddMessage(option.text, "user");

            chatbotAddMessage(
                chatbotLanguage === "ar" ? "اختار سؤالك:" : "Choose a question:",
                "bot"
            );

            chatbotShowOptions(data.questions[option.value]);

            return;
        }

        if (option.action === "categories") {

            chatbotAddMessage(option.text, "user");
            chatbotAddMessage(data.welcome, "bot");
            chatbotShowOptions(data.categories);

            return;
        }

        if (option.answer) {

            chatbotAddMessage(option.text, "user");
            chatbotAddMessage(option.answer, "bot");

            chatbotShowOptions([
                {
                    text: chatbotLanguage === "ar" ? "العودة للأقسام" : "Back to categories",
                    action: "categories"
                }
            ]);
        }
    }

    if (chatbotReset) {
        chatbotReset.addEventListener("click", chatbotStart);
    }

    chatbotStart();

    // =========================
    // ROBOT: eyes follow the pointer
    // =========================

    if (robotEl) {

        const head = document.getElementById("robotHead");

        const eyes = Array.from(robotEl.querySelectorAll(".robot-eye")).map(eye => ({
            eye: eye,
            iris: eye.querySelector(".robot-iris"),
            x: 0,
            y: 0
        }));

        const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

        let tilt = 0;
        let visible = false;
        let running = false;

        const follow = event => {
            pointer.x = event.clientX;
            pointer.y = event.clientY;
        };

        window.addEventListener("pointermove", follow, { passive: true });
        window.addEventListener("pointerdown", follow, { passive: true });

        function frame() {

            if (!visible) {
                running = false;
                return;
            }

            const ease = chatbotReducedMotion ? 1 : 0.22;

            eyes.forEach(item => {

                const rect = item.eye.getBoundingClientRect();
                const dx = pointer.x - (rect.left + rect.width / 2);
                const dy = pointer.y - (rect.top + rect.height / 2);
                const distance = Math.hypot(dx, dy) || 1;

                // how far the iris can travel inside the eye, and how far away the pointer must be to reach it
                const room = (item.eye.clientWidth - item.iris.offsetWidth) / 2 - 1;
                const reach = Math.min(1, distance / 160);

                item.x += (dx / distance * room * reach - item.x) * ease;
                item.y += (dy / distance * room * reach - item.y) * ease;

                item.iris.style.transform =
                    "translate(" + item.x.toFixed(2) + "px, " + item.y.toFixed(2) + "px)";
            });

            // the head leans a little toward the pointer
            const headRect = head.getBoundingClientRect();
            const side = (pointer.x - (headRect.left + headRect.width / 2)) / (window.innerWidth / 2);
            const wanted = chatbotReducedMotion ? 0 : Math.max(-1, Math.min(1, side)) * 4;

            tilt += (wanted - tilt) * 0.12;
            head.style.transform = "rotate(" + tilt.toFixed(2) + "deg)";

            requestAnimationFrame(frame);
        }

        function start() {
            if (!running) {
                running = true;
                requestAnimationFrame(frame);
            }
        }

        if ("IntersectionObserver" in window) {
            new IntersectionObserver(entries => {
                visible = entries[0].isIntersecting;
                if (visible) start();
            }).observe(robotEl);
        } else {
            visible = true;
            start();
        }

        // blink now and then
        function blinkLater() {
            setTimeout(() => {
                robotEl.classList.add("is-blinking");
                setTimeout(() => {
                    robotEl.classList.remove("is-blinking");
                    blinkLater();
                }, 130);
            }, 2500 + Math.random() * 3500);
        }

        if (!chatbotReducedMotion) blinkLater();
    }



    // =========================
    // ACCOUNT CREATED NOTIFICATION
    // =========================

    const params = new URLSearchParams(window.location.search);

    if (params.get("joined") === "true") {

        let email = null;

        try {
            email = localStorage.getItem("athenaEmail");
        } catch (error) {
            email = null;
        }

        if (email) {

            const notification = document.createElement("div");
            notification.className = "success-notification";

            const icon = document.createElement("div");
            icon.className = "success-icon";
            icon.textContent = "✓";

            const body = document.createElement("div");

            const title = document.createElement("strong");
            title.textContent = "Account Created Successfully";

            const text = document.createElement("p");
            text.append("Your email ");
            const bold = document.createElement("b");
            bold.textContent = email;   // textContent avoids HTML injection
            text.append(bold, " has been saved.");

            body.append(title, text);
            notification.append(icon, body);
            document.body.appendChild(notification);

            setTimeout(() => notification.classList.add("show"), 100);

            setTimeout(() => {
                notification.classList.remove("show");
                setTimeout(() => notification.remove(), 400);
            }, 5000);

            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }


    // =========================
    // DISCIPLINE CARDS → PAGES
    // =========================

    const disciplinePages = {
        boxing: "boxing.html",
        mma: "mma.html",
        "muay-thai": "muay-thai.html",
        bjj: "bjj.html",
        wrestling: "wrestling.html",
        kickboxing: "kickboxing.html",
        judo: "judo.html",
        karate: "karate.html"
    };

    // Cards that are already <a> links navigate by themselves
    document.querySelectorAll(".discipline-card:not(a)").forEach(card => {
        card.addEventListener("click", () => {
            const page = disciplinePages[card.dataset.sport];

            if (page) {
                window.location.href = page;
            }
        });
    });


    console.log("ATHENA Combat Sports loaded successfully.");

});
