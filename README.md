# 🚀 DevOps Advanced Learning

A hands-on project exploring DevOps concepts by taking a MERN stack application from local development towards containerization, application monitoring and deployment.

## 🎯 Project Objectives

- Understand Docker and containerization.
- Manage multiple services using Docker Compose.
- Integrate application monitoring using Sublyzer.
- Expose local applications through secure HTTPS tunnels.
- Explore infrastructure automation and deployment.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| Node.js + Express | Backend |
| MongoDB | Database |
| Docker | Containerization |
| Docker Compose | Multi-container management |
| ngrok | Public HTTPS tunneling |
| Sublyzer | Application monitoring |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
devops-advance-learning/
│
├── app/
│   ├── web/
│   │   ├── public/
│   │   │   └── sdks/
│   │   │       └── sublyzer.js
│   │   ├── index.html
│   │   ├── vite.config.js
│   │   └── .gitignore
│   │
│   └── [backend files]
│
├── docker-compose.yml
├── Dockerfiles
└── README.md
```

*Note: Adjust the structure above to match the actual repository.*

## 🐳 1. Docker & Docker Compose

Initially, the MERN application was configured to run using Docker.

**What I did:**
- Created Docker configurations.
- Containerized frontend and backend services.
- Configured MongoDB.
- Used Docker Compose to manage multiple containers.

**Run the application:**

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

Stop containers:

```bash
docker compose down
```

## 📊 2. Application Monitoring with Sublyzer

The next step was exploring how application monitoring works.

I integrated the Sublyzer SDK into the frontend to monitor application events and performance.

**Integration process:**

1. Created a Sublyzer application.
2. Added the Sublyzer SDK to the frontend.
3. Configured the integration code and application details.
4. Integrated the SDK through `index.html`.
5. Verified monitoring data through the Sublyzer dashboard.

## 🌐 3. Exposing Localhost Using ngrok

Initially, Sublyzer couldn't properly access my local frontend running on:

```text
http://localhost:5173
```

I first experimented with WebhookRelay, but the expected reports weren't appearing.

I then explored ngrok.

**Steps followed:**

1. Started the local application.
2. Configured ngrok to expose the frontend.
3. Generated a public HTTPS URL.
4. Configured Vite's allowed hosts.
5. Used the public URL to access the application.
6. Verified that monitoring data appeared in Sublyzer.

Example:

```bash
ngrok http 5173
```

*Note: Use your actual frontend port if it differs.*

## ⚙️ 4. Vite Configuration

Since ngrok generates a different public hostname, Vite needs to allow that hostname.

The allowed-host configuration was updated in:

```text
app/web/vite.config.js
```

This allowed the frontend to be accessed through the ngrok URL.

## 🔐 5. Environment Variables

Local environment configuration should not be committed to GitHub.

- Store local configuration in `.env`.
- Add `.env` to `.gitignore`.
- Keep an `.env.example` containing placeholder values.

**Important:** Vite variables prefixed with `VITE_` are exposed to the browser. Never store genuine private secrets in frontend environment variables.

## 🔄 Git Workflow

This project uses feature branches to organize development.

Example:

```bash
# Create a feature branch
git checkout -b feature/sublyzer-monitoring

# Stage changes
git add .

# Commit changes
git commit -m "feat: integrate Sublyzer monitoring"

# Push branch
git push -u origin feature/sublyzer-monitoring
```

Then create a Pull Request on GitHub and merge it into `main` after reviewing the changes.

## 🏗️ Architecture

The application consists of:

- React + Vite frontend
- Node.js + Express backend
- MongoDB database
- Docker and Docker Compose for containerization
- ngrok for public HTTPS access
- Sublyzer SDK for application monitoring

See the architecture diagram included with the project for the overall workflow.

## 🚧 Future Improvements

The project will gradually explore:

- [ ] Terraform – Infrastructure provisioning
- [ ] Ansible – Configuration management
- [ ] VPS – Remote server deployment
- [ ] Caddy – Reverse proxy and HTTPS
- [ ] GitHub Actions – CI/CD automation
- [ ] Advanced monitoring and logging

## 📌 Learning Approach

This is a practical learning project. Each new technology is introduced through experimentation, implementation and troubleshooting rather than just theoretical learning.

## 🔗 Repository

GitHub: https://github.com/jhabineet/devops-advance-learning

---

⭐ Learning by building, breaking, fixing and improving!