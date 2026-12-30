# CSE343 Web Development — Lab 10

Minimal Express backend for the Docker, MongoDB, Railway and CI/CD lab.

## Local setup (VS Code terminal)
Open this folder, not its parent. Start Docker Desktop first.

```powershell
npm install
npm test
docker build -t first-time .
docker run --rm -p 5000:5000 first-time
```

Open http://localhost:5000/api/health, then press Ctrl+C in the terminal.

```powershell
docker compose up --build
```

Wait for "MongoDB connected" and open http://localhost:5000/api/health.
Press Ctrl+C, then run `docker compose down`.

## GitHub and Railway
1. Copy the lab10 folder and the root .github folder into your existing Web-Development-Labs repository. Merge the workflow into .github/workflows without overwriting existing workflows. Commit and push to branch main.
2. In Railway, choose New Project > Deploy from GitHub repo, select the repository, set the backend service Root Directory to /lab10, and add MongoDB.
3. In backend Variables, add MONGO_URI = ${{MongoDB.MONGO_URL}} (match the actual MongoDB service name).
4. In backend Settings > Networking, generate a public domain (port 5000 if asked). Open its /api/health URL.
5. In backend Settings enable Wait for CI. Ensure Railway deploys main.
6. Confirm initial GitHub Actions run is green. Take a screenshot.
7. Edit app.test.js: change toBe(200) to toBe(201). Commit and push to main. Wait for a red Actions run and verify Railway skips deployment. Take a screenshot.
8. Restore toBe(200), commit and push to main. Verify CI passes, Railway deploys, and the public health URL works.
9. Submit your real Railway URL and screenshots of a green and a red Actions run.

Do not commit secrets. The local Compose database is for local development only.
