# Zain Hospital Website Deployment Guide

This guide shows how to take **Zain General And Surgical Hospital Battagram** from the local folder on your computer to a live public website.

Project folder:

```text
E:\Zain Hospital Website
```

This project is a Next.js website with:

- English and Urdu pages
- appointment and contact forms
- WhatsApp click-to-chat support
- a local admin panel for editing hospital content
- GitHub + Vercel deployment workflow

## 1. What you need before deployment

Prepare these first:

1. A GitHub account
2. A Vercel account
3. Node.js installed
4. Internet access
5. Access to the project folder:

```text
E:\Zain Hospital Website
```

Recommended:

- sign in to Vercel with GitHub so importing the repository is easier
- keep a secure password ready for `ADMIN_PASSWORD`
- decide whether you want to use the free Vercel domain first or your own custom domain

## 2. What is already ready in this project

The website already includes:

- production-ready Next.js app structure
- sitemap and robots generation
- admin editing panel
- deployment documentation
- environment variable template in `.env.example`

Before deployment, confirm the hospital content is correct:

- hospital name
- phone number
- WhatsApp number
- address
- doctors
- departments
- services
- Urdu text

## 3. Step 1: Test the website locally

Open PowerShell and move into the project folder:

```powershell
cd "E:\Zain Hospital Website"
```

Install packages:

```powershell
npm install
```

Start the local development server:

```powershell
npm run dev
```

Open the website in your browser:

```text
http://localhost:3000
```

Also check:

- `http://localhost:3000/en`
- `http://localhost:3000/ur`
- `http://localhost:3000/admin`

What to verify before going further:

1. Homepage opens correctly
2. English and Urdu pages load
3. Doctors and departments look correct
4. Contact page opens
5. Appointment page opens
6. Admin page opens
7. Mobile layout looks acceptable

## 4. Step 2: Build the website for production

Still inside the project folder, run:

```powershell
npm run build
```

Why this matters:

- it checks whether the project can compile for production
- it catches many Next.js and TypeScript issues before deployment
- Vercel will run a production build too, so this is a useful local check

If the build finishes without errors, continue.

## 5. Step 3: Create or confirm your local environment file

Create a file named:

```text
.env.local
```

Use this example:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_PASSWORD=change-this-password
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_APPOINTMENT_TEMPLATE_NAME=appointment_confirmation
```

What each variable means:

- `NEXT_PUBLIC_SITE_URL`: base URL of the website
- `ADMIN_PASSWORD`: protects admin save requests
- `WHATSAPP_ACCESS_TOKEN`: Meta WhatsApp API access token
- `WHATSAPP_PHONE_NUMBER_ID`: WhatsApp Cloud API phone number ID
- `WHATSAPP_APPOINTMENT_TEMPLATE_NAME`: template used for appointment messages

Important note:

- if the WhatsApp API values are empty, the website still works
- the site will continue using normal WhatsApp chat links
- `ADMIN_PASSWORD` should be changed before going live

After creating or editing `.env.local`, restart the local server if it is already running.

## 6. Step 4: Put the project on GitHub

You need the code on GitHub before Vercel can deploy it easily.

### Option A: Standard GitHub CLI flow

If `gh` is installed and logged in:

```powershell
cd "E:\Zain Hospital Website"
gh auth login
gh repo create zain-hospital-website --public --source . --remote origin --push
```

That command:

- creates the GitHub repository
- connects it as `origin`
- pushes your local `main` branch

### Option B: Manual GitHub website flow

If you prefer the browser:

1. Go to GitHub
2. Create a new repository
3. Use the name `zain-hospital-website`
4. Keep it empty
5. Do not add a README
6. Do not add a `.gitignore`
7. Do not add a license

Then connect the project from PowerShell:

```powershell
cd "E:\Zain Hospital Website"
git remote add origin https://github.com/YOUR-USERNAME/zain-hospital-website.git
git push -u origin main
```

### Option C: Commands that work with the portable tools already in this folder

If your normal `git` or `gh` commands are unavailable, use these:

```powershell
cd "E:\Zain Hospital Website"
.\.codex-tools\gh\bin\gh.exe auth login
.\.codex-tools\gh\bin\gh.exe repo create zain-hospital-website --public --source . --remote origin --push
```

If you only need Git commands:

```powershell
.\.codex-tools\git\cmd\git.exe status
.\.codex-tools\git\cmd\git.exe remote -v
```

## 7. Step 5: Verify GitHub upload

After pushing, open your GitHub repository and confirm:

1. The repository exists
2. The `main` branch is visible
3. Files such as `package.json`, `src`, and `public` are present
4. The latest commit is visible

You should now have a repository URL like:

```text
https://github.com/YOUR-USERNAME/zain-hospital-website
```

## 8. Step 6: Import the project into Vercel

Go to [Vercel](https://vercel.com/) and sign in.

Recommended:

- sign in with the same GitHub account that owns the repository

Then:

1. Click `Add New`
2. Click `Project`
3. Choose `zain-hospital-website`
4. Click `Import`

Vercel should detect the project as Next.js automatically.

## 9. Step 7: Check Vercel project settings

In most cases, keep the defaults:

- Framework Preset: `Next.js`
- Root Directory: project root
- Build Command: default
- Install Command: default
- Output Directory: default

Only change these if you intentionally customized the project.

## 10. Step 8: Add environment variables in Vercel

Before the first live deploy, add these variables in Vercel Project Settings:

```text
NEXT_PUBLIC_SITE_URL=https://your-project-name.vercel.app
ADMIN_PASSWORD=your-secure-password
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_APPOINTMENT_TEMPLATE_NAME=appointment_confirmation
```

Detailed guidance:

- set `NEXT_PUBLIC_SITE_URL` to the Vercel URL first
- later, replace it with your real custom domain if you connect one
- set a strong `ADMIN_PASSWORD`
- leave the WhatsApp API variables blank if Meta API is not ready yet

If you later connect a custom domain such as `https://www.zaingeneralhospital.com`, update `NEXT_PUBLIC_SITE_URL` to that domain.

