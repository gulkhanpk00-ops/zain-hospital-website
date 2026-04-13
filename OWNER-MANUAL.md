# Zain General And Surgical Hospital Battagram

## Website Owner Manual

This manual is for the owner or staff of **Zain General And Surgical Hospital Battagram**.

It explains:

- how to run the website
- how to update doctors and hospital information
- how to use the admin panel
- how to publish the website online
- how to keep the website updated safely

Project folder:

```text
E:\Zain Hospital Website
```

---

## 1. Website overview

This website includes:

- English and Urdu pages
- hospital homepage
- departments pages
- doctors pages
- services pages
- appointment page
- contact page
- WhatsApp contact support
- admin content manager

Main website address while working locally:

```text
http://localhost:3000
```

Admin page:

```text
http://localhost:3000/admin
```

---

## 2. Hospital details currently added

- Hospital name: `Zain General And Surgical Hospital Battagram`
- Phone: `0332-9094718`
- WhatsApp: `0332-9094718`
- Address: `Near Tablighi Markaz Battagram`

---

## 3. Important files

These are the most important files in the project:

- `src/app/[locale]/page.tsx` for the homepage
- `src/app/admin/page.tsx` for the admin route
- `src/components/admin/admin-panel.tsx` for the admin interface
- `src/app/api/admin/content/route.ts` for saving admin content
- `src/data/content-overrides.json` for editable saved content
- `src/lib/site-content.ts` for the main hospital content structure
- `src/app/globals.css` for colors, styling, and theme
- `README.md` for a short project guide
- `DEPLOYMENT-GUIDE.md` for deployment instructions

---

## 4. How to run the website on your computer

Open PowerShell and go to the project folder:

```powershell
cd "E:\Zain Hospital Website"
```

Install packages:

```powershell
npm install
```

Start the website:

```powershell
npm run dev
```

Open in browser:

```text
http://localhost:3000
```

English page:

```text
http://localhost:3000/en
```

Urdu page:

```text
http://localhost:3000/ur
```

---

## 5. How to use the admin panel

Open:

```text
http://localhost:3000/admin
```

From this admin panel, you can:

- change hospital preferences
- add new doctors
- edit doctor details
- delete doctors
- add departments
- edit departments
- add services
- edit services

When you click `Save content`, the website saves the changes into:

```text
src/data/content-overrides.json
```

That file is then used by the public website.

---

## 6. How to add a new doctor

1. Start the website locally
2. Open `http://localhost:3000/admin`
3. Open the `Doctors` tab
4. Click `Add doctor`
5. Fill in:
   - slug
   - doctor name
   - title in English
   - title in Urdu
   - department
   - experience
   - image URL
   - languages
   - expertise
   - biography
6. Click `Save content`

After saving, the new doctor will appear in the website data.

To make it live online, commit and push the change to GitHub.

---

## 7. How to change hospital preferences

In the admin panel, open the `Preferences` tab.

From there, you can update:

- hospital name
- short name
- phone number
- WhatsApp number
- emergency number
- email
- address in English
- address in Urdu
- location in English
- location in Urdu
- tagline in English
- tagline in Urdu
- opening hours
- Google map embed link

Then click `Save content`.

---

## 8. Password protection for admin

Create a file named:

```text
.env.local
```

