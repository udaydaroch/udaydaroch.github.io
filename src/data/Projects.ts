import gardenersGrove from "../assets/gardeners-grove.png";
import scrumboard from "../assets/scrumboard.png";
import cycleways from "../assets/cycleways.png";
import petitions from "../assets/petitions.png";
import autoencoder from "../assets/autoencoder.png";
import nft from "../assets/nft.png";
import ucisa from "../assets/ucisa.png";
import csseChatbot from "../assets/csse-chatbot.png";
import speedWash from "../assets/SpeedWash.png";
import mimiPrism from "../assets/prism.png";
import KiwiSpend from "../assets/KiwiSpend.png";
import tableTap from "../assets/tabletap.png";
import rateLimit from "../assets/ratelimit.png";
import chores from "../assets/chores.png";
import machineLearner from "../assets/machinelearner.png";
import hypothesisExplorer from "../assets/hypothesis-explorer.png";

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  /** Separate repos (e.g. frontend/backend), each shown as its own button */
  repos?: { label: string; url: string }[];
  uni?: boolean;
  image?: string;
  /** Concrete problems this project solved, shown on the card */
  solved?: string[];
}

export const projects: Project[] = [
  {
    id: 15,
    title: "Hypothesis Explorer",
    description:
      "An interactive visualiser for the fundamentals of machine learning, built around one idea: learning is choosing a function. Three labs cover linear regression, decision trees and generalisation, so you can change a parameter and see what the maths does straight away.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "SVG / Canvas",
      "KaTeX",
      "Vitest",
    ],
    image: hypothesisExplorer,
    solved: [
      "Makes gradient descent visible: the fitted line and its path across the loss surface move together, including when the learning rate is too high and it diverges",
      "Replays decision tree construction split by split, showing the impurity reduction for every candidate threshold",
      "Shows overfitting as it happens, with training and test error plotted against model complexity",
      "Every algorithm is written from scratch with no ML libraries, with unit tests checking the maths",
    ],
    github: "https://github.com/udaydaroch/MachineLearning",
    link: "https://hypothesis-explorer.vercel.app/",
  },
  {
    id: 14,
    title: "Machine Learner",
    description:
      "A genetic algorithm that learns live, attempt by attempt, to hit a six in cricket, sink a basketball shot and throw a bullseye in darts. Each attempt is a set of genes run through a physics simulation and scored on how close it came. The best attempts are bred with tournament selection, crossover and Gaussian mutation, and about half are \"coached\" by a sport-specific strategy that nudges the genes based on what went wrong last time.",
    tech: [
      "JavaScript",
      "Genetic Algorithms",
      "Canvas 2D",
      "3D Rendering",
      "Physics Simulation",
      "Vercel",
    ],
    image: machineLearner,
    solved: [
      "Shows how a GA actually learns: a live learning curve, a shot map and every gene's value, attempt by attempt",
      "Balances exploring with fine-tuning automatically, using an adaptive mutation size and immigrants when it gets stuck",
      "Re-scores the whole population when you change the conditions, so it adapts instead of starting over",
      "Custom perspective 3D renderer and physics engine built on Canvas 2D, with no libraries or build step",
    ],
    github: "https://github.com/udaydaroch/machinelearner",
    link: "https://machinelearner.vercel.app/",
  },
  {
    id: 12,
    title: "Rate Limit Lab",
    description:
      "A rate-limited banking API for a pretend bank (fake money). Developers get an API key to check balances, move money and pay people, with four rate limiting algorithms each guarding the part of the bank it suits best. A live dashboard gives each algorithm its own meter, and every request shows up as allowed, queued or blocked.",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Lua",
      "Vercel",
      "REST API",
    ],
    image: rateLimit,
    solved: [
      "Matched each limiter to its job: token bucket (burst of 10, refills 2/s) for app requests, leaky bucket sending payroll at a steady 1/s, fixed window for the 1,000/day billing quota",
      "Sliding window caps transfers at 5 per account per 60 seconds, so a hacked account can't be drained and there's no reset moment to game",
      "Limits hold across every server instance: each algorithm is a Strategy class running as an atomic Redis Lua script",
      "Idempotency keys so a retried transfer never pays twice, plus hashed API keys, usage metering and cursor pagination",
    ],
    github: "https://github.com/udaydaroch/rateLimitProject",
    link: "https://rate-limit-project.vercel.app/dashboard",
  },
  {
    id: 13,
    title: "Home Chores",
    description:
      "A household chore tracker for up to four housemates. Add chores with repeat schedules, browse any day, tick them off and see who did what, with push notifications when chores are added or completed. Installable as a mobile PWA.",
    tech: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL",
      "NeonDB",
      "JWT",
      "Web Push",
      "PWA",
      "Vercel",
    ],
    image: chores,
    solved: [
      "Repeat options (just today, every day or specific weekdays) so recurring chores don't have to be re-added",
      "Push notifications tell housemates the moment a chore is added or completed",
      "Household size capped at 4 accounts, enforced by the backend rather than the UI",
    ],
    repos: [
      { label: "Frontend", url: "https://github.com/udaydaroch/chores-frontend" },
      { label: "Backend", url: "https://github.com/udaydaroch/chores-backend" },
    ],
    link: "https://chores-frontend.vercel.app",
  },
  {
    id: 0,
    title: "KiwiSpend",
    description:
      "A personal weekly expense tracker PWA with multi-account support, Neon PostgreSQL backend, and weekly summary reports in PDF and CSV. Built with a Node.js serverless API on Vercel, JWT auth, and installable on iPhone via Safari.",
    tech: [
      "Node.js",
      "PostgreSQL",
      "NeonDB",
      "Vercel",
      "JWT",
      "PWA",
      "PDF Generation",
      "REST API",
    ],
    image: KiwiSpend,
    solved: [
      "Shows at a glance how much of this week's income is already spent, with a bar that turns amber at 70% and red at 90%",
      "Warns you before you blow the budget: alerts at 70%, 90% and over budget, plus push notifications to your phone",
      "Breaks spending down by category, so it's obvious where the money actually goes each week",
      "Weekly PDF and CSV reports plus an 8-week overview, so you can compare weeks without a spreadsheet",
    ],
    repos: [
      { label: "Frontend", url: "https://github.com/udaydaroch/kiwispend-frontend" },
      { label: "Backend", url: "https://github.com/udaydaroch/kiwispend-backend" },
    ],
    link: "https://kiwispend-frontend.vercel.app",
  },
  {
    id: 1,
    title: "Mini Prism",
    description:
      "Cloud-native Point of Sale and inventory system built on AWS EKS. Three Spring Boot microservices (auth, inventory, POS) each with their own PostgreSQL database, a React frontend proxied via Nginx, JWT auth, and zero-downtime rolling deployments on Kubernetes.",
    tech: [
      "Java",
      "Spring Boot",
      "React",
      "PostgreSQL",
      "Flyway",
      "Docker",
      "Kubernetes",
      "AWS EKS",
      "AWS ECR",
      "AWS RDS",
      "Terraform",
      "GitHub Actions",
      "Nginx",
      "JWT",
    ],
    image: mimiPrism,
    solved: [
      "Split auth, inventory and POS into separate services, each with its own database, so one can be updated without taking the others down",
      "Handled NZ GST and role-based access (JWT) at checkout",
      "Turned AWS setup (EKS, RDS, ECR) into repeatable Terraform code with automatic deploys from GitHub Actions",
    ],
  },
  {
    id: 2,
    title: "Speedwash",
    description:
      "Full-stack SaaS car wash platform for a private client in India with customer booking, admin dashboard, and CMS content editing. Deployed on Azure Container Apps via Docker and GitLab CI/CD.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Sequelize",
      "Docker",
      "Azure Container Apps",
      "Azure Container Registry",
      "GitLab CI/CD",
      "JWT",
      "Nginx",
      "Zustand",
    ],
    image: speedWash,
    solved: [
      "Gave a private client in India one platform to take bookings, manage appointments and edit site content without a developer",
      "Locked admin tools behind JWT auth and role-based access",
      "Owned the whole lifecycle and automated delivery: Docker images deployed to Azure Container Apps via GitLab CI/CD",
    ],
  },
  {
    id: 11,
    title: "TableTap",
    description:
      "Ordering software for restaurants: waiters take orders on their phones and the kitchen sees them instantly. Runs inside the restaurant so it works without internet, with kitchen station routing, network printers, stock tracking, bill splitting and a drag-and-drop floor plan designer with undo/redo.",
    tech: [
      "Java 21",
      "Spring Boot 3",
      "React",
      "Vite",
      "PostgreSQL",
      "Docker",
      "Stripe",
      "Azure Container Apps",
      "AWS App Runner",
    ],
    image: tableTap,
    solved: [
      "Wi-Fi drops no longer lose orders: an on-device queue holds them and unique IDs stop duplicates when the connection comes back",
      "Dishes switch off automatically when ingredients run out, so staff can't sell what the kitchen can't make",
      "Each order goes to the right kitchen station's screen",
      "Split bills paid through Stripe Connect, with multiple restaurants and roles on one platform",
    ],
    github: "https://github.com/udaydaroch/tabletap",
  },
  {
    id: 3,
    title: "Image Autoencoder",
    description:
      "Deep learning autoencoder that reconstructs denoised images using convolutional and transpose convolutional layers.",
    tech: ["Python", "TensorFlow", "Keras", "NumPy", "Matplotlib"],
    uni: true,
    image: autoencoder,
    github: "https://github.com/udaydaroch/DeepLearning",
  },
  {
    id: 4,
    title: "CSSE Department Chatbot",
    description:
      "Final-year project building a full-stack chatbot for the CSSE department using a RAG pipeline with open-source Ollama models and BGE-M3 embeddings, including BERTScore-based evaluation and a user study.",
    tech: [
      "Python",
      "Flask",
      "LangChain",
      "Ollama",
      "BGE-M3",
      "ChromaDB",
      "Sqlite",
      "BERTScore",
      "HuggingFace",
      "ChatGPT",
    ],
    uni: true,
    image: csseChatbot,
    solved: [
      "Students had to dig through scattered department pages, so I built a BFS scraper to collect them into one searchable source",
      "Kept answers grounded: BGE-M3 embeddings retrieve the most relevant content before Llama 3 replies, which cuts made-up answers",
      "Measured answer quality instead of guessing: BERTScore against a reference test set, manual review and a formal user study",
    ],
  },
  {
    id: 5,
    title: "NFT Marketplace",
    description:
      "Smart contract enabling listing, purchasing, and managing NFTs with public/private metadata on Secret Network.",
    tech: ["Rust", "Secret Network", "Blockchain", "react", "Vite", "node.js", "docker", "rustc"],
    uni: true,
    image: nft,
    github: "https://github.com/udaydaroch/NFT-marketplace",
  },
  {
    id: 6,
    title: "Scrumboard System",
    description:
      "Kanban-style Scrumboard tool with task assignment, roles, sub-tasks, drag-and-drop boards, and progress tracking.",
    tech: ["React", "Node.js", "Express", "NeonDB", "Drag & Drop"],
    uni: true,
    image: scrumboard,
    github: "https://github.com/udaydaroch/ScrumboardProject",
    link: "https://scrumboard-project.vercel.app/login",
  },
  {
    id: 7,
    title: "Gardeners Grove",
    description:
      "Social gardening platform enabling users to manage gardens, share content, add plants, follow, and explore public gardens.",
    tech: ["Spring Boot", "Thymeleaf", "SQL"],
    uni: true,
    image: gardenersGrove,
    github: "",
  },
  {
    id: 8,
    title: "Cycleways",
    description:
      "A mapping application built with JavaFX and geospatial APIs to visualize crash data, cluster markers, and explore cycle routes.",
    tech: ["JavaFX", "SQLite", "Leaflet", "GraphHopper API", "OpenStreetMap"],
    uni: true,
    image: cycleways,
    github: "https://github.com/udaydaroch/Cycleways",
  },
  {
    id: 9,
    title: "Petitions App",
    description:
      "A full SPA supporting petition creation, user accounts, login, supporting petitions, and more. Fully API-driven backend.",
    tech: ["React", "TypeScript", "Node.js", "Express", "SQL", "MUI"],
    uni: true,
    image: petitions,
  },
  {
    id: 10,
    title: "UCISA",
    description:
      "A simple SPA for browsing UCISA representatives, built with React and TypeScript.",
    tech: ["Rust", "Secret Network", "Blockchain"],
    uni: true,
    image: ucisa,
    github: "https://github.com/udaydaroch/UCISAgallary",
    link: "https://ucis-agallary.vercel.app/#",
  },
];