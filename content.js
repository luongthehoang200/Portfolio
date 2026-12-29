/*
 * All portfolio copy lives here. Edit this file to update the site.
 * Strings are inserted as HTML, so use &amp; for "&" and &lt; for "<".
 */
window.PORTFOLIO = {
  /* ---------- Tracks (the "choose a track" cards + header toggle) ---------- */
  tracks: {
    swe: {
      short: 'SWE',
      color: '#34d399',
      label: 'Software Engineering',
      text: 'Backend and high-performance systems tuned for low latency, the web apps on top of them, and iOS in Swift, with the CI/CD, testing and observability that let teams ship with confidence.',
      points: ['Backend · low latency · p95 tuning', 'Web · React · TypeScript', 'iOS · Swift · Rust core'],
      icon: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
      hero: {
        eyebrow: 'BACKEND · HIGH-PERFORMANCE · WEB · iOS',
        role: 'Software Engineer',
        intro: 'CS &amp; Applied Math at UC Berkeley. I focus on backend and high-performance systems: low-latency APIs, caching and streaming tuned for tail latency, then the React web apps and Swift iOS client built on top of them.',
        stats: [
          ['300K+', 'users on EY\'s GenAI platform I built services for'],
          ['1.2K+', 'concurrent users at p95 under 300ms'],
          ['50%', 'less deploy rollback risk from CI/CD I built'],
        ],
      },
      about: {
        title: 'I build fast backends that hold up in production.',
        body: [
          'At EY I built backend services for EYQ, the firm\'s enterprise GenAI platform: token metering and file-quota services for 300K+ users and 1M+ monthly AI requests, plus the pipelines that keep its knowledge base current. At Finbud AI I scaled a FastAPI + Redis backend to 1,200+ concurrent users at p95 under 300ms.',
          'I care about performance end to end: profiling hot paths, caching, async I/O and keeping p95 low under load. On the web I build React and TypeScript front ends for those services, and on mobile I worked on U2U Network\'s U2DPN iOS app in Swift, built on a shared Rust core. At a commercial bank I built the platform side: CI/CD with security scans, monitoring and safer releases. I use AI tools as real collaborators, and I build them too, like the Slack AI assistant I made with U2U\'s SEO team.',
        ],
        file: 'Hoang.swift',
        code: 'swift',
      },
      skills: ['backend', 'web', 'ios', 'cloud', 'security', 'lang'],
      projects: ['u2dpn', 'ledgerline', 'gatekeeper', 'aegisid', 'bearcharts', 'fhub', 'llmprobe'],
    },

    ai: {
      short: 'AI/Data',
      color: '#f472b6',
      label: 'AI &amp; Data',
      text: 'Agentic RAG and multi-agent systems with LangGraph, LLM evaluation and ML models, and the data pipelines and low-latency backends that feed and serve them.',
      points: ['LangGraph · Agentic RAG', 'Multi agent systems · MCP', 'Harness engineering · Evals', 'Airflow · Kafka · PyTorch'],
      icon: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/>',
      hero: {
        eyebrow: 'AI ENGINEER · ML · DATA PIPELINES',
        role: 'AI × Data Engineer',
        intro: 'CS &amp; Applied Math at UC Berkeley. I build the systems behind AI products: data pipelines, RAG and embedding workflows, LLM evaluation, and the low-latency services that serve them.',
        stats: [
          ['1M+', 'monthly AI requests metered at EY'],
          ['10K+', 'documents ingested and indexed for RAG'],
          ['35%', 'lower RAG p95 latency across 50K+ daily requests'],
        ],
      },
      about: {
        title: 'From raw documents to grounded answers.',
        body: [
          'At EY I built Python and Airflow pipelines that ingest, validate and index 10K+ internal documents into EYQ\'s retrieval workflows, organized the firm\'s internal resources (workflow guides and compliance policies) so they could be searched, and cut RAG p95 latency by 35% across 50K+ daily requests.',
          'At Finbud AI I automated embedding refresh for 10K+ financial documents and evaluated LLM workflows across 500+ test prompts. At U2U Network I built a Slack AI chatbot with the SEO team, and at eSmart I tuned XGBoost and LightGBM models to triple scoring throughput. I write Python first and reach for Rust on hot data paths. Hugging Face tokenizers and Polars are written in Rust for a reason.',
        ],
        file: 'hoang.py',
        code: 'python',
      },
      skills: ['ai', 'data', 'ml', 'backend', 'lang', 'cloud'],
      projects: ['llmprobe', 'gatekeeper', 'ledgerline', 'bearcharts', 'fhub', 'u2dpn', 'aegisid'],
    },

    quant: {
      short: 'Quant',
      color: '#a78bfa',
      label: 'Quant Finance',
      text: 'Applied math, probability and backtesting, plus EY Finance Learning in ratio, trend and common-size analysis and market valuations. Production work at a bank and a financial AI startup.',
      points: ['Probability · Statistics · Linear Algebra', 'Backtesting · Risk analysis', 'EY Finance Learning', 'Ratio · Trend · Common Size', 'Market Valuations', 'Python · C++ · Rust'],
      icon: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/>',
      hero: {
        eyebrow: 'QUANT · BACKTESTING · FINTECH',
        role: 'Quant × Developer',
        intro: 'Applied Math &amp; CS at UC Berkeley. I build trading and financial systems with careful math and fast code: a multi-asset backtester, a financial RAG assistant, and transaction monitoring at a bank.',
        stats: [
          ['450+', 'tutoring sessions in probability, stats &amp; linear algebra'],
          ['10K+', 'financial documents in a RAG pipeline'],
          ['2', 'fintech internships: a financial AI startup and a bank'],
        ],
      },
      about: {
        title: 'Math first, then make it fast.',
        body: [
          'I study Applied Mathematics alongside CS and have tutored 450+ sessions in calculus, probability, statistics, differential equations and linear algebra. I\'m tech lead of BearCharts, a quantitative finance project in Berkeley\'s COMPSCI 198: a DCA backtesting app that replays investment plans on real price history with take-profit and stop-loss rules, using exact decimal math so no rounding errors creep in.',
          'At Finbud AI I built the backend for a financial RAG assistant over 10K+ financial documents. At a commercial bank I monitored global transaction services with Prometheus, Grafana and CloudWatch. For latency-sensitive paths I reach for Rust or C++.',
        ],
        file: 'hoang.py',
        code: 'quant',
      },
      skills: ['quant', 'ml', 'data', 'lang', 'backend', 'ai'],
      projects: ['bearcharts', 'ledgerline', 'fhub', 'u2dpn'],
    },
  },

  /* ---------- Landing hero (before a track is chosen) ---------- */
  landing: {
    eyebrow: 'SWE · AI &amp; DATA · QUANT',
    role: 'Software Engineer Intern',
    intro: '<strong>BA in Applied Mathematics and Computer Science</strong><br>Undergraduate at UC Berkeley, College of Letters &amp; Science<br>Expected May 2028',
    stats: [
      ['5', 'software engineering internships, incl. EY'],
      ['1M+', 'monthly AI requests through systems I built'],
      ['450+', 'math tutoring sessions led'],
    ],
  },

  /* ---------- About code panels ---------- */
  code: {
    swift: `<span class="k">struct</span> <span class="t">Engineer</span> {
    <span class="k">let</span> <span class="f">role</span> = <span class="s">"SWE Intern · Summer 2027"</span>
    <span class="k">let</span> <span class="f">school</span> = <span class="s">"UC Berkeley · CS + Applied Math"</span>
    <span class="k">let</span> <span class="f">backend</span> = [<span class="s">"FastAPI"</span>, <span class="s">"Spring Boot"</span>, <span class="s">"NestJS"</span>]
    <span class="k">let</span> <span class="f">mobile</span> = [<span class="s">"Swift"</span>, <span class="s">"iOS"</span>, <span class="s">"shared Rust core"</span>]
    <span class="k">let</span> <span class="f">platform</span> = [<span class="s">"CI/CD"</span>, <span class="s">"testing"</span>, <span class="s">"observability"</span>]
    <span class="k">let</span> <span class="f">shipped</span> = <span class="s">"U2DPN on the App Store"</span>
}`,
    python: `<span class="v">hoang</span> = <span class="t">Engineer</span>(
    <span class="f">role</span>=<span class="s">"AI / Data Engineer Intern"</span>,
    <span class="f">school</span>=<span class="s">"UC Berkeley · CS + Applied Math"</span>,
    <span class="f">pipelines</span>=[<span class="s">"Airflow"</span>, <span class="s">"Kafka"</span>, <span class="s">"PostgreSQL"</span>],
    <span class="f">llm</span>=[<span class="s">"RAG"</span>, <span class="s">"embeddings"</span>, <span class="s">"MCP"</span>, <span class="s">"evals"</span>],
    <span class="f">ml</span>=[<span class="s">"PyTorch"</span>, <span class="s">"XGBoost"</span>, <span class="s">"LightGBM"</span>],
    <span class="f">scale</span>=<span class="s">"1M+ AI requests / month at EY"</span>,
)`,
    quant: `<span class="k">from</span> decimal <span class="k">import</span> Decimal

<span class="v">hoang</span> = <span class="t">Engineer</span>(
    <span class="f">role</span>=<span class="s">"Quant Developer Intern"</span>,
    <span class="f">math</span>=[<span class="s">"probability"</span>, <span class="s">"statistics"</span>, <span class="s">"linear algebra"</span>],
    <span class="f">leads</span>=<span class="s">"COMPSCI 198 quant project"</span>,
    <span class="f">built</span>=<span class="s">"BearCharts: DCA backtester (Tech Lead)"</span>,
    <span class="f">precision</span>=<span class="s">"arbitrary precision, no float drift"</span>,
    <span class="f">fast_paths</span>=[<span class="s">"Rust"</span>, <span class="s">"C++"</span>],
)`,
  },

  /* ---------- Skill cards (each track picks 6, in order) ---------- */
  skills: {
    backend: {
      big: 'p95 ↓', title: 'Backend &amp; High-Performance Systems',
      text: 'Low-latency services: profiling hot paths, caching, async I/O, queues and data stores tuned for throughput and tail latency.',
      chips: ['FastAPI', 'Spring Boot', 'NestJS', 'REST', 'PostgreSQL', 'MongoDB', 'Redis', 'Kafka'],
    },
    ios: {
      big: 'Swift', title: 'iOS &amp; Mobile',
      text: 'A Swift iOS client on a shared Rust core, shipped to the App Store, built with the CI/CD, testing and observability habits that keep releases safe.',
      chips: ['Swift', 'iOS', 'App Store release', 'Shared Rust core', 'CI/CD', 'Testing'],
    },
    web: {
      big: 'React', title: 'Web &amp; Frontend',
      text: 'React and Vue front ends with auth flows, real-time data and streaming AI responses, as in BearCharts and Fhub.',
      chips: ['React', 'Vue', 'TypeScript', 'Redux', 'Node.js', 'Socket.IO', 'SSE streaming', 'HTML/CSS'],
    },
    lang: {
      big: 'Py · TS · Rust', title: 'Languages',
      text: {
        swe: 'Python, Java and Go on the backend, TypeScript for the web, Swift for iOS, and Rust or C++ for latency-critical paths.',
        ai: 'Python for models and pipelines, and Rust for fast data paths like tokenizers and dataframes.',
        quant: 'Python for research, and Rust or C++ when execution speed and determinism matter.',
      },
      chips: ['Python', 'TypeScript', 'Swift', 'Java', 'Go', 'C++', 'Rust', 'SQL'],
    },
    cloud: {
      big: 'Ship it', title: 'CI/CD, Testing &amp; Observability',
      text: 'Pipelines, test suites and dashboards that catch regressions early and make deploys routine.',
      chips: ['GitHub Actions', 'Docker', 'AWS', 'Pytest', 'Selenium', 'Prometheus', 'Grafana', 'CloudWatch'],
    },
    data: {
      big: 'Stream', title: 'Data Pipelines &amp; Streaming',
      text: 'Ingest, validate, index and stream data reliably between services.',
      chips: ['Airflow', 'Kafka', 'PostgreSQL', 'Redis', 'MongoDB', 'ETL'],
    },
    security: {
      big: 'AuthN · Z', title: 'Security',
      text: 'Identity, access control and secure delivery for production APIs, plus security testing for LLM apps and AI agents (Gatekeeper, AegisID, llmprobe).',
      chips: ['IAM', 'Zero Trust', 'JWT', 'OAuth 2.0', 'MFA', 'Argon2id', 'Rate limiting', 'Semgrep', 'Trivy', 'OWASP LLM Top 10'],
    },
    ai: {
      big: 'RAG · LLM', title: 'AI &amp; LLMs',
      text: 'Retrieval pipelines, agentic RAG and multi-agent systems with LangGraph, plus the harness and evaluation around them for production AI.',
      chips: ['LLMs', 'RAG', 'Agentic RAG', 'LangGraph', 'Multi-agent systems', 'Harness engineering', 'Embeddings', 'MCP', 'LangChain', 'OpenAI API', 'Hugging Face', 'LLM security'],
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

  /* ---------- Experience (same for every track; EY first) ---------- */
  experience: [
    {
      company: 'Ernst &amp; Young (EY.ai)', role: 'Software Engineering Intern',
      date: 'May 2025 to Aug 2025', loc: 'Southeast Asia',
      featured: true,
      bullets: [
        'Engineered EYQ platform backend features with Python, FastAPI, PostgreSQL and Redis: token metering and file quota services tracking 300K+ users and 1M+ monthly AI requests for enterprise GenAI usage management.',
        'Optimized low latency LLM and RAG request pipelines with async Python, Redis caching and connection pooling, cutting p95 latency by 35% across 50K+ daily requests.',
        'Developed Python and Airflow pipelines to ingest, validate and index 10K+ internal documents and data sources into EYQ retrieval workflows, reducing stale or missing data by 40%.',
        'Organized internal engineering resources (workflow guides, process documentation and compliance policies) into a structured, searchable knowledge base indexed for EYQ retrieval, so teams could find the approved process in one place.',
      ],
      metric: '300K+ users · 1M+ AI requests/mo · 35% lower p95',
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Airflow', 'RAG'],
    },
    {
      company: 'Finbud AI', role: 'Software Engineering Intern',
      date: 'May 2026 to Aug 2026', loc: 'Chicago, IL',
      bullets: [
        'Built scalable, low latency backend services with FastAPI and Redis for a financial RAG assistant, supporting 1,200+ concurrent users at p95 latency under 300ms.',
        'Automated embedding generation and refresh workflows for 10K+ financial documents, improving retrieval consistency for multilingual financial queries.',
        'Evaluated HuggingFace based LLM and GenAI workflows across 500+ test prompts for reasoning quality, retrieval grounding and response consistency.',
      ],
      metric: '1,200+ concurrent users · p95 &lt; 300ms',
      tags: ['FastAPI', 'Redis', 'RAG', 'HuggingFace'],
    },
    {
      company: 'eSmart Solutions Agency', role: 'Software Engineering Intern',
      date: 'Sep 2025 to Dec 2025', loc: 'Saint Paul, MN',
      bullets: [
        'Implemented Prometheus/Grafana dashboards and structured logging to track pipeline health and failures, cutting debugging time by 40%.',
        'Optimized XGBoost and LightGBM models for ML driven content scoring, improving weekly content processing throughput by 3x.',
      ],
      metric: '3x throughput · 40% less debugging time',
      tags: ['Prometheus', 'Grafana', 'XGBoost', 'LightGBM'],
    },
    {
      company: 'Commercial Bank', role: 'Software Engineer Intern · Security Platform Team',
      date: 'Jan 2025 to May 2025', loc: 'Singapore',
      bullets: [
        'Built an automated CI/CD pipeline for the IAM Service with GitHub Actions and Docker Compose, reducing deploy rollback risk by 50% with integrated Semgrep security scans.',
        'Integrated Prometheus and Grafana with AWS CloudWatch to monitor global transaction service performance, cutting idle EC2 cost by $5,000/month.',
        'Implemented secure Java Spring Boot APIs with JWT authorization, input validation and rate limiting, reducing unauthorized request attempts by 45%.',
      ],
      metric: '50% less rollback risk · 45% fewer unauthorized requests',
      tags: ['Spring Boot', 'AWS', 'CI/CD', 'Security'],
    },
    {
      company: 'U2U Network', role: 'Software Engineer Intern · iOS &amp; Rust',
      date: 'May 2024 to Aug 2024', loc: 'Remote',
      bullets: [
        '<strong>iOS Platform:</strong> Built features for the U2DPN iOS app in Swift on top of a shared Rust layer, keeping core logic in Rust and the Swift layer thin, so the same logic could be tested once and reused across the app and backend.',
        '<strong>Release Quality:</strong> Helped take U2DPN from development to its App Store launch, working on the build, test and release steps that catch regressions before they reach users.',
        '<strong>Backend &amp; Streaming:</strong> Developed Rust services for transaction processing and Kafka event streams between the app and backend services, improving execution efficiency while keeping state deterministic and consistent.',
        '<strong>Performance &amp; Reliability:</strong> Architected secure validation pipelines using cryptographic primitives and optimized algorithms to support scalable, low latency throughput.',
        '<strong>AI Tooling:</strong> Partnered with the SEO team to build an internal Slack AI chatbot that answers questions from the team\'s own documents with RAG, turning a recurring manual request into a self serve tool.',
      ],
      metric: 'Shipped <a href="#projects">U2DPN</a> to the iOS App Store · Swift + shared Rust layer',
      tags: ['Swift', 'iOS', 'Rust', 'Kafka', 'CI/CD', 'Slack', 'RAG'],
    },
  ],

  /* ---------- Leadership & teaching ---------- */
  leadership: [
    {
      title: 'Tech Lead · COMPSCI 198',
      org: 'UC Berkeley', date: 'Ongoing',
      text: 'Leading a student team building <a href="#projects">BearCharts</a>, a Bitcoin backtesting web app: setting the architecture, splitting work into milestones and reviewing code.',
    },
    {
      title: 'Teaching Assistant · Mathematics',
      org: 'Tutoring', date: '450+ sessions',
      text: 'Tutored 450+ sessions across Calculus I to III, Discrete Mathematics, Probability, Statistics, Differential Equations and Linear Algebra.',
    },
  ],

  /* ---------- Projects ---------- */
  projects: {
    u2dpn: {
      path: '~/products/u2dpn', title: 'U2DPN', featured: true,
      badge: 'Live on the App Store',
      sub: 'U2U Network · iOS app · Swift + Rust',
      desc: 'U2U Network\'s private network app for iOS. I worked on the Swift client and the shared Rust core underneath it, plus the Rust backend services for deterministic, low-latency transaction processing and the Kafka streams that connect them.',
      metric: 'Production launch on the iOS App Store',
      tags: ['Swift', 'iOS', 'Rust', 'Kafka', 'Cryptography'],
      link: ['View on App Store', 'https://apps.apple.com/vn/app/u2dpn/id6478145991'],
    },
    ledgerline: {
      path: '~/projects/ledgerline', title: 'Ledgerline',
      sub: 'Payments · Backend · Java',
      desc: 'A payments engine inspired by Stripe, built to stay correct when things fail. Requests can be repeated safely, a lost bank reply is resolved instead of guessed, and every cent is recorded in a double entry ledger. Shops get signed webhooks with retries. AI agents can pay too, within a spending limit, a single shop and an end date that the engine enforces even if the agent is tricked. It uses a fake bank and test cards, so no real money moves.',
      metric: '3,195 payments with 3 forced crashes · 0 charged twice · 0 ledger differences from the bank',
      tags: ['Java', 'PostgreSQL', 'Idempotency', 'Webhooks', 'MCP', 'HTTP 402', 'Docker'],
      link: ['View on GitHub', 'https://github.com/luongthehoang200/ledgerline'],
    },
    bearcharts: {
      path: '~/projects/bearcharts', title: 'BearCharts',
      sub: 'Tech Lead · COMPSCI 198 · Full-stack · Quant',
      desc: 'A paper-trading and backtesting web app for Bitcoin and Ethereum. Users design a DCA plan with take-profit and stop-loss rules, replay it on real price history, and see ROI, max drawdown and every trade on TradingView-style charts. An AI advisor streams answers over SSE, grounded in a backtest the server re-runs so the model never sees made-up numbers. As tech lead I set the architecture and API contract, split the work into tasks and reviewed the team\'s code.',
      metric: 'BigNumber.js exact decimal math · dual-token JWT with HttpOnly refresh cookie · prices served from our own MongoDB · 30 tests',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'OpenAI', 'SSE', 'Tailwind'],
      link: ['View on GitHub', 'https://github.com/luongthehoang200/bearcharts'],
    },
    aegisid: {
      path: '~/projects/aegisid', title: 'AegisID',
      sub: 'Security · Backend · Python',
      desc: 'A hardened identity and access management API: RS256-only JWT auth with refresh-token rotation, Argon2id password hashing, object-level authorization, strict input validation and a Redis token-bucket rate limiter. It rebuilds from scratch the kind of IAM service I worked on at a bank, with no employer code.',
      metric: '30 tests covering IDOR, alg:none, key confusion, token replay and mass assignment',
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'JWT', 'Semgrep', 'Trivy', 'Prometheus'],
      link: ['View on GitHub', 'https://github.com/luongthehoang200/AegisID'],
    },
    gatekeeper: {
      path: '~/projects/gatekeeper', title: 'Gatekeeper',
      sub: 'Zero Trust IAM · AI agent security · Python',
      desc: 'A Zero Trust identity and access gateway. It scores the risk of every sign-in (impossible travel, new device, breached password, password spray), uses YAML policy-as-code to allow, require MFA or block, and enforces RBAC + ABAC down to the field level. AI agents acting for a user get a scoped, read-only token that expires in 2 minutes, so even a successful prompt injection can\'t delete data.',
      metric: '54 security tests · 12-scene attack/defense demo · STRIDE threat model · CI with SAST, CVE scan and ZAP DAST',
      tags: ['Python', 'FastAPI', 'ZeroTrust', 'JWT', 'MFA', 'Argon2id', 'RBAC', 'ABAC', 'ClaudeAPI', 'Docker'],
      link: ['View on GitHub', 'https://github.com/luongthehoang200/gatekeeper'],
    },
    llmprobe: {
      path: '~/projects/llmprobe', title: 'llmprobe',
      sub: 'AI security · DAST + SAST',
      desc: 'A security scanner for LLM-powered APIs and code. The dynamic scanner attacks a running API with prompt injection, system-prompt and secret extraction, PII leaks and tool-call RCE. The static analyzer uses AST taint tracking to find model output flowing into eval, SQL or shell calls. Findings map to the OWASP Top 10 for LLM Applications.',
      metric: '12 API probes · 21 tests · zero dependencies · SARIF output for CI',
      tags: ['Python', 'LLM security', 'OWASP', 'AST', 'SARIF'],
      link: ['View on GitHub', 'https://github.com/luongthehoang200/llmprobe'],
    },
    fhub: {
      path: '~/projects/fhub', title: 'Fhub',
      sub: 'Full-stack · Fintech · AI',
      desc: 'A financial intelligence platform: multi-provider AI chat and deep research, a market dashboard for stocks, crypto and Vietnamese market data, portfolio and goal tracking, paper-trading and quant simulators, and optional Plaid bank integration.',
      metric: 'Vue 3 + Express on Netlify Functions · Socket.IO real-time · scheduled market-data jobs',
      tags: ['Vue', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'LangChain', 'OpenAI', 'Plaid'],
      link: ['View on GitHub', 'https://github.com/luongthehoang200/Fhub'],
    },
  },
};
