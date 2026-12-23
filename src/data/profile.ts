export const person = {
  name: "Amanjeet Sahu",
  role: "CTO at SmartTerra",
  summary:
    "Engineering leader with 6+ years building software and AI for water utilities. I built SmartTerra’s platform **from 0 to 1** and now lead a team of up to 10 engineers, while still coding and reviewing every week.",
  email: "amanjitsahu@gmail.com",
  linkedin: "https://www.linkedin.com/in/amanjeetsahu",
  cv: "Amanjeet_Sahu_Resume.pdf",
  photo: "amanjeet.jpg",
  location: "Bengaluru, India",
  languages: "English, Hindi and Odia",
};

// The career line, oldest first. Each entry is a station.
export const stations = [
  { year: "2019", label: "Data Scientist intern" },
  { year: "2020", label: "ML Engineer" },
  { year: "2021", label: "Senior Software Engineer" },
  { year: "2024", label: "CTO" },
];

export const about = [
  "Water utilities lose a big share of treated water before it reaches a tap. My job at SmartTerra is to help them find out where it goes.",
  "I'm the CTO. I run an **engineering team of up to 10** and own how our software is designed and built: backend, data, ML, web and mobile. I joined in 2020 as an ML engineer, spent three years as a senior engineer leading full-stack work on the core platform, and became **CTO in November 2024**.",
  "Utilities and their field crews run on our web platform and mobile apps across **12+ cities** in India and Southeast Asia. In January 2024 we won the **WEF UpLink Zero Water Waste Challenge**.",
  "I'm also our Information Security Officer. I took SmartTerra through **ISO 27001 certification** and now own the programme that keeps us certified.",
  "We're a small team, so I'm still hands-on: I **write code alongside the team every week**, using AI coding tools like Claude Code and Cursor, and review most of what we ship.",
];

// Product lines: each layer of the product is its own coloured line.
export const lines = [
  {
    id: "web",
    name: "Web platform",
    colour: "var(--line-web)",
    lead: "A multi-tenant web platform utilities use to run and analyse their networks.",
    detail:
      "Built **from 0 to 1**: React front end, Flask, Node.js and Frappe services, REST APIs, and Mapbox geospatial dashboards that turn sensor data into alerts.",
  },
  {
    id: "mobile",
    name: "Mobile apps",
    colour: "var(--line-mobile)",
    lead: "Apps for field crews and for consumers.",
    detail:
      "React Native apps that put **alerts and work orders** in field teams' hands, so a detected leak becomes a job someone goes out and fixes.",
  },
  {
    id: "data",
    name: "Data pipelines",
    colour: "var(--line-data)",
    lead: "Batch and streaming pipelines for smart-meter data.",
    detail:
      "Mostly batch, with streaming where it counts: Airflow, Dagster, Airbyte and Debezium CDC into PostgreSQL HA and MongoDB, with Superset for BI. **Leak and pipe-risk analytics** create field tasks on their own.",
  },
  {
    id: "ml",
    name: "ML and AquaBot",
    colour: "var(--line-ml)",
    lead: "Models in production, and an agentic assistant on top.",
    detail:
      "A DeepAR demand-forecasting model that **cut forecasting time by 70–80%**, anomaly detection and leak analytics, served with KServe and Kubeflow. **AquaBot** is a multi-agent assistant that answers operators' questions from live network data and documents with RAG, isolated per client, built with LangChain, LangGraph, Azure AI Foundry, pgvector, n8n (self-hosted) and Langfuse (LLM-as-a-judge evals), with guardrails in Azure AI Foundry and in code, now in production with utilities.",
  },
  {
    id: "infra",
    name: "Cloud, on-prem and security",
    colour: "var(--line-infra)",
    lead: "One deployment that runs on our Azure cloud, a client's cloud or on-prem servers.",
    detail:
      "Self-hosted platforms on Azure Kubernetes (AKS) with Helm; infrastructure as code with Terraform, shipped through GitOps CI/CD (GitLab Pipelines, Argo CD); Grafana, Prometheus and Mimir for observability; cluster autoscaling and cost alerts that **cut cloud spend by about 25–30%**. Secured to **ISO 27001**.",
  },
];

