# Deployment and Sharing Guide

This project is ready to deploy as a static Vite app. For the take-home submission, the best setup is:

1. Push the repo to GitHub.
2. Deploy it on Netlify or Vercel.
3. Share both the live URL and the repo URL in your submission email.

## Recommended Path: GitHub + Netlify

This is the cleanest option for a take-home because reviewers can see both the code and the live app.

### 1. Build locally

Use the standard build first:

```bash
npm install
npm run build
```

If you are on Windows PowerShell and `npm` is blocked by execution policy, use:

```bash
npm.cmd run build
```

If Vite config loading is blocked in your local environment, use the fallback script:

```bash
npm.cmd run build:native
```

### 2. Push the project to GitHub

If the repo is not initialized yet:

```bash
git init
git add .
git commit -m "Initial submission"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/agent-run-panel.git
git push -u origin main
```

If you already have a GitHub repo, just commit and push your latest changes.

### 3. Deploy on Netlify

The repo already includes a working [netlify.toml](./netlify.toml):

- Build command: `npm run build`
- Publish directory: `dist`
- SPA redirect: enabled

Steps:

1. Go to `https://app.netlify.com`
2. Click `Add new site` -> `Import an existing project`
3. Connect GitHub
4. Select your repository
5. Confirm:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click `Deploy site`

Netlify will generate a public URL like:

```text
https://your-site-name.netlify.app
```

### 4. Update your shareable links

Before sending the project out, replace the placeholders in [README.md](./README.md):

- `Live Demo`
- `GitHub Repository`
- `Submitted by`
- `Email`

## Fastest Path: Netlify Drop

If you only need a public URL quickly:

```bash
npm install
npm run build
```

Then drag the `dist` folder to:

`https://app.netlify.com/drop`

This is the fastest option, but GitHub + Netlify is better for sharing with reviewers.

## Alternative: Vercel

Vercel also works well with this project.

1. Push the code to GitHub
2. Go to `https://vercel.com`
3. Click `Add New` -> `Project`
4. Import the repository
5. Deploy with the detected Vite settings

## Alternative: GitHub Pages

Use this only if you specifically want GitHub Pages.

It needs two changes:

1. Add deploy scripts to `package.json`
2. Set a Vite `base` path in [vite.config.js](./vite.config.js)

Example base path:

```js
export default defineConfig({
  base: '/agent-run-panel/',
  plugins: [react()],
});
```

Then deploy with `gh-pages`.

## What To Share

For the take-home, send these three things:

1. GitHub repository URL
2. Live deployed URL
3. Your submission note from [SUBMISSION_NOTE.md](./SUBMISSION_NOTE.md)

Optional but helpful:

1. Resume attachment
2. One screenshot or short GIF in the README
3. A short note mentioning the two fixtures: success and error

## Sharing Checklist

Before sending the submission, verify:

- The deployed site opens without a blank screen
- `Success run` works end-to-end
- `Error run` shows partial progress and the final error state
- The final synthesis card appears clearly on success
- The repo README contains the real live URL and repo URL
- `DECISIONS.md`, `DEPLOYMENT.md`, and `SUBMISSION_NOTE.md` are present

## Quick Reviewer Flow

This is the easiest flow for a reviewer:

1. Open the live app
2. Run `Success run`
3. Run `Error run`
4. Open the GitHub repo
5. Read `README.md`
6. Read `DECISIONS.md`

## Troubleshooting

### PowerShell blocks `npm`

Use:

```bash
npm.cmd run build
```

or

```bash
npm.cmd run build:native
```

### Build works locally but not in a constrained environment

Try:

```bash
npm run build:native
```

This uses Vite's native config loader and is useful in some Windows or sandboxed environments.

### Blank page after deploy

If you deploy under a subpath, set the correct `base` value in [vite.config.js](./vite.config.js).

### Deep links return 404

For Netlify, this project already handles SPA routing through [netlify.toml](./netlify.toml).

## Recommended Final Submission Setup

Use this exact combination:

1. GitHub repo
2. Netlify deployment
3. Updated README with links
4. Submission email using [SUBMISSION_NOTE.md](./SUBMISSION_NOTE.md)

That gives reviewers everything they need in one pass.
