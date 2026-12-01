/*
 * All portfolio copy lives here. Edit this file to update the site.
 * Strings are inserted as HTML, so use &amp; for "&" and &lt; for "<".
 */
window.PORTFOLIO = {
  /* ---------- Tracks (the "choose a path" cards + header toggle) ---------- */
  tracks: {
    swe: {
      short: 'SWE',
      color: '#34d399',
      label: 'Software Engineering',
      text: 'Backend, frontend, iOS and web: production services and the interfaces people use on top of them.',
      points: ['FastAPI · NestJS · Spring Boot', 'React · TypeScript · Swift', 'Kafka · Redis · AWS'],
      icon: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
      hero: {
        eyebrow: 'BACKEND · FRONTEND · iOS · WEB',
        role: 'Software Engineer',
        intro: 'CS &amp; Applied Math at UC Berkeley. I build scalable, low-latency services and the apps on top of them, from FastAPI and Spring Boot backends to React and Swift clients, with Rust where performance matters.',
        stats: [
          ['5', 'software engineering internships'],
          ['1.2K+', 'concurrent users at p95 under 300ms'],
          ['1M+', 'monthly requests through services I built'],
        ],
      },
      about: {
        title: 'I build software that holds up in production.',
        body: [
          'At EY I built backend services for an enterprise GenAI platform that tracks 300K+ users and 1M+ monthly AI requests. At Finbud AI I scaled a FastAPI + Redis backend to 1,200+ concurrent users. At a commercial bank I shipped secure Spring Boot APIs and the CI/CD pipeline behind them.',
          'At U2U Network I worked on the U2DPN iOS app, writing Rust services for transaction processing. Rust is my pick for hot paths, the same move teams like Discord made when latency started to matter.',
        ],
        file: 'hoang.rs',
        code: 'rust',
      },
      skills: ['backend', 'frontend', 'lang', 'cloud', 'data', 'security'],
      projects: ['u2dpn', 'tradinglab', 'bearcharts'],
    },

    ai: {
      short: 'AI/ML',
      color: '#f472b6',
      label: 'AI &amp; ML Engineering',
      text: 'RAG pipelines, LLM evaluation and ML models, plus the backend infrastructure that serves them at scale.',
      points: ['RAG · Embeddings · MCP', 'Hugging Face · PyTorch', 'XGBoost · LightGBM'],
      icon: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/>',
      hero: {
        eyebrow: 'AI ENGINEER · ML ENGINEER · LLM INFRA',
        role: 'AI × ML Engineer',
        intro: 'CS &amp; Applied Math at UC Berkeley. I build the infrastructure behind AI products: RAG pipelines, embedding workflows, LLM evaluation and the low-latency backends that serve them.',
        stats: [
          ['1M+', 'monthly AI requests metered at EY'],
          ['10K+', 'documents embedded for RAG retrieval'],
          ['3x', 'ML content-scoring throughput'],
        ],
      },
      about: {
        title: 'From retrieval to response, built to scale.',
        body: [
          'At EY I connected 10K+ internal documents to EYQ retrieval workflows and cut RAG p95 latency by 35% across 50K+ daily requests. At Finbud AI I automated embeddings for 10K+ financial documents and evaluated LLM workflows across 500+ test prompts.',
          'On the ML side, I tuned XGBoost and LightGBM models to triple content-scoring throughput. My stack is Python first, and I use Rust for fast data paths: Hugging Face tokenizers and Polars are written in Rust for a reason.',
        ],
        file: 'hoang.py',
        code: 'python',
      },
      skills: ['ai', 'ml', 'backend', 'data', 'lang', 'cloud'],
      projects: ['tradinglab', 'u2dpn', 'bearcharts'],
    },

    security: {
      short: 'Security',
      color: '#fbbf24',
      label: 'Security Engineering',
      text: 'Authentication, authorization and secure delivery: hardening APIs and pipelines before they reach production.',
      points: ['IAM · JWT · OAuth 2.0', 'Rate limiting · Validation', 'Semgrep · CI/CD'],
      icon: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
      hero: {
        eyebrow: 'APPSEC · IAM · SECURE CI/CD',
        role: 'Security Engineer',
        intro: 'CS &amp; Applied Math at UC Berkeley. On a bank\'s Security Platform team I hardened IAM APIs and put security scanning into every deploy. I like memory-safe, well-tested code, which is part of why I write Rust.',
        stats: [
          ['−45%', 'unauthorized request attempts'],
          ['−50%', 'deploy rollback risk with Semgrep in CI'],
          ['−40%', 'debugging time from observability'],
        ],
      },
      about: {
        title: 'Secure by default, observable when it isn\'t.',
        body: [
          'On a commercial bank\'s Security Platform team I implemented JWT authorization, input validation and rate limiting for the IAM service, cutting unauthorized request attempts by 45%, and built a CI/CD pipeline with Semgrep scans that halved rollback risk.',
          'At U2U Network I built validation pipelines on cryptographic primitives in Rust. In TradingLab I run Google OAuth 2.0, JWT, Redis rate limiting and audit logging end to end.',
        ],
        file: 'hoang.go',
        code: 'go',
      },
      skills: ['security', 'backend', 'cloud', 'lang', 'data', 'ai'],
      projects: ['tradinglab', 'u2dpn', 'bearcharts'],
    },

    quant: {
      short: 'Quant',
      color: '#a78bfa',
      label: 'Quant &amp; Fintech',
      text: 'Applied math, probability and backtesting, with production experience at a bank and a financial AI startup.',
      points: ['Probability · Statistics', 'Backtesting · Risk', 'Python · Rust · C++'],
      icon: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/>',
      hero: {
        eyebrow: 'APPLIED MATH · BACKTESTING · FINTECH',
        role: 'Quant × Developer',
        intro: 'Applied Math &amp; CS at UC Berkeley. I build trading and financial systems with precise math and low-latency code: a multi-asset backtester, a financial RAG assistant, and transaction monitoring at a bank.',
        stats: [
          ['450+', 'tutoring sessions in probability, stats &amp; linear algebra'],
          ['10K+', 'financial documents in a RAG pipeline'],
          ['2', 'fintech internships'],
        ],
      },
      about: {
        title: 'Math first, then make it fast.',
        body: [
          'I study Applied Mathematics alongside CS and have tutored 450+ sessions across calculus, probability, statistics, differential equations and linear algebra. TradingLab, my DCA backtesting platform, simulates multi-asset portfolios with take-profit and stop-loss logic and uses precision math for every calculation.',
          'At Finbud AI I built the backend for a financial RAG assistant, and at a commercial bank I monitored global transaction services. For latency-sensitive paths I reach for Rust or C++.',
        ],
        file: 'hoang.py',
        code: 'quant',
      },
      skills: ['quant', 'ml', 'lang', 'data', 'backend', 'ai'],
      projects: ['tradinglab', 'u2dpn', 'bearcharts'],
    },
  },

  /* ---------- Landing hero (before a track is chosen) ---------- */
  landing: {
    eyebrow: 'SWE · AI/ML · SECURITY · QUANT',
    role: 'Software Engineer Intern',
    intro: 'CS &amp; Applied Math at UC Berkeley, looking for Summer 2027 software engineering internships. Pick the track that fits your team and the page will rebuild around it.',
    stats: [
      ['5', 'software engineering internships'],
      ['1M+', 'monthly AI requests through systems I built'],
      ['450+', 'math tutoring sessions led'],
    ],
  },

  /* ---------- About code panels ---------- */
  code: {
    rust: `<span class="k">let</span> <span class="v">hoang</span> = <span class="t">Engineer</span> {
    <span class="f">role</span>: <span class="s">"SWE Intern · Summer 2027"</span>,
    <span class="f">school</span>: <span class="s">"UC Berkeley · CS + Applied Math"</span>,
    <span class="f">backend</span>: <span class="s">"FastAPI, NestJS, Spring Boot"</span>,
    <span class="f">frontend</span>: <span class="s">"React, TypeScript, Swift"</span>,
    <span class="f">hot_paths</span>: <span class="s">"Rust"</span>,
    <span class="f">shipped</span>: <span class="s">"U2DPN on the App Store"</span>,
};`,
    python: `<span class="v">hoang</span> = <span class="t">Engineer</span>(
    <span class="f">role</span>=<span class="s">"AI / ML Engineer Intern"</span>,
    <span class="f">school</span>=<span class="s">"UC Berkeley · CS + Applied Math"</span>,
    <span class="f">llm</span>=[<span class="s">"RAG"</span>, <span class="s">"embeddings"</span>, <span class="s">"MCP"</span>, <span class="s">"evals"</span>],
    <span class="f">ml</span>=[<span class="s">"PyTorch"</span>, <span class="s">"XGBoost"</span>, <span class="s">"LightGBM"</span>],
    <span class="f">serving</span>=<span class="s">"FastAPI + Redis, p95 &lt; 300ms"</span>,
    <span class="f">scale</span>=<span class="s">"1M+ AI requests / month"</span>,
)`,
    go: `<span class="v">hoang</span> := <span class="t">Engineer</span>{
    <span class="f">Role</span>:     <span class="s">"Security Engineer Intern"</span>,
    <span class="f">School</span>:   <span class="s">"UC Berkeley · CS + Applied Math"</span>,
    <span class="f">AuthN</span>:    <span class="s">"JWT, OAuth 2.0, IAM"</span>,
    <span class="f">Defenses</span>: <span class="s">"rate limiting, input validation"</span>,
    <span class="f">Pipeline</span>: <span class="s">"GitHub Actions + Semgrep"</span>,
    <span class="f">Crypto</span>:   <span class="s">"Rust validation pipelines"</span>,
}`,
    quant: `<span class="k">import</span> numpy <span class="k">as</span> np

<span class="v">hoang</span> = <span class="t">Engineer</span>(
    <span class="f">role</span>=<span class="s">"Quant Developer Intern"</span>,
    <span class="f">math</span>=[<span class="s">"probability"</span>, <span class="s">"statistics"</span>, <span class="s">"linear algebra"</span>],
    <span class="f">built</span>=<span class="s">"TradingLab: multi-asset DCA backtester"</span>,
    <span class="f">precision</span>=<span class="s">"BigNumber.js, no float drift"</span>,
    <span class="f">fast_paths</span>=[<span class="s">"Rust"</span>, <span class="s">"C++"</span>],
)`,
  },

  /* ---------- Skill cards (each track picks 6, in order) ---------- */
  skills: {
    backend: {
      big: 'p95 ↓', title: 'Backend &amp; APIs',
      text: 'REST services, caching and data stores tuned for throughput and low tail latency.',
      chips: ['FastAPI', 'NestJS', 'Spring Boot', 'REST', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
    },
    frontend: {
      big: 'React · Swift', title: 'Frontend, Web &amp; iOS',
      text: 'Web apps and iOS clients, from internal tools used by 100+ people to an App Store launch.',
      chips: ['React', 'Redux', 'TypeScript', 'Swift', 'iOS', 'HTML/CSS', 'Bootstrap'],
    },
    lang: {
      big: 'Py · TS · Rust', title: 'Languages',
      text: {
        swe: 'Python and TypeScript day to day, Go and Java in production, and Rust for latency-critical services.',
        ai: 'Python for models and pipelines, and Rust for fast data paths like tokenizers and dataframes.',
        security: 'Memory-safe Rust where it counts, plus Go, Java and Python across services and tooling.',
        quant: 'Python for research, and Rust or C++ when execution speed and determinism matter.',
      },
      chips: ['Python', 'TypeScript', 'Go', 'Java', 'C++', 'Swift', 'Rust', 'SQL'],
    },
    cloud: {
      big: 'Ship it', title: 'Cloud, CI/CD &amp; Observability',
      text: 'Automated pipelines, containers and dashboards that make deploys boring and incidents short.',
      chips: ['AWS', 'Docker', 'GitHub Actions', 'Prometheus', 'Grafana', 'CloudWatch', 'Pytest', 'Selenium'],
    },
    data: {
      big: 'Stream', title: 'Data &amp; Streaming',
      text: 'Pipelines that ingest, validate and move data reliably between services.',
      chips: ['Kafka', 'Airflow', 'Redis', 'PostgreSQL', 'MongoDB', 'ETL'],
    },
    security: {
      big: 'AuthN · Z', title: 'Security',
      text: 'Identity, access control and secure delivery for production APIs.',
      chips: ['IAM', 'JWT', 'OAuth 2.0', 'Rate limiting', 'Input validation', 'Semgrep', 'Cryptography'],
    },
    ai: {
      big: 'RAG · LLM', title: 'AI &amp; LLMs',
      text: 'Retrieval pipelines, embeddings, agents and evaluation for production assistants.',
      chips: ['LLMs', 'RAG', 'Embeddings', 'MCP', 'OpenAI API', 'Hugging Face', 'SSE streaming'],
    },
    ml: {
      big: 'Models', title: 'Machine Learning',
      text: 'Training, tuning and evaluating models, with the math to know why they work.',
      chips: ['PyTorch', 'XGBoost', 'LightGBM', 'Model evaluation', 'Probability', 'Linear Algebra'],
    },
    quant: {
      big: 'σ · μ', title: 'Quant &amp; Math',
      text: 'Probability, statistics and backtesting, built on Applied Math coursework at Berkeley.',
      chips: ['Probability', 'Statistics', 'Linear Algebra', 'Differential Equations', 'Backtesting', 'Risk analysis'],
    },
  },

  /* ---------- Experience (same for every track, newest first) ---------- */
  experience: [
    {
      company: 'Finbud AI', role: 'Software Engineering Intern',
      date: 'May 2026 – Aug 2026', loc: 'Chicago, IL',
      bullets: [
        'Built scalable, low-latency backend services with FastAPI and Redis for a financial RAG assistant, supporting 1,200+ concurrent users at p95 latency under 300ms.',
        'Automated embedding generation and refresh workflows for 10K+ financial documents, improving retrieval consistency for multilingual financial queries.',
        'Evaluated HuggingFace-based LLM and GenAI workflows across 500+ test prompts for reasoning quality, retrieval grounding and response consistency.',
      ],
      metric: '1,200+ concurrent users · p95 &lt; 300ms',
      tags: ['FastAPI', 'Redis', 'RAG', 'HuggingFace'],
    },
    {
      company: 'eSmart Solutions Agency', role: 'Software Engineering Intern',
      date: 'Sep 2025 – Dec 2025', loc: 'Saint Paul, MN',
      bullets: [
        'Implemented Prometheus/Grafana dashboards and structured logging to track pipeline health and failures, cutting debugging time by 40%.',
        'Optimized XGBoost and LightGBM models for ML-driven content scoring, improving weekly content processing throughput by 3x.',
      ],
      metric: '3x throughput · −40% debugging time',
      tags: ['Prometheus', 'Grafana', 'XGBoost', 'LightGBM'],
    },
    {
      company: 'Ernst &amp; Young (EY.ai)', role: 'Software Engineering Intern',
      date: 'May 2025 – Aug 2025', loc: 'Southeast Asia',
      bullets: [
        'Developed Python and Airflow pipelines to ingest, validate and index 10K+ internal documents into EYQ retrieval workflows, reducing stale or missing data by 40%.',
        'Engineered EYQ platform backend features with FastAPI, PostgreSQL and Redis: token metering and file quota services tracking 300K+ users and 1M+ monthly AI requests.',
        'Optimized LLM and RAG request pipelines with async Python, Redis caching and connection pooling, cutting p95 latency by 35% across 50K+ daily requests.',
      ],
      metric: '300K+ users · 1M+ AI requests/mo · −35% p95',
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Airflow'],
    },
    {
      company: 'Commercial Bank', role: 'Software Engineer Intern · Security Platform Team',
      date: 'Jan 2025 – May 2025', loc: 'Singapore',
      bullets: [
        'Built an automated CI/CD pipeline for the IAM Service with GitHub Actions and Docker Compose, reducing deploy rollback risk by 50% with integrated Semgrep security scans.',
        'Integrated Prometheus and Grafana with AWS CloudWatch to monitor global transaction service performance, cutting idle EC2 cost by $5,000/month.',
        'Implemented secure Java Spring Boot APIs with JWT authorization, input validation and rate limiting, reducing unauthorized request attempts by 45%.',
      ],
      metric: '−50% rollback risk · −45% unauthorized requests',
      tags: ['Spring Boot', 'AWS', 'CI/CD', 'Security'],
    },
    {
      company: 'U2U Network', role: 'Software Engineer Intern',
      date: 'May 2024 – Aug 2024', loc: 'Remote',
      featured: true,
      bullets: [
        '<strong>Backend Engineering:</strong> Developed Rust-based services and smart contracts for transaction processing, improving execution efficiency and ensuring deterministic state consistency.',
        '<strong>Performance &amp; Reliability:</strong> Architected secure validation pipelines using cryptographic primitives and optimized algorithms to support scalable, low-latency transaction throughput.',
        '<strong>iOS &amp; Streaming:</strong> Worked across the Swift iOS client for U2DPN and the Kafka event streams connecting it to backend services.',
      ],
      metric: 'Shipped in <a href="#projects">U2DPN</a>, live on the iOS App Store',
      tags: ['Rust', 'Swift', 'Kafka', 'iOS'],
    },
  ],

  /* ---------- Leadership & teaching ---------- */
  leadership: [
    {
      title: 'Tech Lead · COMPSCI 198: BearCharts',
      org: 'UC Berkeley', date: 'Ongoing',
      text: 'Leading engineering for BearCharts, a student-built project in Berkeley\'s COMPSCI 198 course.',
    },
    {
      title: 'Teaching Assistant · Mathematics',
      org: 'Tutoring', date: '450+ sessions',
      text: 'Tutored 450+ sessions across Calculus I–III, Discrete Mathematics, Probability, Statistics, Differential Equations and Linear Algebra.',
    },
  ],

  /* ---------- Projects ---------- */
  projects: {
    u2dpn: {
      path: '~/products/u2dpn', title: 'U2DPN', featured: true,
      badge: 'Live on the App Store',
      sub: 'U2U Network · iOS app · Rust backend',
      desc: 'U2U Network\'s private network app for iOS. I worked on the Rust backend services behind it, built for deterministic, low-latency transaction processing with cryptographic validation, and on the Swift client and Kafka streams that connect them.',
      metric: 'Production launch on the iOS App Store',
      tags: ['Rust', 'Swift', 'iOS', 'Kafka', 'Cryptography'],
      link: ['View on App Store', 'https://apps.apple.com/vn/app/u2dpn/id6478145991'],
    },
    tradinglab: {
      path: '~/projects/trading-lab', title: 'TradingLab',
      sub: 'Full-stack · Jan 2026 – Present',
      desc: 'A DCA backtesting platform for multi-asset portfolio simulations with trade execution logic, take-profit / stop-loss triggers and historical analytics. Includes an LLM-powered AI advisor using OpenAI, MCP and SSE streaming with real-time market data and structured risk analysis.',
      metric: 'JWT + Google OAuth · Redis rate limiting · BigNumber.js precision',
      tags: ['NestJS', 'React', 'TypeScript', 'MongoDB', 'Redis', 'OpenAI', 'Docker'],
      link: ['View on GitHub', 'https://github.com/luongthehoang200'],
    },
    bearcharts: {
      path: '~/berkeley/bearcharts', title: 'BearCharts',
      badge: 'Ongoing', badgeTone: 'blue',
      sub: 'Tech Lead · COMPSCI 198 · UC Berkeley',
      desc: 'A student-built project in Berkeley\'s COMPSCI 198 course. As tech lead I own the architecture, review code and coordinate the team\'s engineering work.',
      metric: 'In progress',
      tags: ['TechLead', 'Leadership', 'UCBerkeley'],
    },
  },
};
