# Deployment Guide — GitHub + Vercel

## 1. Push the project to GitHub

The Git repository is already initialised on the `main` branch with all files staged.

1. **One-time Git identity** (use the e-mail of your GitHub account, or your GitHub
   "noreply" address from GitHub → Settings → Emails to keep your e-mail private):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

2. **First commit:**

```bash
git commit -m "Initial commit: landscape engineer portfolio"
```

3. Sign in to GitHub and create a **new, empty repository**
   (e.g. `landscape-portfolio`; do **not** add a README, .gitignore or licence).
4. Connect and push:

```bash
git remote add origin https://github.com/<your-username>/landscape-portfolio.git
git push -u origin main
```

Git will ask you to sign in to GitHub in the browser the first time (Git Credential Manager).

### Everyday workflow

```bash
git status                       # see what changed
git add .                        # stage changes
git commit -m "Add Red Sea resort project"
git push                         # → Vercel deploys automatically
```

### Secrets safety

- `.env`, `.env.local` and all `.env.*` files are ignored — only `.env.example` (no values) is committed.
- Real keys go **only** in Vercel → Settings → Environment Variables.
- Check before pushing: `git status` should never list a `.env.local` file.

## 2. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in **with GitHub**.
2. **Import** the `landscape-portfolio` repository.
3. Vercel detects **Next.js** automatically — keep the defaults:
   - Build command: `npm run build`
   - Output: Next.js default
   - Node.js: 22.x or 24.x (Project → Settings → General)
4. (Optional) Add environment variables — see the table in `README.md`.
5. Click **Deploy**. You get a URL like `https://landscape-portfolio.vercel.app`.

## 3. Automatic deployments

Once the repository is connected:

| You do                         | Vercel does                                    |
| ------------------------------ | ---------------------------------------------- |
| `git push` to `main`           | Builds and publishes to **production**          |
| Push another branch / open a PR | Creates a **preview URL** to review before merging |
| A build fails                  | Keeps the previous version live and shows the log |

Nothing else to configure — every push updates the site within a minute or two.

## 4. Custom domain (later)

1. Buy a domain (e.g. from Vercel, Namecheap, GoDaddy…).
2. Vercel → Project → **Settings → Domains** → add `your-domain.com` and `www.your-domain.com`.
3. Follow the DNS instructions Vercel shows (an `A` record for the apex domain and a `CNAME` for `www`),
   or switch the domain's nameservers to Vercel.
4. HTTPS certificates are issued automatically.
5. Set `NEXT_PUBLIC_SITE_URL=https://www.your-domain.com` in Environment Variables and redeploy,
   so canonical URLs, sitemap and social previews use the new domain.
6. Submit `https://www.your-domain.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

## Troubleshooting

- **Build fails on Vercel:** open the deployment → *Build Logs*. Run `npm run build` locally to reproduce.
- **Contact form opens the mail app instead of sending:** the three `RESEND_*`/`CONTACT_*` variables are missing or the sender domain isn't verified in Resend.
- **Images don't load after replacing them:** check the path starts with `/images/…` and the file exists in `public/images/`.