## 11. Step 9: Deploy the website

Inside Vercel, click `Deploy`.

What happens during deployment:

1. Vercel downloads your GitHub repository
2. Vercel installs dependencies
3. Vercel runs the Next.js production build
4. Vercel publishes the app
5. Vercel gives you a live URL

Example:

```text
https://zain-hospital-website.vercel.app
```

## 12. Step 10: Test the live website carefully

After deployment, open the live URL and check:

1. Homepage loads
2. English version works
3. Urdu version works
4. Doctors page works
5. Departments page works
6. Contact page works
7. Appointment page works
8. WhatsApp button opens correctly
9. Forms submit without obvious errors
10. Layout works on mobile and desktop

Also test:

- browser refresh on internal pages
- SEO pages such as `/robots.txt` and `/sitemap.xml`

## 13. Step 11: Use the admin panel the correct way

The admin panel exists at:

```text
http://localhost:3000/admin
```

Important deployment detail:

- this admin panel saves content to a local JSON file
- it is not a full live cloud CMS
- for a Vercel deployment, the correct workflow is still local edit -> commit -> push -> redeploy

The saved file is:

```text
src/data/content-overrides.json
```

Recommended admin workflow:

1. Run the website locally
2. Open `/admin`
3. Make content changes
4. Click `Save content`
5. Confirm `src/data/content-overrides.json` changed
6. Commit the changes
7. Push to GitHub
8. Wait for Vercel to redeploy automatically

This is the correct beginner workflow for the current version of the project.

## 14. Step 12: Update the live website later

Whenever you change content, design, or code:

```powershell
cd "E:\Zain Hospital Website"
git add .
git commit -m "Update hospital website"
git push
```

If your standard Git commands do not work, use:

```powershell
.\.codex-tools\git\cmd\git.exe add .
.\.codex-tools\git\cmd\git.exe commit -m "Update hospital website"
.\.codex-tools\git\cmd\git.exe push
```

After pushing:

- GitHub stores the new code
- Vercel detects the new commit
- Vercel rebuilds the website
- the live site updates automatically

## 15. Step 13: Connect a custom domain

If you want your own hospital domain:

1. Open your Vercel project
2. Go to `Settings`
3. Go to `Domains`
4. Add your domain
5. Update DNS records at your domain registrar

Examples:

```text
www.zaingeneralhospital.com
zaingeneralhospital.com
```

After the domain is active:

1. update `NEXT_PUBLIC_SITE_URL` in Vercel
2. redeploy the project
3. test the live domain again

## 16. Step 14: Launch checklist

Before making the site public, confirm all of these:

1. Hospital name is correct everywhere
2. Phone number is correct everywhere
3. WhatsApp number is correct everywhere
4. Address is correct
5. Urdu text has been reviewed by your team
6. Doctors are correct
7. Departments are correct
8. Services are correct
9. Insurance information is correct
10. Contact form works
11. Appointment form works
12. Admin password is set
13. Vercel environment variables are saved
14. Mobile layout looks good
15. Desktop layout looks good
16. Someone trusted has GitHub and Vercel account recovery access

## 17. Step 15: Troubleshooting

### GitHub repo creation fails

Check:

- you are logged into GitHub CLI
- the repository name is not already used on your account
- your internet connection is working

Helpful commands:

```powershell
gh auth status
git remote -v
git status
```

Portable equivalents:

```powershell
.\.codex-tools\gh\bin\gh.exe auth status
.\.codex-tools\git\cmd\git.exe remote -v
.\.codex-tools\git\cmd\git.exe status
```

### Vercel build fails

Check:

- `npm run build` locally
- environment variables in Vercel
- no important files are missing from GitHub

### Admin changes work locally but not on the live website

That usually means you forgot one of these steps:

1. save in `/admin`
2. commit the updated JSON file
3. push to GitHub
4. wait for Vercel redeploy

### WhatsApp automation does not send template messages

Check:

- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- template name
- Meta WhatsApp API setup

The normal WhatsApp click-to-chat link can still work even if the API is not configured.

## 18. Exact command summary

### Local check

```powershell
cd "E:\Zain Hospital Website"
npm install
npm run dev
npm run build
```

### GitHub with standard tools

```powershell
cd "E:\Zain Hospital Website"
gh auth login
gh repo create zain-hospital-website --public --source . --remote origin --push
```

### GitHub with the portable tools in this folder

```powershell
cd "E:\Zain Hospital Website"
.\.codex-tools\gh\bin\gh.exe auth login
.\.codex-tools\gh\bin\gh.exe repo create zain-hospital-website --public --source . --remote origin --push
```

### Future updates

```powershell
cd "E:\Zain Hospital Website"
git add .
git commit -m "Update website"
git push
```

## 19. Related files

Useful project references:

- `README.md`
- `OWNER-MANUAL.md`
- `.env.example`
- `src/data/content-overrides.json`
- `src/lib/site-content.ts`

## 20. Final recommendation

The easiest safe path is:

1. test locally
2. push the code to GitHub
3. import the repository into Vercel
4. add environment variables
5. deploy
6. make future edits locally first
7. push changes to GitHub so Vercel can redeploy

For this specific project, GitHub + Vercel is the best simple workflow.
