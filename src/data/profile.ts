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
      "Built **from 0 to 1** as lead full-stack engineer: React front end, Flask, Node.js and Frappe services, REST APIs, and Mapbox geospatial dashboards that turn sensor data into alerts.",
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
      "A DeepAR demand-forecasting model that **cut forecasting time by 70–80%**, anomaly detection and leak analytics, served with KServe and Kubeflow. **AquaBot** is a multi-agent assistant that answers operators' questions from live network data and documents with RAG, isolated per client, built with LangChain, LangGraph, Azure AI Foundry, pgvector, n8n (self-hosted) and Langfuse (LLM-as-a-judge evals), with guardrails in Azure AI Foundry and in code, now piloting with utilities.",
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
    points: [
      "Lead a **team of up to 10 engineers** across ML, data, platform, web and mobile; **promoted two engineers** to senior and lead roles; own the technical roadmap.",
      "Introduced **Agile / Scrum, code review, on-call, 1:1s and a career ladder**; the team **ships weekly** to staging and monthly to production.",
      "Work with our CEO and sales team to **win new utility clients**: I write the technical side of proposals and answer their engineers' questions in pre-sales. Inside the team, I review every major design before we build it and decide what we build ourselves and what we buy.",
      "Run our multi-tenant SaaS on a **microservices architecture**, with the whole stack deployed on AKS.",
      "Built **AquaBot**, a multi-agent AI assistant that answers operators' questions from live network data and documents with RAG; tools: LangChain, LangGraph, Azure AI Foundry, pgvector, n8n (self-hosted) and Langfuse (LLM-as-a-judge evals), with guardrails in Azure AI Foundry and in code; now piloting with utilities.",
      "Built, deployed and run **self-hosted internal platforms on AKS** for development and ML research teams: ML experimentation and serving, BI and SSO.",
      "Run the **data platform**: batch and streaming pipelines with Airflow, Dagster, Airbyte and Debezium CDC into PostgreSQL HA and MongoDB, with Superset for BI.",
      "**Cut cloud spend by about 25–30%** with cluster autoscaling and cost alerts; set up observability with Grafana, Prometheus and Mimir.",
      "Manage **infrastructure as code** with Terraform and ship through **GitOps CI/CD** (GitLab Pipelines, Argo CD).",
      "Led **ISO 27001 certification** as **Information Security Officer**: wrote the policies and risk framework and ran the audits; now oversee application and infrastructure security.",
    ],

  },
  {
    years: "Oct 2021 – Oct 2024",
    title: "Senior Software Engineer, AI/ML",
    org: "SmartTerra",
    points: [
      "Built the **platform from 0 to 1**, including its infrastructure, that operations teams use to find leaks and faulty meters.",
      "Designed the **multi-tenant architecture** so one product deploys on our cloud, client clouds or on-prem.",
      "As **lead full-stack engineer**, shipped the web and mobile apps (React, React Native), backend services and REST APIs (Flask, Node.js, Frappe).",
      "Turned **sensor data into alerts and work orders** for field teams, with geospatial dashboards in Mapbox.",
      "Took **ML models to production** as batch jobs and live APIs; onboarded utilities across **5 Indian states**; managed and mentored a small team.",
    ],
  },
  {
    years: "Oct 2020 – Sep 2021",
    title: "Machine Learning Engineer",
    org: "SmartTerra",
    points: [
      "Built a **DeepAR demand-forecasting model** (seq2seq RNN, PyTorch) that **cut forecasting time by 70–80%**.",
      "Classified unbilled and illegal connections at **75% recall** (scikit-learn, XGBoost), helping utilities recover lost revenue.",
      "Developed human-in-the-loop anomaly detection and defined the **non-revenue water KPIs** still in use.",
      "First utility pilot (2020): **80% of predictions confirmed** by an on-ground survey.",
    ],
  },
  {
    years: "Jul 2019 – May 2020",
    title: "Data Scientist (intern)",
    org: "SupervisedLearning.com, Hyderabad",
    points: [
      "Produced data insights and visualisations for food-industry clients.",
      "Designed the content of the **NLP 100 Hours course**; ran Tableau and NLP training for staff.",
      "Built a **LinkedIn scraper** (Scrapy, respecting robots.txt) to analyse engagement on influencer profiles.",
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
