import { Experience, Project, SkillGroup } from "./types";

export const profile = {
  name: "Pallavi Sharma",
  title: "ML Engineer",
  credential: "MS, Data Science, University of Wisconsin–Madison, 2026",
  email: "sharmapallavi6802@gmail.com",
  linkedin: "https://www.linkedin.com/in/pallavisharma6802/",
  github: "https://github.com/pallavisharma6802",
  location: "Dearborn, Michigan",
  photo: "/profile.jpeg",
};

export const bio = {
  greeting: "Hi, I'm Pallavi.",
  body:
    "I'm an ML engineer with 4+ years building AI products end to end: agents, LLM pipelines, full-stack apps, and ML systems across financial services, enterprise applications, and healthcare research. I build beyond the model: the data pipelines, APIs, and applications that make it useful. I thrive in cross-functional, collaborative teams, and I lean toward customer-facing roles where I can work directly with the people using what I build. I pick up a new domain fast, and I'm focused on ML and AI work broadly.",
};


export const experience: Experience[] = [
  {
    "role": "Data Scientist",
    "org": "Morgridge Institute for Research",
    "category": "Healthcare ML",
    "employmentType": "",
    "location": "Dearborn, Michigan",
    "workMode": "Remote",
    "dates": "Sep 2026 – Present",
    "duration": "",
    "summary": [
      "Collaborate with clinicians on early cancer biomarker research using 100K+ skin-tissue imaging samples.",
      "Redesigned image comparisons to separate biological patterns from imaging artifacts, improving research AUROC from 0.85 to 0.91.",
      "Build reproducible data-processing, training, and evaluation workflows, with attention to data quality and model reliability.",
      "Develop a patient-owned Health Avatar for organizing medical history, tracking changes, and selectively sharing records. No diagnoses or medical recommendations."
    ],
    "skills": [
      "PyTorch",
      "Model Evaluation",
      "Data Pipelines",
      "React Native",
      "SQLCipher"
    ],
    "affiliation": "UW–Madison School of Medicine and Public Health · Affiliated Research"
  },
  {
    "role": "AI/ML Engineer",
    "org": "Qualcomm",
    "category": "Agents & RAG",
    "employmentType": "",
    "location": "Madison, Wisconsin",
    "workMode": "Remote",
    "dates": "Jan 2026 – May 2026",
    "duration": "5 mos",
    "summary": [
      "Worked directly with engineers to build AI-assisted troubleshooting across 500K+ historical incidents.",
      "Connected retrieval, models, and analytical tools, improving incident classification accuracy from 68% to 84%.",
      "Integrated voice and text workflows and used engineer feedback to investigate failures and refine the application.",
      "Deployed and monitored backend services; benchmarked investigation time fell by 30%."
    ],
    "skills": [
      "LangGraph",
      "AWS",
      "OpenSearch",
      "FastAPI",
      "LLM Evaluation"
    ]
  },
  {
    "role": "Machine Learning Engineer",
    "org": "University of Wisconsin–Madison · School of Medicine and Public Health, IDiA Lab",
    "category": "Healthcare ML",
    "employmentType": "",
    "location": "Madison, Wisconsin",
    "workMode": "",
    "dates": "Oct 2024 – Oct 2025",
    "duration": "1 yr 1 mo",
    "summary": [
      "Integrated clinical and imaging data from six hospital systems into reproducible research datasets.",
      "Developed survival models that improved patient-risk ranking, increasing concordance index from 0.74 to 0.82.",
      "Worked with researchers to investigate cross-site differences, validate data, and interpret model results."
    ],
    "skills": [
      "Python",
      "ETL",
      "PyTorch",
      "Survival Analysis",
      "Data Validation"
    ]
  },
  {
    "role": "Data Scientist",
    "org": "Mastercard",
    "category": "Forecasting & MLOps",
    "employmentType": "",
    "location": "Bengaluru, Karnataka, India",
    "workMode": "",
    "dates": "Apr 2022 – Aug 2024",
    "duration": "2 yrs 5 mos",
    "summary": [
      "Partnered with risk and engineering teams on transaction data, fraud modeling, and analytical reporting.",
      "Built Databricks and Delta Lake pipelines and Snowflake reporting datasets, reducing processing time by 30%.",
      "Evaluated models and investigated errors across 2M+ transactions, improving precision from 81% to 88%.",
      "Used dashboards and stakeholder feedback to refine thresholds, supporting a 12% reduction in false positives."
    ],
    "skills": [
      "Databricks",
      "Delta Lake",
      "Snowflake",
      "XGBoost",
      "Power BI"
    ]
  }
];

