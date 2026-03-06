# Pixelum ICP Scorer

Live scoring tool for BDR qualification. Score leads → validate demo readiness → copy to HubSpot.

## Deploy in 10 Minutes (Free)

You need two accounts: **GitHub** (code) and **Vercel** (hosting). Both free.

---

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) — sign in or create a free account
2. Click the **+** button (top right) → **New repository**
3. Name it: `pixelum-icp-scorer`
4. Set it to **Private**
5. Click **Create repository**
6. You'll see a page with setup instructions — keep this tab open

---

### Step 2: Push This Code to GitHub

Open your terminal (Mac: Terminal app, Windows: PowerShell) and run these commands one at a time:

```bash
# Navigate to where you unzipped this project
cd pixelum-scorer

# Initialize git
git init
git add .
git commit -m "Initial commit - ICP Scorer"

# Connect to your GitHub repo (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/pixelum-icp-scorer.git
git branch -M main
git push -u origin main
```

If you don't have git installed: download [GitHub Desktop](https://desktop.github.com) instead — drag the folder in and publish.

---

### Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) — sign up with your GitHub account
2. Click **Add New → Project**
3. You'll see your `pixelum-icp-scorer` repo listed — click **Import**
4. Framework Preset will auto-detect as **Vite** — leave defaults
5. Click **Deploy**
6. Wait ~30 seconds — done

Vercel gives you a live URL like: `pixelum-icp-scorer.vercel.app`

---

### That's It. You're Live.

Every time you push code to GitHub, Vercel automatically redeploys. No manual steps.

---

## Making Changes Later

Edit `src/App.jsx` — that's the entire scorer in one file. Push to GitHub and Vercel redeploys automatically.

## Local Development (Optional)

If you want to test changes locally before pushing:

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

---

## Project Structure

```
pixelum-scorer/
├── index.html          ← Entry point
├── package.json        ← Dependencies
├── vite.config.js      ← Build config
├── public/
│   └── favicon.svg     ← Browser tab icon
└── src/
    ├── main.jsx        ← React bootstrap
    └── App.jsx         ← The entire scorer (edit this)
```
