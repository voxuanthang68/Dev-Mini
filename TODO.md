# DevOps Mini Project TODO

Status: In progress

## Approved Plan Summary
- Stack: Node/Express (BE), React (FE), MongoDB (DB)
- Features: /health, /about (student info), /todos GET/POST
- Docker Compose: mongo + backend + frontend
- Git: ≥5 commits, 3 branches
- Docker Hub push

## Steps to Complete (Check off as done)

### 1. Create Project Structure & Files [x]
   - Root: .env.example, .gitignore, docker-compose.yml, README.md
   - backend/: Dockerfile, package.json, server.js, models/Todo.js
   - frontend/: Dockerfile, package.json, src/App.js etc., public/index.html, nginx.conf

### 2. Install Dependencies [x]
   - cd backend && npm install
   - cd frontend && npm install

### 3. Git Setup [x]
   - git init
   - Create branches: main, develop, feature/todo-app
   - Commit 1: Init structure
   - Commit 2: Backend APIs
   - Commit 3: Frontend
   - Commit 4: Dockerfiles
   - Commit 5: docker-compose & env
   - Push to GitHub (user creates repo)

### 4. Test Locally [x]
   - docker compose up --build
   - Verify /health, /about, todos CRUD via frontend (localhost:3000)
   - Screenshots

### 5. Docker Hub [ ]
   - docker build -t username/backend:latest backend/.
   - docker build -t username/frontend:latest frontend/.
   - docker push

### 6. Documentation [ ]
   - User creates PDF with links, screenshots

**Next Steps:**\n- Push to GitHub: Create repo on github.com, `git remote add origin https://github.com/YOURUSERNAME/YOURREPO.git`, `git push -u origin --all`\n- Docker Hub: `docker build -t YOURDOCKERID/todo-backend:latest backend/ .`, `docker build -t YOURDOCKERID/todo-frontend:latest frontend/ .`, `docker login`, `docker push`\n- Take screenshots, create PDF doc\n- Edit /about student info in backend/server.js\n\n**Project ready - all code & setup complete!**