export const currentFocus = [
  {
    "id": "health-avatar",
    "tag": "Personal Health Avatar · In development",
    "title": "Your health history should travel with you.",
    "paragraphs": [
      "A conversation with my professor sparked a simple idea: patients should own their health history. I’m building an app to organize scattered records on their phone, track changes over time, and share selected records by QR code or link, with PubMed-backed education and no diagnoses or medical recommendations."
    ],
    "link": "/experience#morgridge",
    "linkLabel": "More about the work"
  },
  {
    "id": "skin-cell-research",
    "tag": "Early cancer biomarkers · Research",
    "title": "Could skin cells offer an earlier clue?",
    "paragraphs": [
      "Could skin cells reveal early signals of cancer elsewhere in the body? I’m working with clinical researchers to investigate that question, training models to compare tissue images and checking that they learn biological differences rather than imaging artifacts. It’s an ongoing research question."
    ],
    "link": "/experience#morgridge",
    "linkLabel": "Inside the research"
  }
];

export const categories = ["All", "Agents & RAG", "LLM Evaluation", "Healthcare ML", "Forecasting & MLOps", "Inference & Infra"];

export const projects: Project[] = [
  {
    "slug": "clickonce",
    "title": "ClickOnce: Computer-Use Agent Evaluation",
    "category": "LLM Evaluation",
    "blurb": "A local browser environment for studying how agents act when an interface leaves the outcome uncertain, especially when clicking again could create a duplicate.",
    "description": [
      "Built browser tasks, screenshot observations, replay tooling, a Gymnasium adapter, and independent artifact graders that check saved outcomes rather than trusting UI success messages. The broader suite covers booking, arithmetic puzzles, hyperlink navigation, source-to-draft writing, and vendor comparison.",
      "The historical CPU experiments train small tabular Q-learning policies to study reward design and memory. A separate frozen Qwen screenshot agent chooses browser actions; the vision-language model’s weights are not trained.",
      "The suite contains 30 authored cases across five task families. The model-driven batch remains incomplete: one finished attempt failed and the next was interrupted under memory pressure. The project documents the evaluation audit, failures, and resource limits rather than substituting simulator scores for an uncompleted browser benchmark."
    ],
    "metrics": [
      "Five browser task families · 30 authored cases · Independent outcome grading"
    ],
    "stack": [
      "Python",
      "Gymnasium",
      "Q-Learning",
      "Browser Automation",
      "Qwen3-VL",
      "Ollama",
      "Evaluation Design"
    ],
    "repoUrl": "https://github.com/pallavisharma6802/ClickOnce"
  },
  {
    "slug": "virtual-cell",
    "title": "VirtualCell: Predicting Gene Perturbation Responses",
    "category": "Healthcare ML",
    "blurb": "Studies how gene representations and measured responses from other cell lines can predict changes in gene expression after CRISPRi perturbation.",
    "description": [
      "Uses approximately 10 GB of single-cell RNA-seq data, protein embeddings, co-expression features, and interaction-network representations. The evaluation holds out 309 target genes from K562 response training.",
      "The project separates two questions: predicting responses from gene features alone, and transferring responses when a target-specific RPE1 measurement is available. The harmonized follow-up reports mean test Pearson correlations of 0.3608 and 0.3832 respectively; those scores use different inputs and are not interchangeable.",
      "The experiment history includes leakage corrections, normalization fixes, validation-selected comparisons, and checkpoint verification. Historical reuse of the test partition limits the conclusions; the repository does not support a controlled percentage-improvement claim against the published GEARS result."
    ],
    "metrics": [
      "Gene-feature prediction: 0.3608 Pearson · RPE1-input transfer: 0.3832"
    ],
    "stack": [
      "Python",
      "PyTorch",
      "ESM2",
      "Gene2Vec",
      "GenePT",
      "STRING",
      "Single-Cell RNA-seq",
      "Bootstrap Evaluation"
    ],
    "repoUrl": "https://github.com/pallavisharma6802/Virtual-cell"
  },
  {
    "slug": "agent-minimization",
    "title": "Agent Right-Sizing: Which Agents Need to Exist?",
    "category": "Agents & RAG",
    "blurb": "A research prototype for identifying agents that can be simplified while respecting the boundaries that justify a multi-agent system.",
    "description": [
      "Represents an agent workflow as a graph with tool access, permissions, data scope, ownership, and parallel-execution metadata. Structural analysis distinguishes necessary boundaries from task decomposition that can be tested for redundancy.",
      "The prototype supports removal, identity substitution, heuristic replacement, model downgrade, and merge ablations, with guards against crossing declared structural boundaries. A Pareto scan considers quality and cost for eligible changes.",
      "The current demonstration is mock-backed. Extracting structural metadata from real frameworks and validating recommendations on real systems remains future work. Earlier accuracy-only collapse experiments are archived and are not treated as evidence of agent redundancy."
    ],
    "metrics": [
      "Structural boundary checks before cost–quality ablation"
    ],
    "stack": [
      "Python",
      "Multi-Agent Systems",
      "DAGs",
      "Ablation Studies",
      "Pareto Analysis",
      "Tracing",
      "Evaluation"
    ],
    "repoUrl": "https://github.com/pallavisharma6802/Agent-Minimization"
  },
  {
    "slug": "multi-cloud-agent",
    "title": "Agentic Multi-Cloud Ticket Resolution",
    "category": "Agents & RAG",
    "blurb": "Built and deployed an eight-agent AI troubleshooting platform with RAG, automated evaluations, and multi-cloud integrations.",
    "description": [
      "What started as a simple ticket classification and retrieval system grew into a full-stack application with a Next.js frontend, FastAPI backend, and an eight-agent LangGraph workflow.",
      "The agents handle incident classification, document retrieval, relevance grading, response generation, verification, and escalation. Pinecone provides hybrid search over a real VS Code documentation knowledge base, while Amazon Bedrock Nova Lite powers the LLM workflows. CRAG and Self-RAG help assess whether retrieved documents and generated answers are trustworthy before a ticket is resolved.",
      "The application also uses Azure AI Text Analytics for entity extraction, PostgreSQL for ticket history, and BigQuery with Grafana for analytics. I built an evaluation pipeline to measure retrieval quality, response faithfulness, and agent behavior, with Docker and GitHub Actions supporting testing and deployment."
    ],
    "metrics": [],
    "stack": [
      "LangGraph",
      "AWS Bedrock",
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Azure AI",
      "Pinecone",
      "PostgreSQL",
      "GCP BigQuery",
      "Grafana",
      "LangSmith",
      "Docker"
    ],
    "liveUrl": "https://multi-cloud-ai-agent-for-ticket-res.vercel.app/",
    "repoUrl": "https://github.com/pallavisharma6802/Multi-Cloud-AI-Agent-for-Ticket-Resolution",
    "featured": true
  },
  {
    slug: "doit-kb-agent",
    title: "DoIT Knowledge Base Agent",
    category: "Agents & RAG",
    story:
      "IT support questions often come back to the same knowledge base articles. I built this project to explore how an agent can retrieve the right sources, provide cited answers, and escalate when the available information is insufficient.",
    blurb:
      "A 4-node LangGraph pipeline over 392 scraped DoIT KB articles. Classify (simple vs. complex), retrieve the top 3 unseen articles from ChromaDB, generate an answer with citations, then route: simple queries resolve in one turn, complex ones loop up to 4 turns before escalating to a human agent with the best answer still attached.",
    metrics: ["Recall@3: 95.4% (104/109 queries)", "392 KB articles indexed across 30 categories"],
    stack: ["LangGraph", "ChromaDB", "NetworkX", "Groq", "Langfuse", "FastAPI", "React"],
    repoUrl: "https://github.com/pallavisharma6802/DoIT-Help-Desk-Agent",
    liveUrl: "https://doit-help-desk-agent-1.onrender.com/",
    featured: true,
  },
  {
    slug: "trust-under-pressure",
    title: "Trust Under Pressure: Manipulation Resistance in LLM Agents",
    category: "LLM Evaluation",
    blurb:
      "8 empirical studies of tool-calling and multi-agent systems across 4 models: tool vs. memory override, jailbreak framing, compounding pressure, peer-channel propagation, multilingual refusal, firewall layering. Scored deterministically with Wilson confidence intervals, no LLM judge.",
    metrics: ["Majority-vote defense: 33% to 61% attack success once the attacker controls peer channels", "Translation bypass: about 0% to 75% compliance"],
    stack: ["Groq API", "gpt-oss-120b/20b", "Qwen3", "Deterministic scoring"],
    repoUrl: "https://github.com/pallavisharma6802/Trust-Under-Pressure-Manipulation-Resistance-in-LLM-Agents",
    featured: true,
  },
  {
    "slug": "procedural-intelligence",
    "title": "Procedural Intelligence: From Audio to Evidence-Linked Documents",
    "category": "Healthcare ML",
    "blurb": "Reconstructs an event timeline from audio or transcripts, then generates handoffs, operative-note drafts, and patient-facing updates from one shared case state.",
    "description": [
      "An append-only event log and deterministic reducer keep the reconstructed state traceable to source transcript lines. The FastAPI interface links the timeline, case state, and generated documents so the evidence can be followed across all three.",
      "LangGraph coordinates transcription, role attribution, clinical-context retrieval over MCP, extraction, document generation, and a bounded critic/revision pass. Configurable site profiles adapt the pipeline to operating-room, cath-lab, and primary-care workflows.",
      "Across four synthetic audio cases, evaluation recovered 33 of 34 ground-truth event types and all 14 state fields. All 12 drafts passed the critic without unresolved fabrication flags. These are prototype checks on synthetic cases, not clinical validation; the repository also includes acted consultation examples."
    ],
    "metrics": [
      "33/34 event types and 14/14 state fields across four synthetic audio cases"
    ],
    "stack": [
      "Python",
      "LangGraph",
      "Whisper",
      "Vertex AI",
      "FastAPI",
      "MCP",
      "Event Sourcing",
      "Provenance"
    ],
    "repoUrl": "https://github.com/pallavisharma6802/Procedural-Intelligence-prototype",
    "featured": true
  },
  {
    slug: "llm-sentinel",
    title: "LLM Sentinel: Hallucination Detection Platform",
    category: "LLM Evaluation",
    blurb:
      "An LLM observability platform logging real inference traces with 10 custom NLP checks, including atomic claim decomposition and ungrounded-claim scoring, surfaced through a Next.js dashboard.",
    metrics: ["Precision 1.0 on fabricated-entity detection (12/12)", "1,044 inference traces across 306 sessions"],
    stack: ["Gemini 2.5 Pro", "FastAPI", "PostgreSQL", "Airflow", "Next.js"],
    repoUrl: "https://github.com/pallavisharma6802/LLM_Sentinel_Hallucination_Detection_Platform",
  },
  {
    slug: "tissue-motion-forecasting",
    title: "Probabilistic 3D Tissue Motion Forecasting",
    category: "Healthcare ML",
    blurb:
      "Forecasts future disparity maps from stereo surgical video to compensate for AR-overlay latency during minimally invasive surgery. UNet and Swin-UNETR backbones, with a diffusion head for uncertainty quantification. Trained on the SCARED stereo endoscopy dataset.",
    metrics: ["Cut latency-induced disparity drift from 40 to 50px down to 3 to 5px"],
    stack: ["PyTorch", "UNet", "SCARED dataset", "Ray"],
    repoUrl: "https://github.com/pallavisharma6802/Probabilistic-3D-Tissue-Motion-Forecasting-from-Stereo-Surgical-Video",
  },
  {
    slug: "fraud-detection-mlops",
    title: "Fraud Detection MLOps System",
    category: "Forecasting & MLOps",
    blurb:
      "An end-to-end MLOps system on the IEEE-CIS fraud dataset (590,540 transactions, 434 features, 3.5% fraud rate): training, a serving API, post-deployment drift monitoring, and automated retraining when drift crosses threshold.",
    metrics: ["ROC-AUC 95.5%", "F1 improved from 34.7% to 49.8%"],
    stack: ["XGBoost", "Evidently", "MLflow", "Docker"],
    repoUrl: "https://github.com/pallavisharma6802/Self-Healing-Fraud-Detection-System",
  },
  {
    slug: "spending-forecast",
    title: "Spending Forecast & Recommendation Platform",
    category: "Forecasting & MLOps",
    blurb:
      "Personal spending analytics on a shared PySpark core: per-category forecasting picked by walk-forward backtest, collaborative-filtering budget recommendations, anomaly detection, and a composite spending-health score. A tool-calling chat agent answers spending questions grounded in real tool calls, and a Kafka consumer maintains rolling windows for streaming ingestion.",
    metrics: ["23K transactions across 13 categories"],
    stack: ["PySpark", "SARIMAX", "Kafka", "Dash"],
    repoUrl: "https://github.com/pallavisharma6802/Spending-Forecast-Platform",
  },
  {
    slug: "critic-guided-continual-learning",
    title: "Critic-Guided Multilingual Continual Learning",
    category: "LLM Evaluation",
    blurb:
      "A critic-filtered continual learning pipeline for Qwen2.5-7B (LoRA) across 3 phases and 15 languages. A Gemini-2.5-flash critic scores synthetic data, and only samples above a quality threshold enter training.",
    metrics: ["Representation anchoring: TyDiQA F1 12.66 vs. 11.24 without it"],
    stack: ["Qwen2.5-7B", "LoRA/PEFT", "Gemini critic", "HuggingFace", "Ray"],
    repoUrl: "https://github.com/sbnikhil/critic-guided-self-adaptation",
  },
  {
    slug: "policy-aware-rag",
    title: "Policy-Aware RAG System",
    category: "Agents & RAG",
    blurb:
      "A Google Ads policy Q&A agent that retrieves policy chunks, answers with citations, and refuses when sources are weak. Built locally first with Postgres and Weaviate, then re-architected onto the Databricks agent lifecycle with Unity Catalog, an MLflow ResponsesAgent, and MLflow Tracing on every turn.",
    metrics: ["90 tests, 100% pass rate"],
    stack: ["Weaviate", "LangChain", "Databricks", "MLflow", "FastAPI", "Docker"],
    repoUrl: "https://github.com/pallavisharma6802/Policy-Aware-RAG-System",
  },
  {
    slug: "breast-cancer-optimization",
    title: "Breast Cancer Treatment Optimization",
    category: "Healthcare ML",
    blurb:
      "A mathematical-programming framework that personalizes breast cancer treatment plans by explicitly balancing survival time against relapse risk, using real METABRIC clinical cohort data.",
    metrics: ["Built on real METABRIC clinical cohort data"],
    stack: ["Gamspy", "Mathematical Programming"],
    repoUrl: "https://github.com/pallavisharma6802/Breast-Cancer-Treatment-Optimization-Using-Mathematical-Programming",
  },
  {
    slug: "llm-serving-tradeoffs",
    title: "LLM Serving Tradeoff Analyzer",
    category: "Inference & Infra",
    blurb:
      "Benchmarks any Hugging Face model's real inference cost, latency, and throughput across four serving backends (naive HF, ONNX Runtime, vLLM, SGLang) on live GPU hardware.",
    metrics: ["Throughput, TTFT, and latency across concurrency and batch sizes"],
    stack: ["vLLM", "SGLang", "ONNX Runtime", "Grafana"],
    repoUrl: "https://github.com/pallavisharma6802/LLM-Serving-Tradeoff-Analyzer",
  },
  {
    slug: "edge-ai-sentiment",
    title: "High-Efficiency Edge-AI Sentiment Engine",
    category: "Inference & Infra",
    blurb:
      "DistilBERT fine-tuned on the full 25K-review IMDB corpus, exported to ONNX, and INT8-quantized for PyTorch-free serving on commodity CPU.",
    metrics: ["74% size reduction (255MB to 65.8MB)", "Accuracy 87.4%, F1 0.880"],
    stack: ["ONNX Runtime", "DistilBERT", "FastAPI", "Docker"],
    repoUrl: "https://github.com/pallavisharma6802/High-Efficiency-Edge-AI-Sentiment-Engine",
  },
  {
    slug: "travel-desk",
    title: "Travel Desk: Trip Planner with Hard Verification",
    category: "Agents & RAG",
    blurb:
      "A multi-agent trip planner that runs four hard-verification checks on flight-hotel pairs, such as arrival time vs. check-in time and combined budget, as a pass/fail gate before surfacing any result.",
    metrics: ["4 hard-verification gates, pass/fail before results surface"],
    stack: ["LangGraph", "AWS Bedrock", "SerpApi", "FastAPI"],
    repoUrl: "https://github.com/pallavisharma6802/travel_desk",
  },
];

