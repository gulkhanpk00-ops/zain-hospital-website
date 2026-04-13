# Beginner Deployment Guide

This guide shows how to take **Zain General And Surgical Hospital Battagram** from your computer to a live public website.

## Before you start

You need:

1. A GitHub account
2. A Vercel account
3. Node.js installed
4. Git installed, or GitHub Desktop if you prefer buttons instead of terminal commands

Project folder:

```text
E:\Zain Hospital Website
```

## Part 1: Test the website locally

Open a terminal in the project folder and run:

```powershell
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

If the site looks good, continue.

## Part 2: Put the project on GitHub

### Step 1: Create a new empty repository on GitHub

Go to GitHub and create a new repository.

Important:

- do **not** add a README
- do **not** add a `.gitignore`
- do **not** add a license

Make it empty first.

Example repository name:

```text
zain-hospital-website
```

### Step 2: Open terminal in the project folder

```powershell
cd "E:\Zain Hospital Website"
```

### Step 3: Initialize Git

If Git is not already initialized:

```powershell
git init -b main
```

### Step 4: Add files and commit

```powershell
git add .
git commit -m "Initial hospital website"
```

### Step 5: Connect your GitHub repository

Replace `YOUR-USERNAME` and repository name:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/zain-hospital-website.git
```

Check remote:

```powershell
git remote -v
```

### Step 6: Push to GitHub

```powershell
git push -u origin main
```

After this, refresh GitHub. Your code should be visible online.

## Part 3: Deploy on Vercel

### Step 1: Sign in to Vercel

Go to Vercel and sign in.

The easiest path is to sign in with GitHub.

### Step 2: Import your GitHub repository

In Vercel:

1. Click `Add New`
2. Click `Project`
3. Choose your GitHub repository
4. Click `Import`

### Step 3: Framework settings

Vercel should detect Next.js automatically.

Usually you do not need to change:

- Framework Preset: `Next.js`
- Build Command: default
- Output settings: default

### Step 4: Add environment variables

In the Vercel project settings, add these:

```text
NEXT_PUBLIC_SITE_URL=https://your-project-name.vercel.app
ADMIN_PASSWORD=your-secure-password
WHATSAPP_ACCESS_TOKEN=your_meta_access_token
WHATSAPP_PHONE_NUMBER_ID=your_meta_phone_number_id
WHATSAPP_APPOINTMENT_TEMPLATE_NAME=appointment_confirmation
```

If you do not have Meta WhatsApp API set up yet, you can leave the WhatsApp API variables empty for now. The site will still work with normal WhatsApp chat links.

### Step 5: Deploy

Click `Deploy`.

When deployment finishes, Vercel gives you a live URL like:

```text
https://your-project-name.vercel.app
```

That URL is your live website.

## Part 4: Update the site after it is live

Every time you want to update the live site:

```powershell
cd "E:\Zain Hospital Website"
git add .
git commit -m "Update website"
git push
```

Vercel will automatically build and deploy the new version.

## Part 4A: How to use the admin panel properly

The website now includes an admin page:

```text
http://localhost:3000/admin
```

This page lets you:

1. Change hospital preferences
2. Add new doctors
3. Edit or delete doctors
4. Add new departments
5. Edit services
6. Update public-facing hospital content

### Important beginner note

On Vercel, this website is deployed as a serverless app. That means saving files directly on the live server is not the right long-term way to manage hospital data.

So the recommended beginner workflow is:

1. Run the website on your computer
2. Open `/admin`
3. Make your content changes
4. Click `Save content`
5. Confirm that `src/data/content-overrides.json` was updated
6. Commit the change
7. Push to GitHub
8. Let Vercel redeploy automatically

This gives you a free and simple admin workflow without needing a database yet.

### Exact admin update workflow

```powershell
cd "E:\Zain Hospital Website"
npm run dev
```

Then open:

```text
http://localhost:3000/admin
```

After editing and saving:

```powershell
git add .
git commit -m "Update doctors and hospital content"
git push
```

After the push finishes, Vercel will publish the new version automatically.

### When you will need something more advanced

This admin panel is great for:

- small hospital teams
- doctor/profile updates
- services and department changes
- hospital contact detail changes

Later, if you want live online multi-user admin editing without Git commits, you should move to a real CMS or database such as:

- Sanity
- Strapi
- Supabase
- Firebase
- PostgreSQL with a custom admin dashboard

## Part 5: If you want a custom domain

You can later connect your own hospital domain in Vercel, for example:

```text
www.zaingeneralhospital.com
```

Inside Vercel:

1. Open your project
2. Go to `Settings`
3. Go to `Domains`
4. Add your domain
5. Update DNS records where your domain is registered

## Part 6: Free resources and important note

Useful free starting tools:

- GitHub Free for storing the code
- Vercel for deployment
- WhatsApp click-to-chat links even before Meta API is configured

Important note:

- GitHub Free is a free plan for individuals.
- Vercel has a free Hobby tier, but you should review its current terms and limits before using it for an official hospital/business website.

For a real hospital production deployment, always review:

- platform limits
- business/commercial usage terms
- backup/ownership access
- domain ownership
- who controls the GitHub and Vercel accounts

## Part 7: Local environment file

For local development, create:

```text
.env.local
```

Example:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_PASSWORD=change-this-password
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_APPOINTMENT_TEMPLATE_NAME=appointment_confirmation
```

## Part 8: Recommended launch checklist

Before making the website public, confirm:

1. Hospital name is correct everywhere
2. Phone number is correct everywhere
3. WhatsApp number opens the correct chat
4. Address is correct
5. Urdu text is reviewed by your team
6. Doctor names and departments are updated
7. Admin password is set
8. Insurance list is updated
9. Real photos/logo are added if available
10. Contact and appointment forms are tested
11. Vercel environment variables are saved
12. Live URL opens on mobile and desktop

## Part 9: Exact command summary

```powershell
cd "E:\Zain Hospital Website"
npm install
npm run dev
git init -b main
git add .
git commit -m "Initial hospital website"
git remote add origin https://github.com/YOUR-USERNAME/zain-hospital-website.git
git push -u origin main
```

## Part 10: When you need help later

Most future edits will happen in:

- `src/lib/site-content.ts` for phone, address, name, text, departments, and doctors
- `src/data/content-overrides.json` for admin-saved content
- `src/app/admin/page.tsx` for the admin route
- `src/app/[locale]/page.tsx` for homepage layout
- `src/app/globals.css` for colors and styling