export const experience = [
  {
    years: "Nov 2024 – now",
    title: "Chief Technology Officer",
    org: "SmartTerra, Bengaluru",
    current: true,
    para: "Own technology end to end: architecture, delivery, security and the product roadmap, planned with utility managers and operators. Lead **up to 10 engineers** and promoted two to senior and lead roles; run growth conversations and salary reviews and manage external contractors. Set up **Scrum, code review, on-call and a career ladder**. Win clients with our CEO through technical proposals, and decide what we build and what we buy.",
    points: [
      "Built **AquaBot**, a multi-agent RAG assistant in production with utilities; cut p50 latency by more than 50%.",
      "Cut flaky agent behaviour by about half by **narrowing tool schemas** and returning plain errors.",
      "Built an **MCP layer** with FastMCP that exposes our backend APIs as tools for the agents.",
      "Releases pass **LLM-as-a-judge evals** on a golden set in CI; PII filters and a quarantined agent guard against prompt injection.",
      "Led **ISO 27001 certification** as Information Security Officer: compliant in 3 months, including a pentest.",
      "**Cut cloud spend by about 25–30%** with cluster autoscaling and cost alerts.",
      "Run the **data platform**: batch and streaming pipelines into PostgreSQL HA and MongoDB.",
      "Run the multi-tenant SaaS as **microservices on AKS**, with Terraform and GitOps (GitLab CI, Argo CD).",
    ],
  },
  {
    years: "Oct 2021 – Oct 2024",
    title: "Senior Software Engineer, AI/ML",
    org: "SmartTerra",
    para: "Built the product **from 0 to 1**, infrastructure included, and designed it **multi-tenant** so one codebase deploys on our cloud, client clouds or on-prem. Wrote the React and React Native apps and backend REST APIs, took ML models to production, and onboarded utilities across **5 Indian states** while managing and mentoring a small team.",
    points: [
      "The platform helped L&T deliver **10.8 million litres a day of verified savings** across 150 km of network in 9 months.",
      "The platform flagged leaks with **up to 75% accuracy** and faulty meters with 80% for operations teams to fix.",
      "Turned sensor data into **alerts and work orders** for field teams, with Mapbox dashboards.",
      "Built a **self-serve ML platform** on AKS: teams train (Kubeflow) and serve models (KServe) on their own.",
    ],
  },
  {
    years: "Oct 2020 – Sep 2021",
    title: "Machine Learning Engineer",
    org: "SmartTerra",
    para: "Joined as a **founding engineer** to find water loss in utility networks: built the first forecasting, classification and human-in-the-loop anomaly-detection models, and defined the **non-revenue water KPIs** still in use.",
    points: [
      "Built a **DeepAR forecasting model** (seq2seq RNN, PyTorch) that cut forecasting time by 70–80%.",
      "Classified unbilled and illegal connections at **75% recall** (XGBoost) to recover lost revenue.",
      "First utility pilot (2020): **80% of predictions confirmed** on the ground; a 3.2% potential monthly revenue gain.",
    ],
  },
  {
    years: "Jul 2019 – May 2020",
    title: "Data Scientist (intern)",
    org: "SupervisedLearning.com, Hyderabad",
    para: "Analytics and NLP for food-industry clients; designed the **NLP 100 Hours course** and ran Tableau and NLP training.",
    points: [
      "Built a **LinkedIn scraper** (Scrapy, respecting robots.txt) to analyse influencer engagement.",
    ],
  },
];

// Education and certifications (degree from the resume; certifications as listed on LinkedIn, via the Notion master resume).
export const education = {
  degree: { years: "2015 – 2019", title: "B.Tech, Electronics and Communication Engineering", org: "Lovely Professional University" },
  certifications: [
    { name: "Deep Learning, NLP and TensorFlow Specializations", org: "Coursera" },
    { name: "Computer Vision Nanodegree", org: "Udacity" },
    { name: "Data Science Masters", org: "Simplilearn" },
  ],
};

// Skills grouped by the product line they belong to.
export const skills = [
  { line: "lead", name: "Leading the team", items: ["Hiring and onboarding", "Mentoring and coaching", "Technical roadmap", "Architecture reviews", "Stakeholder management", "Technical pre-sales", "Agile / Scrum", "Sprint and release management", "AI coding tools (Claude Code, Cursor)"] },
  { line: "web", name: "Web and mobile", items: ["System design", "Microservices", "Multi-tenant SaaS", "REST APIs", "TypeScript", "Go", "React", "React Native", "Node.js", "Flask", "Frappe", "Mapbox"] },
  { line: "data", name: "Data", items: ["Python", "SQL", "Bash", "Airflow", "Dagster", "Airbyte", "Debezium CDC", "PostgreSQL", "MongoDB", "Superset"] },
  { line: "ml", name: "ML and agents", items: ["LLMs and multi-agent systems", "LangChain", "LangGraph", "n8n (self-hosted)", "Azure AI Foundry", "RAG", "Prompt engineering", "pgvector", "LLM evals and guardrails (Langfuse)", "MCP", "PyTorch", "scikit-learn", "XGBoost", "Forecasting (DeepAR, Prophet)", "Kubeflow", "KServe"] },
  { line: "infra", name: "Cloud and security", items: ["Azure", "Kubernetes (AKS)", "Linux", "Docker", "Helm", "Istio", "Argo CD", "Terraform", "GitLab CI", "Prometheus", "Grafana", "Mimir", "SSO / OAuth", "ISO 27001", "Pen testing"] },
];
