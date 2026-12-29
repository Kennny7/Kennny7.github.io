// Social & Contact Links
export const CONTACT = {
  email: 'khushalpareta9@gmail.com',
  phone: '+91 96604 64021',
  location: 'Navi Mumbai, India',
  linkedin: 'https://linkedin.com/in/khushalpareta',
  github: 'https://github.com/Kennny7',
  portfolio: 'https://kennny7.github.io',
};

// Navigation Items
export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

// Professional Profile Summary
export const PROFILE = {
  name: 'Khushal Pareta',
  role: 'AI / ML Engineer',
  headline: 'AI / ML Engineer | Generative AI, Agentic Systems, RAG & Data Pipelines',
  summary:
    'AI/ML Engineer with 3+ years of experience designing, building, and deploying Generative AI applications, agentic systems, RAG pipelines, classical ML models, and production data pipelines. Hands-on across the full lifecycle — from data ingestion and ETL to model evaluation, LLM orchestration, FastAPI/Docker microservices, and post-deployment monitoring across AWS, Azure, and GCP.',
};

// Skills organized by domain (aligned with latest resume)
export const SKILLS = [
  {
    domain: 'Generative AI & LLMs',
    skills: [
      'OpenAI',
      'Azure OpenAI',
      'Gemini',
      'Claude',
      'Llama',
      'Hugging Face Transformers',
      'LLM APIs',
      'Fine-tuning (LoRA/QLoRA)',
      'Prompt Engineering',
      'Model Evaluation',
      'Guardrails',
      'Hallucination Mitigation',
      'Structured Output & Function Calling',
    ],
  },
  {
    domain: 'Agentic AI & Multi-Agent Systems',
    skills: [
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'Google ADK',
      'CrewAI',
      'AutoGen',
      'Multi-Agent Architectures',
      'AI Assistants & Copilots',
      'Tool Calling',
      'Agent Orchestration',
      'Human-in-the-Loop',
      'Memory & Persona Isolation',
    ],
  },
  {
    domain: 'RAG, Embeddings & Vector Databases',
    skills: [
      'RAG Pipelines',
      'GraphRAG',
      'Embeddings',
      'Milvus',
      'Chroma',
      'FAISS',
      'Pinecone',
      'pgvector',
      'GPU Vector Search (GPU_CAGRA, GPU_IVF_FLAT, GPU_IVF_PQ)',
      'Semantic & Hybrid Search',
      'Reranking',
      'Chunking Strategies',
      'Retrieval Evaluation',
      'Index Tuning',
    ],
  },
  {
    domain: 'Machine Learning & Deep Learning',
    skills: [
      'Supervised & Unsupervised Learning',
      'Regression & Classification',
      'Clustering (K-Means, Hierarchical, DBSCAN)',
      'PCA',
      'Anomaly Detection',
      'Random Forest',
      'XGBoost',
      'LightGBM',
      'Time-Series Forecasting (ARIMA, SARIMA, Prophet)',
      'Cross-Validation & Hyperparameter Tuning',
      'Feature Engineering',
      'Transfer Learning',
      'SHAP Explainability',
    ],
  },
  {
    domain: 'Deep Learning Frameworks & NLP',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Hugging Face',
      'BERT & Sentence Transformers',
      'LSTM / GRU',
      'CNNs',
      'Named Entity Recognition',
      'Text Classification',
      'Sentiment Analysis',
      'Topic Modeling (LDA)',
      'spaCy',
      'NLTK',
      'OCR (Tesseract, EasyOCR)',
      'OpenCV',
    ],
  },
  {
    domain: 'Python, APIs & Software Engineering',
    skills: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'SciPy',
      'Statsmodels',
      'FastAPI',
      'REST APIs',
      'Microservices',
      'OOP & DSA',
      'Git',
      'GitHub Actions',
      'Jenkins',
      'Azure DevOps',
      'Docker & Docker Compose',
      'Kubernetes (basics)',
      'Helm (basics)',
      'Linux',
    ],
  },
  {
    domain: 'Cloud, MLOps & Monitoring',
    skills: [
      'AWS (Bedrock, Lambda, S3, Glue, Athena, SNS, Rekognition, CloudWatch)',
      'Azure (Azure OpenAI, AI Foundry, ML Studio, Blob, Event Hubs, Azure SQL)',
      'GCP (Vertex AI, BigQuery basics)',
      'MLflow (Tracking & Registry)',
      'Model Monitoring & Drift Detection',
      'Prometheus',
      'Grafana',
      'ELK Stack (Elasticsearch, Logstash, Kibana)',
      'Datadog (familiarity)',
      'Audit Logging & RBAC',
      'Encryption at Rest & in Transit',
    ],
  },
  {
    domain: 'Data Engineering & Databases',
    skills: [
      'SQL (Joins, CTEs, Window Functions, Query Optimization)',
      'PostgreSQL (pgBouncer)',
      'MySQL',
      'MongoDB',
      'Neo4j (Ontology, Cypher, Graph Traversal)',
      'PySpark',
      'Hadoop & Hive',
      'Kafka',
      'Apache Airflow',
      'dbt (Models, Macros, Incremental)',
      'ETL / ELT',
      'Great Expectations',
      'Data Lake / Lakehouse',
      'Medallion Architecture',
    ],
  },
  {
    domain: 'Statistics & Analytics',
    skills: [
      'Probability & Distributions',
      'Hypothesis Testing (t-test, ANOVA, Chi-Square)',
      'A/B Testing',
      'Confidence Intervals',
      'Correlation & Covariance',
      'Regression Diagnostics',
      'Sampling Methods',
    ],
  },
  {
    domain: 'Visualization & Professional Skills',
    skills: [
      'Streamlit',
      'Tableau',
      'Power BI',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'Kibana',
      'End-to-End Ownership',
      'Stakeholder Communication',
      'Cross-Functional Collaboration',
    ],
  },
];

