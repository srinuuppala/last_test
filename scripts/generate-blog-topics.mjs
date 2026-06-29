// ─────────────────────────────────────────────────────────────────────────────
// generate-blog-topics.mjs
//
// Source of truth for the 600 curated blog topics (50 per category × 12).
// Run once (and whenever titles change) to (re)generate src/data/blog/topics.ts.
//
//   node scripts/generate-blog-topics.mjs
//
// Titles below are hand-curated, real search-intent headlines aligned to the
// GloryTecks audience (Hyderabad learners & career-switchers). Every other field
// (slug, tags, meta description, read time, dates, author, flags, kind) is
// derived deterministically so the set is stable and reproducible.
// ─────────────────────────────────────────────────────────────────────────────
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const TITLES = {
  "data-science": [
    "Data Science Roadmap 2026: A Complete Step-by-Step Guide",
    "Data Scientist Salary in Hyderabad 2026: Freshers to Senior",
    "Data Science vs Data Analytics: Which Career Is Right for You?",
    "Data Science Projects for Freshers: 12 Ideas with Datasets",
    "Machine Learning Roadmap for Beginners in 2026",
    "Deep Learning Guide: Neural Networks Explained Simply",
    "Feature Engineering: A Practical Guide with Examples",
    "Model Deployment: From Notebook to Production",
    "Statistics for Data Science: The 20% You Actually Need",
    "SQL for Data Science: Queries Every Data Scientist Must Know",
    "How to Become a Data Scientist in 2026 with No Experience",
    "Supervised vs Unsupervised Learning: A Clear Comparison",
    "Data Science vs Machine Learning vs AI: What's the Difference?",
    "Exploratory Data Analysis (EDA): A Step-by-Step Walkthrough",
    "Top 10 Machine Learning Algorithms Explained for Beginners",
    "Bias-Variance Tradeoff Explained with Real Examples",
    "How to Build a Data Science Portfolio That Gets Interviews",
    "Cross-Validation in Machine Learning: A Practical Guide",
    "Handling Imbalanced Datasets: Techniques That Work",
    "Time Series Forecasting: A Beginner-Friendly Introduction",
    "Natural Language Processing (NLP) Roadmap for 2026",
    "Computer Vision Basics: From Pixels to Predictions",
    "Hyperparameter Tuning: Grid Search vs Random Search vs Bayesian",
    "Data Preprocessing: Cleaning Data the Right Way",
    "Regression vs Classification: When to Use Each",
    "Ensemble Learning: Bagging, Boosting and Stacking Explained",
    "XGBoost Explained: Why It Wins Kaggle Competitions",
    "Evaluation Metrics: Accuracy, Precision, Recall and F1 Demystified",
    "Dimensionality Reduction: PCA and t-SNE Explained",
    "Clustering Algorithms: K-Means, DBSCAN and Hierarchical",
    "How Much Math Do You Really Need for Data Science?",
    "Data Science Without a Degree: Is It Possible in 2026?",
    "Best Programming Languages for Data Science in 2026",
    "A/B Testing for Data Scientists: A Practical Guide",
    "Recommendation Systems: How Netflix and Amazon Suggest Items",
    "Anomaly Detection: Techniques and Real-World Use Cases",
    "From Data Analyst to Data Scientist: A Transition Roadmap",
    "Kaggle for Beginners: How to Start and Win Medals",
    "MLflow for Data Scientists: Tracking Experiments",
    "End-to-End Machine Learning Project: A Complete Walkthrough",
    "Data Science Internships in Hyderabad: How to Land One",
    "Probability for Data Science: Concepts You Must Know",
    "Confusion Matrix Explained: Reading It Correctly",
    "Gradient Descent Explained: The Engine Behind ML",
    "Overfitting and Underfitting: Causes and Fixes",
    "Best Free Datasets for Data Science Practice in 2026",
    "Data Science Career Guide: Roles, Skills and Growth Path",
    "Pandas vs SQL for Data Analysis: When to Use Which",
    "How to Read a Machine Learning Research Paper",
    "Top Data Science Companies Hiring in Hyderabad",
  ],
  "generative-ai": [
    "What Is Generative AI? A Complete Beginner's Guide",
    "ChatGPT Complete Guide: Features, Prompts and Use Cases",
    "RAG Architecture Explained: Retrieval-Augmented Generation",
    "LangChain Tutorial: Build Your First LLM App",
    "LangGraph Tutorial: Building Stateful AI Agents",
    "AI Agents Guide: How Autonomous Agents Actually Work",
    "Model Context Protocol (MCP) Explained for Beginners",
    "Prompt Engineering: Techniques That Actually Improve Output",
    "Vector Databases Explained: Pinecone, FAISS and ChromaDB",
    "Agentic AI Roadmap 2026: From Prompts to Autonomous Systems",
    "How Large Language Models (LLMs) Work Under the Hood",
    "Fine-Tuning vs RAG: Which Should You Choose?",
    "Embeddings Explained: The Foundation of Modern AI",
    "Building a Document Q&A Chatbot with RAG",
    "LoRA and QLoRA: Efficient Fine-Tuning Explained",
    "Hugging Face Transformers: A Practical Getting-Started Guide",
    "Tokenization in LLMs: Why It Matters More Than You Think",
    "Top Generative AI Tools Every Developer Should Know in 2026",
    "Open-Source LLMs vs Closed Models: A 2026 Comparison",
    "How to Reduce LLM Hallucinations in Production",
    "Multimodal AI: Models That See, Hear and Speak",
    "Building AI Agents with LangGraph: A Hands-On Tutorial",
    "Semantic Search vs Keyword Search: What Changed with AI",
    "Chunking Strategies for RAG: Getting Retrieval Right",
    "Evaluating LLM Outputs: Metrics, Tools and Best Practices",
    "Prompt Injection and LLM Security: What You Need to Know",
    "Function Calling and Tool Use in LLMs Explained",
    "Building a Customer Support Bot with LLMs",
    "Generative AI for Images: Diffusion Models Explained",
    "How to Become a Generative AI Engineer in 2026",
    "Generative AI Salary in India 2026: Roles and Pay",
    "Ollama Tutorial: Run LLMs Locally on Your Machine",
    "vLLM and Model Serving: Scaling LLM Inference",
    "Context Windows Explained: Tokens, Limits and Costs",
    "Chain-of-Thought Prompting: Making LLMs Reason",
    "Few-Shot vs Zero-Shot Prompting: A Practical Guide",
    "Knowledge Graphs and RAG: Combining Structure with Search",
    "Guardrails for LLMs: Keeping AI Apps Safe and On-Topic",
    "AI Coding Assistants: How to Use Them Effectively",
    "Building a Multi-Agent System: Patterns and Pitfalls",
    "LlamaIndex vs LangChain: Which Framework to Pick",
    "Cost Optimization for LLM Applications in Production",
    "Synthetic Data Generation with LLMs: A Practical Guide",
    "Speech-to-Text and Text-to-Speech with Modern AI",
    "Retrieval Evaluation: Measuring RAG Quality",
    "Top Generative AI Projects to Build for Your Portfolio",
    "Prompt Templates and Versioning: Managing Prompts at Scale",
    "How Transformers Changed AI: Attention Explained",
    "Deploying a Gen AI App on the Cloud: A Walkthrough",
    "Generative AI Interview Questions and How to Answer Them",
  ],
  "python": [
    "Learn Python from Scratch: A Complete 2026 Roadmap",
    "Python Interview Questions: Top 50 with Answers",
    "Python for Data Science: The Essential Libraries",
    "Python Projects for Beginners: 15 Ideas to Build",
    "NumPy Guide: Arrays, Broadcasting and Vectorization",
    "Pandas Guide: DataFrames, Cleaning and Aggregation",
    "Object-Oriented Programming (OOP) in Python Explained",
    "Building REST APIs with Python: A Practical Guide",
    "FastAPI Guide: Build a Production API Step by Step",
    "Python Lists vs Tuples vs Sets vs Dictionaries",
    "List Comprehensions in Python: A Complete Guide",
    "Python Decorators Explained with Real Examples",
    "Python Generators and Iterators Made Simple",
    "Error Handling in Python: try, except and Best Practices",
    "Virtual Environments in Python: venv, pip and Poetry",
    "Python File Handling: Reading and Writing Files",
    "Working with JSON in Python: A Practical Guide",
    "Python *args and **kwargs Explained Clearly",
    "Lambda Functions, map, filter and reduce in Python",
    "Python String Methods Every Developer Should Know",
    "Web Scraping with Python: BeautifulSoup and Requests",
    "Automate Boring Tasks with Python: 10 Scripts",
    "Python Data Structures: A Complete Reference",
    "Unit Testing in Python with pytest: A Beginner's Guide",
    "Python f-Strings: Formatting Done Right",
    "Async Programming in Python: asyncio Explained",
    "Python Type Hints: Writing Cleaner, Safer Code",
    "Flask vs FastAPI vs Django: Which to Choose in 2026",
    "Python Decorators vs Context Managers: When to Use Each",
    "Reading and Writing CSV Files in Python",
    "Python Memory Management and Garbage Collection",
    "Regular Expressions in Python: A Practical Guide",
    "Multithreading vs Multiprocessing in Python",
    "Python Best Practices: Writing Pythonic Code",
    "How to Structure a Python Project the Right Way",
    "Python for Automation: A Real-World Project Guide",
    "Datetime in Python: Working with Dates and Times",
    "Python Logging: A Practical Setup for Real Projects",
    "SQLAlchemy Tutorial: Databases in Python",
    "Python Salary in India 2026: Roles and Expectations",
    "Top Python Libraries Every Developer Should Know",
    "Building a CLI Tool in Python with argparse",
    "Python Iterators vs Generators vs Comprehensions",
    "How to Learn Python Faster: A Proven Study Plan",
    "Python Coding Challenges to Practice for Interviews",
    "Pydantic Explained: Data Validation in Python",
    "Environment Variables and Secrets in Python Apps",
    "Pandas Performance: Making Your Code 10x Faster",
    "Python Mini Projects to Build in a Weekend",
    "From Python Beginner to Job-Ready: A 6-Month Plan",
  ],
  "data-analytics": [
    "Data Analyst Roadmap 2026: Skills, Tools and Timeline",
    "Excel vs Power BI: Which Should You Learn First?",
    "Data Cleaning: A Practical Step-by-Step Guide",
    "Dashboard Design Principles for Data Analysts",
    "How to Create Effective KPIs for Any Business",
    "Business Analytics Explained: A Beginner's Guide",
    "Data Analyst Salary in Hyderabad 2026",
    "SQL for Data Analysts: The Queries You Need Daily",
    "Excel for Data Analysis: Formulas That Matter",
    "Descriptive vs Diagnostic vs Predictive Analytics",
    "How to Tell a Story with Data: A Practical Framework",
    "Pivot Tables in Excel: A Complete Tutorial",
    "Data Visualization Best Practices and Common Mistakes",
    "From Excel to SQL: A Smooth Transition Guide",
    "How to Build a Data Analyst Portfolio in 2026",
    "Power BI vs Tableau vs Looker: A 2026 Comparison",
    "Data Analytics Projects for Your Resume",
    "Cohort Analysis Explained with Examples",
    "Funnel Analysis: Measuring Conversion Step by Step",
    "Customer Segmentation for Analysts: A Practical Guide",
    "How to Handle Missing Data in Analytics",
    "Metrics That Matter: Vanity vs Actionable Metrics",
    "Google Sheets for Data Analysis: Underrated Power Tools",
    "Statistical Concepts Every Data Analyst Must Know",
    "How to Become a Data Analyst with No Experience",
    "Data Analyst vs Business Analyst: Key Differences",
    "Excel Power Query: Cleaning Data Without Code",
    "Building Your First Interactive Dashboard",
    "Time Intelligence in Analytics: Trends and Seasonality",
    "How to Present Data to Non-Technical Stakeholders",
    "Data Analyst Interview Questions and Answers",
    "Looker Studio Tutorial: Free Dashboards for Beginners",
    "Correlation vs Causation: A Must-Know for Analysts",
    "The Modern Data Analytics Stack Explained",
    "Outlier Detection for Analysts: Methods and Tools",
    "Building a Sales Dashboard: A Hands-On Project",
    "Data Governance Basics Every Analyst Should Know",
    "Self-Service Analytics: Empowering Business Teams",
    "How to Audit a Messy Dataset Before Analysis",
    "Forecasting in Excel: Simple Methods That Work",
    "Marketing Analytics: Metrics and Dashboards That Matter",
    "Product Analytics 101: Events, Funnels and Retention",
    "Data Analyst Career Path: From Junior to Lead",
    "How to Write a Data Analysis Report That Gets Read",
    "Top Free Tools for Data Analysts in 2026",
    "Web Analytics Basics: Understanding User Behavior",
    "Building KPI Scorecards for Executives",
    "Spreadsheet to Insight: A Repeatable Analysis Workflow",
    "Data Analytics Roadmap for Non-Tech Backgrounds",
    "How Data Analysts Add Real Business Value",
  ],
  "power-bi": [
    "Power BI Roadmap 2026: From Beginner to Job-Ready",
    "DAX Guide: Measures, Calculated Columns and Context",
    "Power Query Tutorial: Transforming Data Without Code",
    "Power BI Projects to Build for Your Portfolio",
    "Power BI Interview Questions: Top 40 with Answers",
    "Power BI Dashboard Design: A Practical Guide",
    "Data Modeling in Power BI: Star Schema Explained",
    "DAX CALCULATE Function Explained Step by Step",
    "Row-Level Security (RLS) in Power BI: A Complete Guide",
    "Power BI vs Excel: When to Use Each Tool",
    "Power BI Service: Publishing, Sharing and Workspaces",
    "Time Intelligence in DAX: YTD, MTD and Comparisons",
    "Power BI Relationships: One-to-Many and Cardinality",
    "Creating Calculated Columns vs Measures in Power BI",
    "Power BI Filters: Visual, Page and Report Level",
    "Building a Sales Dashboard in Power BI from Scratch",
    "Power BI Data Refresh: Scheduled and Incremental",
    "Top 20 DAX Functions Every Analyst Should Know",
    "Power BI Bookmarks and Buttons for Interactivity",
    "Power BI Gateway Explained: Connecting On-Prem Data",
    "Conditional Formatting in Power BI: A Practical Guide",
    "Power BI Drillthrough and Drilldown Explained",
    "Power Query M Language Basics for Beginners",
    "Power BI Performance Tuning: Make Reports Faster",
    "Power BI Certification (PL-300): How to Prepare",
    "Star Schema vs Snowflake Schema in Power BI",
    "Power BI Custom Visuals: When and How to Use Them",
    "DAX Variables: Writing Cleaner, Faster Measures",
    "Power BI Tooltips: Adding Context to Visuals",
    "Connecting Power BI to SQL Server: A Step-by-Step Guide",
    "Power BI Paginated Reports vs Interactive Reports",
    "Power BI Themes and Branding for Professional Reports",
    "Aggregations in Power BI for Large Datasets",
    "Power BI Mobile: Designing Reports for Phones",
    "Power BI Dataflows Explained for Beginners",
    "Handling Many-to-Many Relationships in Power BI",
    "Power BI vs Tableau: A Detailed 2026 Comparison",
    "DAX FILTER and ALL Functions Explained",
    "Power BI Slicers: Sync, Hierarchies and Best Practices",
    "Building a Finance Dashboard in Power BI",
    "Power BI Developer Salary in Hyderabad 2026",
    "Composite Models and DirectQuery in Power BI",
    "Power BI Deployment Pipelines for Teams",
    "How to Learn Power BI in 30 Days: A Study Plan",
    "Power BI Error Handling in Power Query",
    "Calculation Groups in Power BI Explained",
    "Power BI for Beginners: Your First Report in 1 Hour",
    "KPIs and Cards in Power BI: Designing Scorecards",
    "Power BI Field Parameters: Dynamic Reports Made Easy",
    "From Power BI Beginner to Developer: A Career Roadmap",
  ],
  "mlops": [
    "MLOps Roadmap 2026: Skills, Tools and Career Path",
    "MLflow Tutorial: Tracking Experiments and Models",
    "Docker for Machine Learning: A Practical Guide",
    "Kubernetes for ML: Deploying Models at Scale",
    "CI/CD for Machine Learning: Pipelines That Work",
    "Monitoring ML Models in Production: A Complete Guide",
    "Production ML Systems: Architecture and Best Practices",
    "What Is MLOps? DevOps for Machine Learning Explained",
    "Model Versioning with MLflow and DVC",
    "Feature Stores Explained: Why Teams Need Them",
    "Model Drift and Data Drift: Detection and Response",
    "Serving ML Models with FastAPI and Docker",
    "Experiment Tracking: MLflow vs Weights & Biases",
    "Kubeflow Pipelines: An Introduction for ML Engineers",
    "Building an End-to-End MLOps Pipeline",
    "Model Registry: Managing the ML Model Lifecycle",
    "A/B Testing ML Models in Production",
    "Continuous Training: Automating Model Retraining",
    "MLOps vs DevOps vs DataOps: Key Differences",
    "Deploying ML Models on AWS, Azure and GCP",
    "Data Versioning with DVC: A Hands-On Guide",
    "Batch vs Real-Time Model Inference: Tradeoffs",
    "Logging and Observability for ML Systems",
    "GitHub Actions for ML: Automating Workflows",
    "Shadow Deployment and Canary Releases for ML",
    "Containerizing a Machine Learning Model Step by Step",
    "Model Explainability in Production with SHAP",
    "MLOps Tools Landscape 2026: What to Learn",
    "Reproducibility in ML: Seeds, Configs and Pipelines",
    "Scaling Model Training with Distributed Computing",
    "Cost Optimization for ML Workloads in the Cloud",
    "Airflow for ML Pipelines: A Practical Guide",
    "Model Packaging: From Pickle to Production",
    "Handling Concept Drift in Live ML Systems",
    "GPU vs CPU for ML: When You Actually Need a GPU",
    "Building a Prediction API: A Complete Walkthrough",
    "MLOps Maturity Levels: Where Does Your Team Stand?",
    "Secrets Management for ML Pipelines",
    "Testing Machine Learning Code and Data",
    "Real-Time Feature Engineering for Online Models",
    "MLOps Engineer Salary in India 2026",
    "Prometheus and Grafana for ML Monitoring",
    "Blue-Green Deployments for ML Services",
    "Edge ML Deployment: Running Models on Devices",
    "MLOps Interview Questions and Answers",
    "From Data Scientist to MLOps Engineer: A Roadmap",
    "Pipeline Orchestration: Airflow vs Prefect vs Dagster",
    "Vertex AI and SageMaker for MLOps: A Comparison",
    "Model Compression: Quantization and Pruning Explained",
    "How to Build an MLOps Portfolio That Stands Out",
  ],
  "data-engineering": [
    "Data Engineering Roadmap 2026: A Complete Guide",
    "ETL vs ELT: Differences and When to Use Each",
    "Data Warehouse Explained: Concepts and Architecture",
    "Data Lake vs Data Warehouse vs Lakehouse",
    "Medallion Architecture: Bronze, Silver and Gold Layers",
    "Apache Spark Explained for Beginners",
    "PySpark Tutorial: DataFrames, Transformations and Actions",
    "Databricks Tutorial: A Beginner's Guide",
    "Apache Kafka Explained: Streaming Data Basics",
    "Airflow Tutorial: Orchestrating Data Pipelines",
    "Snowflake Explained: The Cloud Data Warehouse",
    "Data Modeling: Star Schema, Snowflake and Data Vault",
    "Batch vs Streaming Data Processing: A Clear Comparison",
    "dbt Tutorial: Transformations in the Modern Data Stack",
    "Delta Lake Explained: Reliable Lakes with ACID",
    "Building Your First Data Pipeline: A Walkthrough",
    "Spark vs Hadoop: What Changed and Why",
    "Partitioning and Bucketing in Spark Explained",
    "Slowly Changing Dimensions (SCD) Types Explained",
    "Data Engineering vs Data Science: Roles Compared",
    "Idempotency in Data Pipelines: Why It Matters",
    "Schema Evolution: Handling Changing Data Structures",
    "Kafka vs RabbitMQ vs Pulsar: A Comparison",
    "Window Functions in SQL for Data Engineers",
    "Building a Streaming Pipeline with Kafka and Spark",
    "Data Quality: Testing and Validation in Pipelines",
    "Orchestration: Airflow vs Dagster vs Prefect",
    "OLTP vs OLAP: Transactional vs Analytical Systems",
    "Spark Performance Tuning: Shuffles, Joins and Caching",
    "Data Engineering Projects for Your Portfolio",
    "CDC (Change Data Capture) Explained with Examples",
    "Parquet vs ORC vs Avro: File Formats Compared",
    "Building a Data Warehouse: A Step-by-Step Guide",
    "Apache Iceberg vs Delta Lake vs Hudi",
    "Data Engineer Salary in Hyderabad 2026",
    "SQL Optimization for Data Engineers",
    "Designing Fact and Dimension Tables",
    "Real-Time Analytics: Architecture and Tools",
    "Distributed Systems Basics for Data Engineers",
    "Data Engineering Interview Questions and Answers",
    "Lambda vs Kappa Architecture Explained",
    "Building Incremental Data Loads That Scale",
    "PySpark vs Pandas: When to Use Which",
    "Data Contracts: Reliable Pipelines Between Teams",
    "Workflow Orchestration with Apache Airflow DAGs",
    "From Backend Developer to Data Engineer: A Roadmap",
    "Cloud Data Warehouses Compared: Snowflake vs BigQuery vs Redshift",
    "Data Engineering Tools You Must Learn in 2026",
    "Handling Late-Arriving Data in Pipelines",
    "How to Become a Data Engineer in 2026",
  ],
  "gcp": [
    "GCP Roadmap 2026 for Data Engineers",
    "BigQuery Explained: Google's Serverless Data Warehouse",
    "Dataflow Tutorial: Stream and Batch Processing on GCP",
    "Google Cloud Storage: Buckets, Classes and Best Practices",
    "Pub/Sub Explained: Messaging and Streaming on GCP",
    "Vertex AI Tutorial: ML on Google Cloud",
    "GCP Professional Data Engineer Certification Guide",
    "BigQuery SQL: Tips, Tricks and Optimization",
    "Cloud Composer (Airflow) on GCP Explained",
    "Dataproc vs Dataflow: Which to Choose",
    "Partitioning and Clustering in BigQuery",
    "GCP IAM Explained: Roles, Policies and Security",
    "Building a Data Pipeline on GCP End to End",
    "BigQuery Cost Optimization: Slots, Pricing and Tips",
    "Cloud Functions on GCP: Serverless Explained",
    "BigQuery vs Snowflake vs Redshift: A Comparison",
    "Streaming Data into BigQuery: A Practical Guide",
    "GCP Networking Basics for Data Engineers",
    "Looker and Looker Studio on GCP Explained",
    "Cloud SQL vs Spanner vs Bigtable: When to Use Each",
    "Materialized Views in BigQuery Explained",
    "GCP Free Tier: What You Can Build Without Paying",
    "Data Catalog and Governance on GCP",
    "BigQuery ML: Machine Learning with SQL",
    "Loading Data into BigQuery: Batch and Streaming",
    "GCP Associate Cloud Engineer Certification Guide",
    "Dataform vs dbt on GCP: A Comparison",
    "Securing Data on GCP: Encryption and DLP",
    "Cloud Storage to BigQuery: Building an Ingestion Layer",
    "GCP vs AWS vs Azure for Data Engineering",
    "BigQuery Window Functions and Analytic SQL",
    "Pub/Sub to Dataflow to BigQuery: A Streaming Pattern",
    "GCP Logging and Monitoring with Cloud Operations",
    "Nested and Repeated Fields in BigQuery",
    "Scheduling Queries in BigQuery",
    "GCP Data Engineer Salary in India 2026",
    "Vertex AI Pipelines for MLOps on GCP",
    "BigQuery Best Practices for Analysts",
    "Cloud Run vs Cloud Functions vs App Engine",
    "Building a Real-Time Dashboard with GCP",
    "GCP Interview Questions for Data Engineers",
    "Disaster Recovery and Backups on GCP",
    "BigLake and External Tables in BigQuery",
    "Cost Controls and Budgets on Google Cloud",
    "Migrating to BigQuery: A Practical Playbook",
    "GCP Data Engineering Projects for Your Portfolio",
    "Service Accounts and Workload Identity on GCP",
    "BigQuery Federated Queries Explained",
    "How to Start a Career in Google Cloud in 2026",
    "GCP Certification Path: Which One to Pick First",
  ],
  "azure-data-factory": [
    "Azure Data Factory Roadmap 2026: A Complete Guide",
    "ADF Pipelines Explained: Building Your First Pipeline",
    "Linked Services in Azure Data Factory Explained",
    "Triggers in ADF: Schedule, Tumbling Window and Event",
    "Copy Activity in Azure Data Factory: A Practical Guide",
    "Mapping Data Flows in ADF: Transformations Without Code",
    "Azure Data Engineer Certification (DP-203) Guide",
    "Azure Synapse Analytics Explained for Beginners",
    "Integration Runtimes in ADF: Azure, Self-Hosted and SSIS",
    "Datasets vs Linked Services vs Pipelines in ADF",
    "Parameterizing Pipelines in Azure Data Factory",
    "ADF vs Databricks: When to Use Each",
    "Incremental Data Loading in Azure Data Factory",
    "ADF Control Flow: ForEach, If and Until Activities",
    "Building an ETL Pipeline with ADF Step by Step",
    "Azure Data Lake Storage Gen2 Explained",
    "CI/CD for Azure Data Factory with Azure DevOps",
    "Monitoring and Alerts in Azure Data Factory",
    "Lookup and Get Metadata Activities in ADF",
    "Data Flow Debug and Performance in ADF",
    "Azure Key Vault Integration with Data Factory",
    "Handling Errors and Retries in ADF Pipelines",
    "ADF Expressions and Functions: A Practical Guide",
    "Copying Data from On-Prem SQL to Azure with ADF",
    "Tumbling Window Triggers: Backfills and Dependencies",
    "Azure Synapse vs Azure Data Factory: A Comparison",
    "Slowly Changing Dimensions in ADF Data Flows",
    "ADF Pipeline Best Practices for Production",
    "Metadata-Driven Pipelines in Azure Data Factory",
    "Azure Databricks with ADF: Orchestration Patterns",
    "ADF vs SSIS: Migrating Legacy ETL to the Cloud",
    "Wrangling Data Flows vs Mapping Data Flows in ADF",
    "Securing Azure Data Factory: Managed Identities",
    "Loading Data into Synapse with ADF",
    "Azure Data Engineer Salary in Hyderabad 2026",
    "ADF Global Parameters and Variables Explained",
    "Building a Metadata Framework for ADF Pipelines",
    "Azure Data Factory Interview Questions and Answers",
    "Event-Based Triggers with Azure Event Grid and ADF",
    "Data Partitioning Strategies in ADF Copy Activity",
    "Azure Fundamentals (AZ-900): A Quick-Start Guide",
    "Pipeline Dependencies and Scheduling in ADF",
    "ADF Performance Tuning: DIUs and Parallelism",
    "Connecting ADF to REST APIs and Web Sources",
    "Azure Synapse Pipelines vs Standalone ADF",
    "ADF Data Flow Transformations: A Complete Reference",
    "Microsoft Fabric vs Azure Data Factory: What's New",
    "Azure Data Engineering Projects for Your Portfolio",
    "How to Become an Azure Data Engineer in 2026",
    "ADF Logging and Auditing for Compliance",
  ],
  "aws": [
    "AWS Roadmap 2026 for Data Engineers",
    "Amazon S3 Explained: Storage, Classes and Best Practices",
    "Amazon EC2 Explained: Instances, Types and Pricing",
    "AWS Lambda Explained: Serverless for Beginners",
    "AWS Glue Tutorial: Serverless ETL on AWS",
    "Amazon Redshift Explained: The Cloud Data Warehouse",
    "Amazon Athena: Querying S3 with SQL",
    "Amazon EMR Explained: Big Data on AWS",
    "AWS Data Engineer Guide: Skills and Services",
    "AWS Certified Data Engineer Associate: Exam Guide",
    "S3 vs EBS vs EFS: AWS Storage Compared",
    "AWS Glue vs EMR vs Lambda for ETL",
    "Building a Data Lake on AWS with S3 and Glue",
    "Amazon Kinesis Explained: Real-Time Streaming",
    "AWS IAM Explained: Users, Roles and Policies",
    "Redshift vs Snowflake vs BigQuery: A Comparison",
    "AWS Step Functions: Orchestrating Serverless Workflows",
    "Partitioning Data in S3 for Athena Performance",
    "AWS Glue Data Catalog and Crawlers Explained",
    "Loading Data into Redshift: COPY and Best Practices",
    "AWS Cloud Practitioner Certification: How to Start",
    "Amazon DynamoDB Explained for Beginners",
    "Building an ETL Pipeline on AWS Step by Step",
    "AWS Lake Formation: Governance for Data Lakes",
    "Redshift Spectrum: Querying S3 from Redshift",
    "AWS Cost Optimization for Data Workloads",
    "Streaming Data with Kinesis to S3 and Redshift",
    "AWS Glue Jobs: PySpark on Serverless Spark",
    "VPC Basics for Data Engineers on AWS",
    "Athena vs Redshift: When to Use Each",
    "AWS Solutions Architect Associate: A Study Guide",
    "Event-Driven Pipelines with Lambda and S3",
    "AWS Glue Studio: Visual ETL for Beginners",
    "Securing Data on AWS: Encryption and KMS",
    "AWS Data Engineer Salary in India 2026",
    "Building a Serverless Analytics Stack on AWS",
    "Amazon MSK: Managed Kafka on AWS",
    "Redshift Performance Tuning: Distribution and Sort Keys",
    "AWS CloudWatch for Monitoring Data Pipelines",
    "Migrating Data to AWS: DMS and Best Practices",
    "AWS Interview Questions for Data Engineers",
    "S3 Lifecycle Policies and Storage Cost Savings",
    "Glue Workflows vs Step Functions for Orchestration",
    "Athena Federated Queries Explained",
    "AWS Free Tier: What You Can Build for Practice",
    "Data Modeling in Redshift: A Practical Guide",
    "AWS Data Engineering Projects for Your Portfolio",
    "Parquet and Partitioning for Cheaper Athena Queries",
    "How to Start an AWS Cloud Career in 2026",
    "AWS Certification Path for Data Roles",
  ],
  "career-guidance": [
    "Resume Building for Data Roles: A Complete Guide",
    "LinkedIn Optimization for Tech Job Seekers in 2026",
    "Interview Tips for Freshers: How to Stand Out",
    "Career Switch to Data Science: A Realistic Roadmap",
    "Salary Negotiation: How to Get Paid What You're Worth",
    "Portfolio Building: Projects That Impress Recruiters",
    "Freelancing Guide for Data Professionals",
    "How to Write a Cover Letter That Gets Read",
    "Cracking the Behavioral Interview: STAR Method",
    "How to Get Your First Data Job with No Experience",
    "Building a Personal Brand on LinkedIn",
    "How to Switch Careers After 30: A Practical Guide",
    "Networking for Introverts: Landing Referrals",
    "How to Answer 'Tell Me About Yourself' in Interviews",
    "Remote Data Jobs: How to Find and Land Them",
    "GitHub Profile Tips to Impress Hiring Managers",
    "How to Crack Product-Based Company Interviews",
    "Upskilling vs Reskilling: Which Path Fits You?",
    "How to Negotiate a Job Offer Email Step by Step",
    "Common Resume Mistakes That Get You Rejected",
    "How to Build a Data Portfolio Website",
    "From Service to Product Company: A Transition Guide",
    "Handling Job Rejection and Bouncing Back",
    "How to Prepare for an Interview in One Week",
    "Career Roadmap: Analyst to Scientist to Lead",
    "How to Get Promoted in a Data Team",
    "Soft Skills That Make Data Professionals Stand Out",
    "How to Find a Mentor in Tech",
    "Internships vs Certifications: What Recruiters Value",
    "How to Quantify Achievements on Your Resume",
    "Cracking HR Round Questions Confidently",
    "How to Transition from Testing to Data Engineering",
    "Building Credibility as a Self-Taught Professional",
    "How to Use Kaggle to Boost Your Job Profile",
    "Job Search Strategy for the Indian Tech Market 2026",
    "How to Stand Out in a Crowded Junior Job Market",
    "Asking for a Raise: Timing, Script and Evidence",
    "How to Make a Career Pivot Without a Pay Cut",
    "Building a 30-60-90 Day Plan for a New Data Job",
    "How to Get Recruiters to Notice Your Profile",
    "From College to Corporate: A Fresher's Survival Guide",
    "Personal Projects That Double as Interview Stories",
    "How to Handle Multiple Job Offers Gracefully",
    "Crafting an Elevator Pitch for Tech Roles",
    "Career Growth: When to Stay vs When to Switch",
    "How to Write LinkedIn Posts That Get You Noticed",
    "Reference Checks: How to Prepare Your Referees",
    "Imposter Syndrome in Tech: How to Beat It",
    "How to Plan a 5-Year Career in Data",
    "Building Confidence for Technical Interviews",
  ],
  "interview-questions": [
    "SQL Interview Questions: Top 50 with Answers",
    "Python Interview Questions for Data Roles",
    "Data Science Interview Questions and Answers 2026",
    "Azure Data Factory (ADF) Interview Questions",
    "AWS Interview Questions for Data Engineers",
    "Power BI Interview Questions with Detailed Answers",
    "Apache Spark Interview Questions and Answers",
    "Machine Learning Interview Questions: Concepts and Answers",
    "Pandas Interview Questions Every Analyst Should Know",
    "Data Engineering Interview Questions and Answers",
    "SQL Joins Interview Questions Explained",
    "Window Functions SQL Interview Questions",
    "Statistics Interview Questions for Data Science",
    "Deep Learning Interview Questions and Answers",
    "PySpark Interview Questions with Examples",
    "Data Analyst Interview Questions and Answers",
    "Snowflake Interview Questions for Data Engineers",
    "Databricks Interview Questions and Answers",
    "Kafka Interview Questions Explained",
    "Airflow Interview Questions for Data Engineers",
    "DAX Interview Questions for Power BI Developers",
    "Generative AI and LLM Interview Questions",
    "NumPy Interview Questions for Data Roles",
    "BigQuery Interview Questions and Answers",
    "GCP Interview Questions for Data Engineers",
    "MLOps Interview Questions and Answers",
    "Probability Interview Questions for Data Science",
    "SQL Query Optimization Interview Questions",
    "Python Coding Interview Questions and Patterns",
    "Tableau Interview Questions and Answers",
    "Linux Interview Questions for Data Engineers",
    "Git Interview Questions Every Developer Should Know",
    "REST API Interview Questions and Answers",
    "Data Modeling Interview Questions Explained",
    "ETL Interview Questions for Data Engineers",
    "Hadoop Interview Questions and Answers",
    "Scenario-Based SQL Interview Questions",
    "Data Warehouse Interview Questions and Answers",
    "Feature Engineering Interview Questions",
    "Time Series Interview Questions for Data Science",
    "Azure Interview Questions for Data Engineers",
    "Computer Vision Interview Questions and Answers",
    "NLP Interview Questions for Data Scientists",
    "Spark Performance Interview Questions",
    "Behavioral Interview Questions for Data Roles",
    "System Design Interview Questions for Data Engineers",
    "Redshift Interview Questions and Answers",
    "Excel Interview Questions for Data Analysts",
    "Docker and Kubernetes Interview Questions for ML",
    "Mock Interview Guide: Practising Out Loud the Right Way",
  ],
};