export const skills: SkillGroup[] = [
  {
    "label": "Data & Analytics",
    "description": "Prepare reliable datasets, model data platforms, and turn analysis into reporting and decisions.",
    "items": [
      {
        "name": "Python",
        "subgroup": "Programming & processing"
      },
      {
        "name": "SQL",
        "subgroup": "Programming & processing"
      },
      {
        "name": "R",
        "subgroup": "Programming & processing"
      },
      {
        "name": "pandas",
        "subgroup": "Programming & processing"
      },
      {
        "name": "NumPy",
        "subgroup": "Programming & processing"
      },
      {
        "name": "PostgreSQL",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "PySpark",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Airflow",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Kafka",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "ETL Pipelines",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Data Validation",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Power BI",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "Data Visualization",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "Snowflake",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Databricks",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Delta Lake",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Spark SQL",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Parquet",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "ETL/ELT",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Medallion Architecture",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Dimensional Modeling",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Data Lineage",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "MongoDB",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Excel",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "DAX",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "Power Query",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "Tableau",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "Looker",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "LookML",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "dbt",
        "subgroup": "Data platforms & pipelines"
      },
      {
        "name": "Cohort Analysis",
        "subgroup": "Analytics & reporting"
      },
      {
        "name": "KPI Development",
        "subgroup": "Analytics & reporting"
      }
    ]
  },
  {
    "label": "Machine Learning & Statistics",
    "description": "Build baselines, test hypotheses, and evaluate predictions.",
    "items": [
      {
        "name": "scikit-learn"
      },
      {
        "name": "XGBoost"
      },
      {
        "name": "Feature Engineering"
      },
      {
        "name": "Feature Selection"
      },
      {
        "name": "Statistical Modeling"
      },
      {
        "name": "Hypothesis Testing"
      },
      {
        "name": "A/B Testing"
      },
      {
        "name": "Hyperparameter Tuning"
      },
      {
        "name": "Cross-Validation"
      },
      {
        "name": "Imbalanced Learning"
      },
      {
        "name": "Time-Series Forecasting"
      },
      {
        "name": "Survival Analysis"
      },
      {
        "name": "Isolation Forest"
      },
      {
        "name": "SHAP"
      },
      {
        "name": "Confidence Intervals"
      },
      {
        "name": "Error Analysis"
      },
      {
        "name": "Experimental Design"
      }
    ]
  },
  {
    "label": "Deep Learning & Adaptation",
    "description": "Train models for language and images, and adapt them to new tasks.",
    "items": [
      {
        "name": "PyTorch"
      },
      {
        "name": "Hugging Face Transformers"
      },
      {
        "name": "NLP"
      },
      {
        "name": "Computer Vision"
      },
      {
        "name": "Vision-Language Models"
      },
      {
        "name": "Comparative Learning"
      },
      {
        "name": "Continual Learning"
      },
      {
        "name": "Fine-Tuning"
      },
      {
        "name": "LoRA"
      },
      {
        "name": "QLoRA"
      },
      {
        "name": "Multimodal Learning"
      },
      {
        "name": "Whisper ASR"
      },
      {
        "name": "ElevenLabs TTS"
      }
    ]
  },
  {
    "label": "Agents & Retrieval",
    "description": "Connect models to knowledge, tools, and structured workflows.",
    "items": [
      {
        "name": "LangGraph"
      },
      {
        "name": "LangChain"
      },
      {
        "name": "Multi-Agent Systems"
      },
      {
        "name": "RAG"
      },
      {
        "name": "Graph RAG"
      },
      {
        "name": "CRAG"
      },
      {
        "name": "Self-RAG"
      },
      {
        "name": "Embeddings"
      },
      {
        "name": "Semantic Search"
      },
      {
        "name": "Vector Databases"
      },
      {
        "name": "Neo4j"
      },
      {
        "name": "Tool Calling"
      },
      {
        "name": "MCP"
      },
      {
        "name": "Prompt Engineering"
      },
      {
        "name": "BM25"
      },
      {
        "name": "Hybrid Retrieval"
      },
      {
        "name": "pgvector"
      },
      {
        "name": "Human Feedback"
      }
    ]
  },
  {
    "label": "Evaluation & Efficient Inference",
    "description": "Measure model behavior and balance quality against serving constraints.",
    "items": [
      {
        "name": "LLM Evaluation"
      },
      {
        "name": "Mechanistic Interpretability"
      },
      {
        "name": "vLLM"
      },
      {
        "name": "Ray"
      },
      {
        "name": "ONNX Runtime"
      },
      {
        "name": "Quantization"
      },
      {
        "name": "Knowledge Distillation"
      },
      {
        "name": "Langfuse"
      },
      {
        "name": "LangSmith"
      },
      {
        "name": "SGLang"
      },
      {
        "name": "llama.cpp"
      },
      {
        "name": "Core ML"
      },
      {
        "name": "Evidently"
      },
      {
        "name": "Drift Monitoring"
      },
      {
        "name": "Experiment Tracking"
      }
    ]
  },
  {
    "label": "Applications & MLOps",
    "description": "Build usable applications, deploy models, and monitor their behavior.",
    "items": [
      {
        "name": "FastAPI"
      },
      {
        "name": "REST APIs"
      },
      {
        "name": "React"
      },
      {
        "name": "Next.js"
      },
      {
        "name": "Node.js"
      },
      {
        "name": "Docker"
      },
      {
        "name": "Kubernetes"
      },
      {
        "name": "Terraform"
      },
      {
        "name": "MLflow"
      },
      {
        "name": "GitHub Actions"
      },
      {
        "name": "Model Monitoring"
      },
      {
        "name": "React Native"
      },
      {
        "name": "Expo"
      },
      {
        "name": "SQLCipher"
      },
      {
        "name": "SQLite"
      },
      {
        "name": "Pydantic"
      },
      {
        "name": "SQLAlchemy"
      },
      {
        "name": "pytest"
      },
      {
        "name": "Integration Testing"
      },
      {
        "name": "Encrypted Local Storage"
      }
    ]
  },
  {
    "label": "Cloud Platforms",
    "description": "Services used for retrieval, analytics, storage, and deployment.",
    "items": [
      {
        "name": "Bedrock",
        "subgroup": "AWS"
      },
      {
        "name": "S3",
        "subgroup": "AWS"
      },
      {
        "name": "EC2",
        "subgroup": "AWS"
      },
      {
        "name": "ECS",
        "subgroup": "AWS"
      },
      {
        "name": "Lambda",
        "subgroup": "AWS"
      },
      {
        "name": "SageMaker",
        "subgroup": "AWS"
      },
      {
        "name": "OpenSearch",
        "subgroup": "AWS"
      },
      {
        "name": "RDS",
        "subgroup": "AWS"
      },
      {
        "name": "CloudWatch",
        "subgroup": "AWS"
      },
      {
        "name": "BigQuery",
        "subgroup": "Google Cloud"
      },
      {
        "name": "Vertex AI",
        "subgroup": "Google Cloud"
      },
      {
        "name": "Cloud Storage",
        "subgroup": "Google Cloud"
      },
      {
        "name": "Azure Machine Learning",
        "subgroup": "Azure"
      },
      {
        "name": "Azure OpenAI",
        "subgroup": "Azure"
      },
      {
        "name": "Azure Databricks",
        "subgroup": "Azure"
      }
    ]
  }
];

