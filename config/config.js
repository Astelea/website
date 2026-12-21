var config = {
    /* Demo profile data for the template. Replace as needed. */
    name: "Effie Tomkinson",
    username: "Effie Tomkinson (Astelea)",
    sex: "Systems Administrator",
    age: "United Kingdom",
    phone: '<a href="https://github.com/Average-French-Deleter target="_blank">github.com/Average-French-Deleter</a>',
    email: "effietks@gmail.com",
    address: '<a href="https://average-french-deleter.github.io/website/" target="_blank">average-french-deleter.github.io/website/</a>',
    qq: '<strong>Template saved you time?</strong> <a href="https://happysnaker.github.io/support/#from-resume" target="_blank">Tip ¥9.9 / ¥19.9 via WeChat / Alipay</a><br><strong>Portfolio still feels generic / student-ish?</strong> <a href="https://happysnaker.github.io/review/" target="_blank">Book a ¥29.9 quick read / ¥99 async review</a>',
    log: "Astelea.",

    motto: [
        "Build useful things, then explain them clearly.",
        "Reliability is a feature.",
        "Keep systems simple, observable, and operable.",
        "Write less magic, ship more signal.",
        "Good documentation compounds engineering impact."
    ],

    welcome: "Systems Administrator & Security Analyst<br>Pokémon VGC Competitor & Coach<br>Game Challenge Runner & Technical Player<br>Competitive Rhythm Game Charter",

    about: "Hey, I'm Effie, I've worked as a Systems Administrator for over two years and have dealt with live cyber attacks. I've built a networking program to scan for vulnerabilities without having to import libraries. I also have played in several tournaments for rhythm games and Pokemon VGC. I also do challenge runs for games like modded Minecraft, Arcaea, Celeste, etc.",

    skills: [
        ["Go", 90, "#00ADD8"],
        ["Java", 88, "#f89820"],
        ["Distributed Systems", 85, "#7c3aed"],
        ["SQL / Storage", 88, "#14b8a6"],
        ["Observability", 80, "#22c55e"],
        ["Networking / OS", 78, "#f59e0b"]
    ],

    skills_description: "<ul>" +
        "<li>Go / Java 后端服务设计与基础工程搭建。</li>" +
        "<li>关注 RPC、超时/重试、幂等、缓存、队列与服务治理。</li>" +
        "<li>重视日志、指标、追踪与线上可观测性。</li>" +
        "<li>具备数据库索引、事务、SQL 调优与存储基础。</li>" +
        "<li>喜欢把工程经验整理成模板、清单与可复用资产。</li>" +
        "</ul>",

    portfolio: [
        ["./images/card-oss-contrib.png", "https://github.com/happysnaker/qq-ai-bot", "qq-ai-bot", "Self-hosted QQ ↔ AI bot scaffold with OneBot 11 / NapCat / LLOneBot, ACP-compatible agents, persistent sessions, progress streaming, and a Docker demo."],
        ["./images/card-oss-contrib.png", "https://github.com/github/docs/pulls?q=is%3Apr+author%3Ahappysnaker", "Open-source contributions", "Recent docs and engineering contributions across GitHub Docs, Docker Docs, OpenTelemetry, Prometheus, chi, and Vue docs."]
    ],

    work: [
        ["2026 — Present", "<br>Open-source builder",
            "<p><strong>Independent engineering work</strong></p>" +
            "<p>Package practical backend assets and learning material for public reuse, including starters, checklists, notes, and documentation improvements.</p>" +
            "<p>Emphasis: clean service structure, operational clarity, and reusable engineering patterns.</p>"
        ],
        ["2026 — Present", "<br>Documentation contributor",
            "<p><strong>OSS engineering contributions</strong></p>" +
            "<p>Actively contribute small but real fixes, behavior clarifications, and developer-experience improvements across urfave/cli, chi, GitHub Docs, Docker Docs, OpenTelemetry Go, Prometheus, and Vue docs.</p>" +
            "<p>Focus on accuracy, developer experience, and making complex systems easier to understand.</p>"
        ]
    ],

    others: [
        ["2026-06", "Ongoing OSS contributions", "Opened pull requests for GitHub Docs, Docker Docs, OpenTelemetry Go, Prometheus, chi, and Vue docs."],
        ["2026-06", "Technical writing", "Maintain a personal technical site with notes on backend engineering, Java/Go, and systems topics."]
    ],

    icon: [
        ["./svg/github.svg", "https://github.com/happysnaker", "GitHub profile"],
        ["./svg/博客.svg", "https://happysnaker.github.io/", "Technical blog"],
        ["./svg/github.svg", "https://happysnaker.github.io/support/#from-resume", "Support via WeChat / Alipay"]
    ],

    url: [
        "./images/index_background.jpg",
        "./images/avatar.jpg",
        "./images/work-bk.png",
        "./images/4.jpg"
    ]
}