// Professional Impact Highlights (from latest resume)
export const IMPACT_STATS = [
  { value: '3+ yrs', label: 'AI/ML & Data Engineering' },
  { value: '40%', label: 'Faster NFHS Data Processing' },
  { value: '25%', label: 'Higher RAG Answer Accuracy' },
  { value: '60%', label: 'Lower Cross-Warehouse Latency' },
];

// Key Enterprise & Industry Projects (non-public work from resume)
export interface EnterpriseProject {
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const ENTERPRISE_PROJECTS: EnterpriseProject[] = [
  {
    title: 'Maritime Knowledge Cluster (MKC)',
    subtitle: 'AI Assistant & Agentic Copilot • C-DAC',
    summary:
      'Hybrid GraphRAG pipeline combining GPU-accelerated Milvus vector search with Neo4j maritime ontology traversal to ground LLM answers in official regulations and circulars.',
    highlights: [
      'Evaluated GPU_CAGRA, GPU_IVF_FLAT, and GPU_IVF_PQ in Milvus against CPU HNSW/IVF baselines, cutting retrieval latency while preserving recall.',
      'Modelled maritime entities (vessels, ports, authorities, regulations, circulars, incidents) and amendment chains in Neo4j with k-hop hybrid retrieval.',
      'Orchestrated multi-agent research, compliance Q&A, and automation workflows with LangGraph, CrewAI, AutoGen, and Google ADK.',
      'Added guardrails, citation requirements, and retrieval evaluation (recall@k, context precision, groundedness) to reduce hallucinations.',
    ],
    tags: ['GraphRAG', 'Milvus', 'Neo4j', 'LangGraph', 'LlamaIndex', 'CrewAI', 'Docker'],
  },
  {
    title: 'LRIT – Long Range Identification & Tracking',
    subtitle: 'Real-Time Vessel Telemetry & Trajectory ML • C-DAC',
    summary:
      'Real-time AIS vessel tracking pipelines with anomaly/error classification and PyTorch GRU/LSTM route prediction served as FastAPI microservices.',
    highlights: [
      'Engineered AIS-derived features (SOG, COG, heading deviation, haversine distance/bearing, turn rate, ping-gap anomalies) for Random Forest / XGBoost error classification, cutting false-positive alerts by 25%.',
      'Built PyTorch GRU/LSTM sequence models to forecast next-k waypoints and ETA, evaluated via ADE/FDE against a constant-velocity baseline.',
      'Tracked models in MLflow, scheduled retraining with Apache Airflow, and monitored drift/latency on ELK Stack & Kibana dashboards.',
    ],
    tags: ['PyTorch', 'XGBoost', 'FastAPI', 'MLflow', 'Airflow', 'ELK Stack'],
  },
  {
    title: 'NFHS – National Family Health Survey',
    subtitle: 'PySpark ETL & Policy Dashboards • C-DAC',
    summary:
      'Nationwide structured and unstructured health survey ETL pipelines and interactive policy dashboards for the Ministry of Health.',
    highlights: [
      'Built PySpark ETL and validation workflows reducing processing latency by 40%.',
      'Tuned PostgreSQL indexing and query performance to accelerate analytical queries by over 35%.',
      'Delivered interactive Streamlit and Power BI dashboards for policy decision makers.',
    ],
    tags: ['PySpark', 'PostgreSQL', 'pgBouncer', 'Streamlit', 'Power BI'],
  },
  {
    title: 'Bharat Trace & CotBiz',
    subtitle: 'Supply Chain Traceability & Procurement Platforms • C-DAC',
    summary:
      'End-to-end PostgreSQL backend administration, automated ETL, reconciliation, and ELK observability across supply chain and cotton procurement platforms.',
    highlights: [
      'Administered PostgreSQL with pgBouncer connection pooling, query tuning, and Docker Compose Linux deployments.',
      'Configured ELK Stack for ingestion and log monitoring, lowering mean-time-to-detect issues.',
      'Automated procurement validation, report generation, exception logging, and notifications to improve audit readiness.',
    ],
    tags: ['Python', 'PostgreSQL', 'pgBouncer', 'ELK Stack', 'Docker Compose'],
  },
  {
    title: 'Centralized Resource Board',
    subtitle: 'Real-Time Data Synchronization • Laxmi Traders',
    summary:
      'Centralized Python and PostgreSQL sync layer unifying procurement, inventory, and sales across grain commodity hubs with a live Streamlit portal.',
    highlights: [
      'Implemented change detection, incremental refresh, and alerting for ingestion failures and reconciliation mismatches.',
      'Cut cross-warehouse data latency by 60% and improved reporting accuracy by 25%.',
    ],
    tags: ['Python', 'PostgreSQL', 'Streamlit', 'ETL', 'Alerting'],
  },
  {
    title: 'Inventory Requirements Prediction',
    subtitle: 'Forecasting & Regression Microservice • Laxmi Traders',
    summary:
      'Demand forecasting service comparing ARIMA/SARIMA, Prophet, and gradient-boosted regression challengers via rolling-origin cross-validation.',
    highlights: [
      'Validated models with residual, stationarity (ADF), and autocorrelation (ACF/PACF) diagnostics and MAPE benchmarking.',
      'Served predictions via FastAPI with automated weekly retraining and scoring orchestrated in Apache Airflow.',
    ],
    tags: ['ARIMA', 'Prophet', 'XGBoost', 'FastAPI', 'Airflow'],
  },
];

// Achievements (from latest resume)
export const ACHIEVEMENTS = [
  'Awarded 1st Rank for Academic Excellence in CDAC PG-DBDA (September 2024).',
  'Reduced false-positive ingestion alerts by 25% and NFHS processing latency by 40% through model and pipeline optimisation.',
  'Built and open-sourced Thanatos, a full-stack multi-agent AI engine spanning distributed mesh networking, four database engines, RAG memory, and voice biometrics.',
];

// Education
export const EDUCATION = [
  {
    degree: 'Post Graduate Diploma in Big Data Analytics',
    institution: 'Centre for Development of Advanced Computing (CDAC), Mumbai',
    year: '2024–2025',
    score: null,
    highlight: 'Awarded 1st Rank for Academic Excellence (September 2024)',
  },
  {
    degree: 'Bachelor of Technology in Computer Science',
    institution: 'Poornima College of Engineering, Jaipur',
    year: '2018–2022',
    score: null,
    highlight: null,
  },
];

// Path to downloadable resume file inside /public
export const RESUME_URL = '/data/resume.pdf';