export const whatIDo = [
  {
    "title": "Start with the data",
    "detail": "Understand its quality, gaps, and context before choosing a model.",
    "icon": "data"
  },
  {
    "title": "Fit the system to the problem",
    "detail": "Balance quality, latency, and cost around what users actually need.",
    "icon": "stack"
  },
  {
    "title": "Learn without forgetting",
    "detail": "Adapt models to new tasks while testing what they retain.",
    "icon": "agents"
  },
  {
    "title": "Does the result hold up?",
    "detail": "Compare baselines, investigate errors, and test beyond the headline metric.",
    "icon": "forecast"
  }
];

export const facts = [
  "I used to answer IT support tickets. Then I built an agent for the repetitive part.",
  "Hyderabad roots. Bengaluru for undergrad. Wisconsin for my master’s. Now in Dearborn.",
  "I like working directly with the people using what I build.",
  "I’m as interested in a strange result as a good one."
];

export const methodologies = ["Agile / Scrum", "CI/CD", "Code Review", "Cross-Functional Collaboration", "Technical Documentation"];

export const education = [
  {
    degree: "MS, Data Science",
    org: "University of Wisconsin–Madison",
    dates: "2024 – 2026",
    detail: "GPA 3.95/4.0",
  },
  {
    degree: "BE, Computer Science (AI/ML)",
    org: "New Horizon College of Engineering, Bengaluru",
    dates: "2020 – 2024",
    detail: "GPA 9.85/10",
  },
];
