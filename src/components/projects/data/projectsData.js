import MerchFlowIcon from "../assets/merchflow-api.webp";
import NikkybellCafeIcon from "../assets/nikkybellcafe-inventory.webp";
import QuickTillIcon from "../assets/quicktill-bluegreen.webp";

export const projects = [
  {
    id: "nikkybellcafe-inventory",
    title: "NikkybellCafe",
    subtitle: "Café Inventory & Sales Platform",
    category: "Full-stack",
    label: "PRODUCTION",
    image: NikkybellCafeIcon,
    repo: "https://github.com/harper71/inventory-app",
    description:
      "Full-stack inventory, sales and finance system built to run my own café. Staff log in to track stock, record daily sales and manage the menu, while admins get finance dashboards and automated weekly and monthly PDF reports sent by email and WhatsApp.",
    tools: [
      "JavaScript",
      "React",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
    ],
    stack: {
      frontend: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Framer Motion",
        "React Router",
        "Axios",
      ],
      backend: [
        "Node.js",
        "Express",
        "JWT",
        "Passport",
        "Zod",
        "node-cron",
        "Pino",
      ],
      database: ["MongoDB", "Mongoose"],
      automation: ["PDFKit", "Nodemailer", "Baileys (WhatsApp)"],
      devops: ["Docker", "Docker Compose", "GitHub Actions", "GHCR", "Vercel"],
    },
  },
  {
    id: "merchflow-api",
    title: "MerchFlow",
    subtitle: "E-commerce REST API",
    category: "Backend",
    label: "OPEN SOURCE",
    image: MerchFlowIcon,
    repo: "https://github.com/mahmoud9797/Graduation_project",
    description:
      "E-commerce API platform for managing users, product catalogs, categories, reviews, carts and orders. Supports JWT, Basic and Cookie authentication, filtering by category, and auto-generated Swagger and ReDoc documentation.",
    tools: ["Python", "Django", "MySQL", "OpenAPI", "Git", "GitHub"],
    stack: {
      backend: [
        "Python",
        "Django",
        "Django REST Framework",
        "django-filter",
        "django-cors-headers",
        "Pillow",
      ],
      database: ["MySQL"],
      auth: ["SimpleJWT", "Basic Auth", "Cookie Auth"],
      docs: ["drf-spectacular", "OpenAPI", "Swagger", "ReDoc"],
      tooling: ["Git", "GitHub"],
    },
  },
  {
    id: "quicktill-bluegreen",
    title: "QuickTill",
    subtitle: "Zero-Downtime Blue-Green Deployment",
    category: "DevOps",
    label: "CAPSTONE",
    image: QuickTillIcon,
    repo: "https://github.com/harper71/quicktill",
    description:
      "Checkout service deployed to Azure App Service with a blue-green strategy. A GitHub Actions pipeline builds a Docker image, deploys to a staging slot, gates on a real database health check, swaps to production, then smoke-tests for 60 seconds and rolls back automatically on failure.",
    tools: ["Node.js", "Express", "MongoDB", "Docker", "Azure", "Bash"],
    stack: {
      app: ["Node.js", "Express", "MongoDB", "Mongoose"],
      containers: ["Docker", "Docker Compose", "GHCR"],
      cicd: ["GitHub Actions", "Health-check gate", "Auto-rollback"],
      cloud: ["Azure App Service", "Azure CLI", "Deployment Slots"],
      scripting: ["Bash"],
    },
  },
];