Add:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_PASSWORD=your-secure-password
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_APPOINTMENT_TEMPLATE_NAME=appointment_confirmation
```

After changing `.env.local`, restart the website:

```powershell
npm run dev
```

If `ADMIN_PASSWORD` is set, the admin API will require that password.

---

## 9. How publishing works

This website is built with **Next.js** and is designed to be deployed with:

- GitHub
- Vercel

Recommended workflow:

1. Keep the project on your computer
2. Put the project on GitHub
3. Connect GitHub to Vercel
4. Let Vercel publish the website

---

## 10. How to upload the project to GitHub

Create an empty GitHub repository first.

Then run:

```powershell
cd "E:\Zain Hospital Website"
git init -b main
git add .
git commit -m "Initial hospital website"
git remote add origin https://github.com/YOUR-USERNAME/zain-hospital-website.git
git push -u origin main
```

After that, your project will be stored on GitHub.

---

## 11. How to deploy on Vercel

1. Open Vercel
2. Sign in with GitHub
3. Click `Add New`
4. Click `Project`
5. Import your GitHub repository
6. Confirm Next.js settings
7. Click `Deploy`

Vercel will give you a live website link.

Example:

```text
https://your-project-name.vercel.app
```

---

## 12. Environment variables for Vercel

In Vercel project settings, add:

```text
NEXT_PUBLIC_SITE_URL=https://your-project-name.vercel.app
ADMIN_PASSWORD=your-secure-password
WHATSAPP_ACCESS_TOKEN=your_meta_access_token
WHATSAPP_PHONE_NUMBER_ID=your_meta_phone_number_id
WHATSAPP_APPOINTMENT_TEMPLATE_NAME=appointment_confirmation
```

If WhatsApp Cloud API is not ready yet, the website can still work using the normal WhatsApp chat link.

---

## 13. Very important note about the admin panel

The admin panel currently saves content into a local JSON file.

That means:

- it works very well on your own computer
- it is good for managing doctors, services, and preferences
- it is good for a beginner workflow

But for the live Vercel website, the best method is:

1. Run the project locally
2. Open `/admin`
3. Edit content
4. Save content
5. Commit changes
6. Push to GitHub
7. Wait for Vercel to redeploy

This is the correct beginner approach for this version of the website.

If later you want full live online editing without Git, you should move to a real CMS or database.

---

## 14. How to update the live website later

Every time you change content or design:

```powershell
cd "E:\Zain Hospital Website"
git add .
git commit -m "Update hospital website"
git push
```

After pushing, Vercel will automatically publish the new version.

---

## 15. Daily content update workflow

This is the easiest daily workflow:

1. Open the project folder
2. Run:

```powershell
npm run dev
```

3. Open:

```text
http://localhost:3000/admin
```

4. Update doctors or hospital details
5. Click `Save content`
6. Check the website locally
7. Push changes to GitHub

Commands:

```powershell
git add .
git commit -m "Update doctors and content"
git push
```

---

## 16. Recommended launch checklist

Before making the website public, confirm:

1. Hospital name is correct everywhere
2. Phone number is correct everywhere
3. WhatsApp number opens correctly
4. Address is correct
5. Urdu text is reviewed
6. Doctors list is correct
7. Departments list is correct
8. Services list is correct
9. Contact form works
10. Appointment form works
11. Admin password is set
12. Vercel environment variables are added
13. Mobile layout looks good
14. Desktop layout looks good

---

## 17. Backup advice

Keep backups in these ways:

- keep the code on GitHub
- do not delete old commits
- download a copy of the project before major changes
- keep login details for GitHub and Vercel safe
- make sure more than one trusted person has account recovery access

---

## 18. Troubleshooting

### Website does not open locally

Run:

```powershell
npm install
npm run dev
```

### Admin page does not load

Check:

- website is running
- correct URL is used: `http://localhost:3000/admin`
- password is correct if `ADMIN_PASSWORD` is set

### Changes are saved locally but not live

You still need to:

```powershell
git add .
git commit -m "Update content"
git push
```

Then wait for Vercel deployment to finish.

### WhatsApp automation is not sending template messages

Check:

- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- template name
- Meta WhatsApp API setup

Normal WhatsApp click-to-chat links can still work even if the API is not configured.

---

## 19. Future upgrades

Good next upgrades for this website:

- real hospital logo
- real doctor photos
- custom domain
- Google Analytics
- SEO improvement
- database-backed admin panel
- appointment dashboard
- blog editor
- file uploads for doctors and services

Best future CMS/database options:

- Supabase
- Sanity
- Strapi
- Firebase

---

## 20. Short version

If you want the shortest possible workflow:

1. Run locally with `npm run dev`
2. Open `http://localhost:3000/admin`
3. Update content
4. Click `Save content`
5. Run:

```powershell
git add .
git commit -m "Update website"
git push
```

6. Vercel publishes the update

---

## 21. Support reference

Short project references:

- Quick guide: `README.md`
- Deployment guide: `DEPLOYMENT-GUIDE.md`
- Owner manual: `OWNER-MANUAL.md`

