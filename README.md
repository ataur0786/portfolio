# Ataur Rehman - Portfolio

React (Vite) portfolio. All content is in `src/data.js`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Update content

- Text, skills, projects, experience: edit `src/data.js`
- LinkedIn / GitHub buttons: fill `linkedin` and `github` in `src/data.js`
- Resume PDF: replace `public/Ataur_Rehman_Resume.pdf` (keep the same file name)

## Deploy on Vercel

1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**, and import the repository.
3. Vercel detects Vite automatically (Build: `npm run build`, Output: `dist`). Click **Deploy**.
4. Your site goes live at `https://<project-name>.vercel.app`. Every new `git push` redeploys it.

Custom domain (optional): Vercel → Project → Settings → Domains → add your domain and set the DNS records it shows. SSL is automatic.