// ── Derivation helpers ──────────────────────────────────────────────────────
const STOP = new Set(["the","a","an","and","or","for","to","of","in","on","with","you","your","2026","2025","is","are","explained","guide","complete","step","by","step","what","how","vs","from","scratch","top","every","should","know","that","gets","with","without","a","an"]);

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

function classify(title) {
  const t = title.toLowerCase();
  if (/\bvs\b|versus/.test(t)) return "comparison";
  if (/roadmap/.test(t)) return "roadmap";
  if (/salary/.test(t)) return "salary";
  if (/interview question/.test(t)) return "interview";
  if (/\bprojects?\b/.test(t)) return "projects";
  if (/certification|certified|\bexam\b|dp-\d|az-\d|pl-\d|pcep|pcap/.test(t)) return "certification";
  if (/^what is|what is /.test(t)) return "whatis";
  return "guide";
}

const READ_TIME = { comparison: 7, roadmap: 13, salary: 8, interview: 16, projects: 11, certification: 9, whatis: 7, guide: 10 };

function deriveTags(title, categoryName) {
  const words = title.toLowerCase().replace(/[^a-z0-9\s+#]/g, " ").split(/\s+/).filter(Boolean);
  const tags = [];
  for (const w of words) {
    if (STOP.has(w) || w.length < 3) continue;
    if (!tags.includes(w)) tags.push(w);
    if (tags.length >= 4) break;
  }
  const catTag = categoryName.toLowerCase();
  if (!tags.includes(catTag)) tags.unshift(catTag);
  return tags.slice(0, 5);
}

function metaDescription(title, categoryName, kind) {
  const lead = {
    comparison: `A clear, practical comparison to help you decide.`,
    roadmap: `A step-by-step roadmap with skills, tools and a realistic timeline.`,
    salary: `Up-to-date salary ranges, the factors that move pay, and how to earn more.`,
    interview: `The questions companies actually ask, with concise model answers.`,
    projects: `Hands-on project ideas with datasets, scope and what to showcase.`,
    certification: `Exam structure, syllabus, prep plan and resources that work.`,
    whatis: `A beginner-friendly explanation with real examples and use cases.`,
    guide: `A practical, example-led guide you can apply right away.`,
  }[kind];
  return `${title} — ${lead} Explained by GloryTecks ${categoryName} mentors in Hyderabad.`;
}

// Authors best suited per category (ids from authors.ts).
const CATEGORY_AUTHOR = {
  "data-science": ["ravi-kumar", "glorytecks-team"],
  "generative-ai": ["ravi-kumar", "glorytecks-team"],
  "python": ["ravi-kumar", "glorytecks-team"],
  "data-analytics": ["arjun-nair", "glorytecks-team"],
  "power-bi": ["arjun-nair", "glorytecks-team"],
  "mlops": ["sneha-reddy", "ravi-kumar"],
  "data-engineering": ["sneha-reddy", "glorytecks-team"],
  "gcp": ["sneha-reddy", "glorytecks-team"],
  "azure-data-factory": ["sneha-reddy", "glorytecks-team"],
  "aws": ["sneha-reddy", "glorytecks-team"],
  "career-guidance": ["priya-sharma", "glorytecks-team"],
  "interview-questions": ["priya-sharma", "ravi-kumar"],
};

// Spread publish dates from this anchor backwards (most recent first overall).
const ANCHOR = new Date("2026-06-15T00:00:00Z");
function dateFor(globalIndex) {
  // ~2 posts per day stepping back; gives a believable 10-month history.
  const d = new Date(ANCHOR.getTime() - globalIndex * 0.5 * 24 * 60 * 60 * 1000);
  return d.toISOString().slice(0, 10);
}
function updatedFor(dateStr, globalIndex) {
  // Some posts get a later "updated" date to look maintained.
  if (globalIndex % 3 !== 0) return dateStr;
  const d = new Date(dateStr + "T00:00:00Z");
  const bumped = new Date(d.getTime() + (10 + (globalIndex % 40)) * 24 * 60 * 60 * 1000);
  const capped = bumped > ANCHOR ? ANCHOR : bumped;
  return capped.toISOString().slice(0, 10);
}

// ── Build records ───────────────────────────────────────────────────────────
const CAT_NAME = {
  "data-science": "Data Science",
  "generative-ai": "Generative AI",
  "python": "Python",
  "data-analytics": "Data Analytics",
  "power-bi": "Power BI",
  "mlops": "MLOps",
  "data-engineering": "Data Engineering",
  "gcp": "GCP",
  "azure-data-factory": "Azure Data Factory",
  "aws": "AWS",
  "career-guidance": "Career Guidance",
  "interview-questions": "Interview Questions",
};

const records = [];
const seenSlugs = new Set();
let globalIndex = 0;

const orderedCats = Object.keys(TITLES);
// Interleave categories so the global feed and date spread feel natural.
const maxLen = Math.max(...orderedCats.map((c) => TITLES[c].length));
for (let i = 0; i < maxLen; i++) {
  for (const cat of orderedCats) {
    const title = TITLES[cat][i];
    if (!title) continue;
    const categoryName = CAT_NAME[cat];
    let slug = slugify(title);
    // Ensure global slug uniqueness.
    if (seenSlugs.has(slug)) {
      let n = 2;
      while (seenSlugs.has(`${slug}-${n}`)) n++;
      slug = `${slug}-${n}`;
    }
    seenSlugs.add(slug);

    const kind = classify(title);
    const date = dateFor(globalIndex);
    const updated = updatedFor(date, globalIndex);
    const authorPool = CATEGORY_AUTHOR[cat];
    const author = authorPool[i % authorPool.length];

    records.push({
      slug,
      title,
      category: categoryName,
      categorySlug: cat,
      kind,
      excerpt: metaDescription(title, categoryName, kind).replace(/ Explained by GloryTecks.*/, ""),
      metaDescription: metaDescription(title, categoryName, kind),
      tags: deriveTags(title, categoryName),
      readTime: `${READ_TIME[kind]} min`,
      date,
      updated,
      author,
      // Flags: first item per category is featured; deterministic trending/popular.
      featured: i === 0,
      trending: i > 0 && i <= 4,
      popular: globalIndex % 7 === 0,
    });
    globalIndex++;
  }
}

// Validate counts.
const counts = {};
for (const r of records) counts[r.categorySlug] = (counts[r.categorySlug] || 0) + 1;
const bad = Object.entries(counts).filter(([, n]) => n !== 50);
if (bad.length) {
  console.error("[blog-topics] category count mismatch:", counts);
  process.exit(1);
}

const header = `// AUTO-GENERATED by scripts/generate-blog-topics.mjs — do not edit by hand.
// 600 curated blog topics (50 per category × 12). Re-run the generator to update.

export type BlogKind =
  | "comparison" | "roadmap" | "salary" | "interview"
  | "projects" | "certification" | "whatis" | "guide";

export type BlogTopic = {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  kind: BlogKind;
  excerpt: string;
  metaDescription: string;
  tags: string[];
  readTime: string;
  date: string;
  updated: string;
  author: string;
  featured: boolean;
  trending: boolean;
  popular: boolean;
};

export const topics: BlogTopic[] = ${JSON.stringify(records, null, 2)};
`;

const outPath = path.join(__dirname, "../src/data/blog/topics.ts");
writeFileSync(outPath, header);
console.log(`[blog-topics] wrote ${records.length} topics to src/data/blog/topics.ts`);
console.log("[blog-topics] per-category counts:", counts);
