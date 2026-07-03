# MoodPilot AI — Dockerized Moodboard & Brand Kit Generator

MoodPilot AI is a modern, premium web application designed for branding agencies, design consultants, and digital creators. It automates the creation of visual moodboards, cohesive color palettes, typography styling systems, structural layouts, and comprehensive project proposals.

## 🚀 Key Features

- **Dashboard Panel**: Check active counts of moodboards, generated project briefs, and review recent works at a glance.
- **Brand Kit Builder**: Provide target audience, core business nature, style aesthetic, and preferred tones to instantly establish a design theme.
- **Client Brief & Proposal Generator**: Instantly convert brand identity assets into formal project briefs with features, timelines, and proposal copies.
- **Premium Glassmorphism Design**: High-end user interface incorporating responsive sidebars, dark glass cards, soft glow boundaries, and micro-interactions.
- **Robust Docker Orchestration**: Seamless containerization linking React (Vite), Express, and PostgreSQL under Docker Compose.

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router v6, Axios
- **Backend**: Node.js, Express.js, PostgreSQL (pg driver), JWT Authentication, bcryptjs
- **DevOps**: Docker, Docker Compose, Volume Persistence, Health checks

---

## ⚙️ Quick Start

Ensure you have [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed on your machine.

### Run the entire stack in one command:
```bash
docker compose up --build
```

- **Frontend Application**: [http://localhost:3000](http://localhost:3000)
- **Backend REST API**: [http://localhost:5000](http://localhost:5000)
- **Database (PostgreSQL)**: Internal container network on port `5432`

---

## 📂 Project Architecture

```text
MoodPilot/
├── docker-compose.yml
├── .gitignore
├── README.md
├── backend/                  # Node.js API Service
│   ├── Dockerfile
│   ├── server.js
│   ├── config/               # DB client with retries
│   ├── controllers/          # Endpoint Logic
│   ├── routes/               # API endpoints
│   └── utils/                # Template generation logic
└── frontend/                 # React client SPA
    ├── Dockerfile
    ├── index.html
    └── src/                  # React Components & Pages
```

---

## 🌐 Network & Connection Flow

Docker links our services under a shared bridge network:
1. **Host Browser**: Resolves `localhost:3000` to access the React container and `localhost:5000` to execute API commands.
2. **Backend to DB**: The Node.js application utilizes the Docker container name `db` as the hostname (`DB_HOST=db`) to connect to the PostgreSQL service securely within the virtual private network.
3. **Database Volume**: A Docker named volume (`postgres_data`) maps PostgreSQL database directories inside the container to your host machine's Docker storage, preserving your user authentication and brand assets across restarts.
