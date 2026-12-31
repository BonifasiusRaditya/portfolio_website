import transporterImg from "../assets/Transporter.jpeg";
import rentalImg from "../assets/RentalManagement.jpeg";
import tekkenImg from "../assets/TekkenKeyboard.jpeg";

export type ProjectCategory = "software" | "hardware";

export interface Project {
  title: string;
  category: ProjectCategory;
  tags: string[];
  items: string[];
  image?: string;
  icon: string;
}

export const softwareSkills = [
  "LLM & RAG",
  "Multi-agent Systems",
  "n8n Automation",
  "FastAPI",
  "React",
  "Node.js",
  "Dockerized",
  "TypeScript",
  "AI Integration",
  "Web Scraping",
  "Database Management",
  "Virtual Machine",
];

export const hardwareSkills = [
  "ESP32",
  "Arduino",
  "Network Protocols",
  "IoT Communication",
  "AI Integration",
];

export const allProjects: Project[] = [
  // ── AI & LLM Projects (from CV) ──
  {
    title: "TrendForge: AI Content Creation Agent",
    category: "software",
    icon: "auto_awesome",
    tags: ["Tencent WorkBuddy", "FastAPI", "MCP", "Multi-agent", "JSON Schema"],
    items: [
      "Designed a Planner, Writer, and Reviewer workflow using Tencent WorkBuddy, integrated with FastAPI through MCP to generate video scripts, social captions, and marketplace listings from product briefs.",
      "Engineered structured prompts and JSON schema validation to verify source citations and check drafts for unsupported claims, brand tone, and advertising rules.",
      "Implemented and tested a revision loop that returns rejected drafts to the Writer, escalates unresolved issues after three rounds, and records agent decisions and revisions for audit.",
    ],
  },
  {
    title: "LLM for AI-RAN (Intent Based Network)",
    category: "software",
    icon: "cell_tower",
    tags: ["vLLM", "NVIDIA DGX", "Hybrid RAG", "pgvector", "Neo4j"],
    items: [
      "Deployed and benchmarked open LLMs (Gemma, Nemotron) via vLLM on NVIDIA DGX, building a multi-agent framework for intent-to-configuration translation.",
      "Built a dual-storage LTM and Hybrid RAG pipeline using pgvector and Neo4j, boosting intent translation accuracy from 22.5% to 94.8%.",
      "Formulated telecom domain datasets and automated evaluation pipelines to benchmark LLM reasoning against real-time telemetry data with <1.0% MAPE.",
    ],
  },
  {
    title: "AI-Powered Financial Document Automation (Finicore)",
    category: "software",
    icon: "receipt_long",
    tags: ["n8n", "Ollama", "OpenAI", "SharePoint", "Automation"],
    items: [
      "Designed an end-to-end low-code automation workflow using n8n to classify incoming financial documents (invoices vs bank statements) with an Ollama LLM and route them automatically to Microsoft SharePoint.",
      "Built an AI confidence scoring pipeline for invoices, using transaction and vendor history combined with an OpenAI LLM to determine Chart of Accounts (COA) classification.",
      "Applied workflow orchestration and business logic design principles that are directly transferable to enterprise automation platforms like Copilot Studio and Power Automate.",
    ],
  },
  {
    title: "AI Assignment Checking Bot",
    category: "software",
    icon: "grading",
    tags: ["LangChain", "Local LLMs", "Guardrails", "Evaluation"],
    items: [
      "Built an LLM evaluation pipeline using LangChain and local LLMs to parse and assess multi-format submissions with token-budgeted context sampling.",
      "Implemented dynamic rubric ingestion and evidence-grounding guardrails to eliminate hallucinations, delivering objective, code-verified feedback across calibrated 0–100 score distributions.",
    ],
  },

  // ── Hardware Projects ──
  {
    title: "Transporter Robot with IoT Monitoring System",
    category: "hardware",
    image: transporterImg,
    icon: "precision_manufacturing",
    tags: ["ESP-CAM", "ESP32", "HTTP & MQTT", "Machine Learning"],
    items: [
      "Building a transporter from scratch using an ESP-CAM as a camera sensor and an ESP32 as the robot's control center.",
      "Building a website controller using the HTTP and MQTT protocols for wireless network communication between the robot and the controller.",
      "Creating an AI system on the ESP-CAM to identify the type of waste (plastic bottles) being thrown away using machine learning.",
    ],
  },
  {
    title: "Management Rental Playstation",
    category: "hardware",
    image: rentalImg,
    icon: "sports_esports",
    tags: ["IoT Broker", "MQTT", "Cloud Sync", "Hardware API"],
    items: [
      "Architected an MQTT-based messaging system for efficient data exchange between IoT devices and web APIs via a central broker.",
      "Optimized network frequency and device communication to ensure maximum stability for high-traffic rental management.",
      "Integrated hardware-to-cloud synchronization to monitor device status and rental duration in real-time.",
    ],
  },
  {
    title: "Keyboard Tekken Modding with Arduino",
    category: "hardware",
    image: tekkenImg,
    icon: "keyboard",
    tags: ["Arduino Pro Micro", "Custom Wiring", "Key Mapping", "Macros"],
    items: [
      "Creating a dedicated keyboard for playing Tekken using an Arduino Pro Micro as the main chip.",
      "Assembling simple wiring for each switch and button component with soldering irons to ensure reliable input detection and responsiveness.",
      "Implementing custom key mapping and macros to enhance gameplay experience and efficiency.",
    ],
  },
  {
    title: "Anti-cheat Tracking & Location Attendance System (ATLAS)",
    category: "hardware",
    icon: "sensors",
    tags: ["ESP32", "MQTT", "Bluetooth", "Student ID", "Dashboard"],
    items: [
      "Building a communication system between ESPs using MQTT for fast, real-time data transfer and attendance data integrity using student ID card scanning and Bluetooth connectivity between student devices.",
      "Creating a simple database to store student ID numbers and ID cards.",
      "Building a dashboard monitoring system to track student activity in class (duration, number of students, attendance percentage).",
    ],
  },

  // ── Software Projects ──
  {
    title: "Web Scraping for Job Listing in Lintas Kode",
    category: "software",
    icon: "travel_explore",
    tags: ["Web Scraping", "LinkedIn", "AI Data Maintenance", "Automation"],
    items: [
      "Developed an automated web scraping tool to aggregate remote job listings from LinkedIn worldwide, enhancing job searching efficiency.",
      "AI based job listing data maintenance to ensure it meets the expected criteria before entering the production website.",
    ],
  },
  {
    title: "Website Ranking Evaluation Mining using AI Engine",
    category: "software",
    icon: "analytics",
    tags: ["AI Engine", "Data Mining", "Database", "Frontend"],
    items: [
      "Developed an AI driven ranking system to evaluate and analyze questionnaire data from mining companies regarding operational quality.",
      "Architected a robust backend database and integrated it with a dynamic frontend for streamlined data visualization and reporting.",
      "Optimized the evaluation process by applying automated data mining techniques to assess company performance metrics.",
    ],
  },
  {
    title: "WA-bot Chatbot (Dockerized Container)",
    category: "software",
    icon: "smart_toy",
    tags: ["Docker", "TypeScript", "Linux Server", "Authentication"],
    items: [
      "Developed a secure and scalable authentication system using TypeScript to manage automated bot login and logout processes.",
      "Containerized application environments using Docker to ensure seamless and consistent deployment across Linux production servers.",
      "Maintained high system availability and performance through proactive Linux server monitoring and resource optimization.",
    ],
  },
  {
    title: "Website MAKNA for Meaning of Indonesian culture",
    category: "software",
    icon: "palette",
    tags: ["Interactive Web", "Arduino QR Code", "AI Chatbot", "Culture"],
    items: [
      "Developed an interactive website platform to preserve and display Indonesian cultural heritage through immersive digital content.",
      "Integrated a QR Code hardware (Arduino) system with the web interface to provide seamless access to localized cultural information.",
      "Implemented an AI-powered chatbot to deliver real-time, automated cultural explanations and enhance user engagement.",
    ],
  },
  {
    title: "John Garage workshop Website",
    category: "software",
    icon: "car_repair",
    tags: ["TypeScript", "Payment Order", "Optimization", "Debugging"],
    items: [
      "Debugged and optimized the John Garage website to resolve functional issues and enhance overall system stability using TypeScript.",
      "Developed a dynamic payment order interface, ensuring a seamless and secure transaction experience for users.",
    ],
  },
];
