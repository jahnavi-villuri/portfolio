// PROJECTS: add a { ... } block to show a new project card.
// Fields: title, summary, highlights (bullets), tags, links [{ label, href }].
// Only describe what you personally built. Omit a link to hide it; GitHub links show live star counts.
export const projects = [
  {
    title: "SmartShield AI",
    featured: true,
    summary:
      "A learning project covering the full machine-learning lifecycle for spam, phishing-URL and harmful-comment detection with traditional machine learning.",
    highlights: [
      "Four detectors in one Streamlit app: SMS (not spam / promotional / scam), email (spam and phishing), comments (six harmful-content labels) and URL (phishing).",
      "Pipeline from data inspection, cleaning, deduplication and splitting to model training, evaluation and saved models.",
      "389 automated tests, linting and GitHub Actions CI. Known weaknesses (such as false alarms) are documented, and the app states it must not be used for real security decisions."
    ],
    images: [
      { src: "images/projects/smartshield-home.jpg", alt: "SmartShield AI home page showing four detectors online and a warning that predictions can be wrong", caption: "Home" },
      { src: "images/projects/smartshield-url.jpg", alt: "SmartShield AI URL detector flagging a look-alike login address as potentially phishing with a model score of 0.96", caption: "URL detector" },
      { src: "images/projects/smartshield-sms.jpg", alt: "SmartShield AI SMS tab with example messages and an Analyze SMS button", caption: "SMS detector" },
      { src: "images/projects/smartshield-how-it-works.jpg", alt: "SmartShield AI explanation of the six steps of a check: input, clean, features, model, threshold and explain", caption: "How a check works" },
      { src: "images/projects/smartshield-dashboard.jpg", alt: "SmartShield AI dashboard with overview tiles and charts comparing detection and false-alarm rates for email, SMS and URL", caption: "Dashboard" }
    ],
    tags: ["Python", "scikit-learn", "Streamlit", "pandas", "pytest", "GitHub Actions"],
    links: [{ label: "Code", href: "https://github.com/jahnavi-villuri/SmartShield-AI", stats: false }]
  },
  {
    title: "BodySculpt: Health & Workout Planner",
    featured: true,
    summary:
      "A full-stack web app that generates fitness and meal plans from body shape and weight goals, with calorie calculations.",
    highlights: [
      "Safety-limit algorithm that restricts unsafe calorie goals below 1,200/1,500 kcal and calculates healthy timelines.",
      "Express REST API (GET and POST /api/state) that persists user profiles and meal logs to a JSON file database.",
      "Debounced HTTP request engine that prevents excessive server payload during high-frequency user inputs."
    ],
    images: [
      { src: "images/projects/bodysculpt-calorie-blueprint.jpg", alt: "BodySculpt profile form and calorie blueprint showing BMR, maintenance calories, daily adjustment and macronutrient targets", caption: "Calorie blueprint" },
      { src: "images/projects/bodysculpt-workout-routine.jpg", alt: "BodySculpt body-shape selection, goal pathway and a generated sculpting workout routine table", caption: "Workout routine" },
      { src: "images/projects/bodysculpt-meal-tracker.jpg", alt: "BodySculpt step and cardio target, cheat-meal strategy and daily meal log with a remaining calorie budget", caption: "Meal tracker" },
      { src: "images/projects/bodysculpt-daily-planner.jpg", alt: "BodySculpt daily planner with a weekly calendar, food plan and meal log", caption: "Daily planner" }
    ],
    tags: ["Node.js", "Express", "JavaScript", "HTML/CSS", "REST API"],
    links: [{ label: "Code", href: "https://github.com/jahnavi-villuri/Body-sculpt", stats: false }]
  },
  {
    title: "Temple & Pilgrimage Crowd Management System",
    summary:
      "A pilgrimage analytics platform built for the Smart India Hackathon (SIH) to monitor and manage temple footfall.",
    highlights: [
      "Integrated historical footfall datasets and local climate data to predict crowd density on future dates.",
      "Built location-based tracking interfaces that show live crowd metrics and weather alerts."
    ],
    tags: ["Python", "Predictive Modeling", "REST API"],
    links: []
  },
  {
    title: "README Auto Generator",
    summary:
      "A Flask web tool that formats unstructured user input into standardized GitHub README.md files.",
    highlights: [
      "Structured context templates for technical sections (installation, features, license).",
      "Automated file-export pipeline for one-click README downloads."
    ],
    tags: ["Python", "Flask", "Context Engineering", "HTML/CSS"],
    links: [{ label: "Code", href: "https://github.com/jahnavi-villuri/readme-auto-generator", stats: false }]
  }
];
