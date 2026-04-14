# Zain General And Surgical Hospital Battagram Website

A bilingual hospital website built with Next.js for **Zain General And Surgical Hospital Battagram**.

## What is included

- Professional homepage with Battagram-focused branding
- About, Departments, Doctors, Services, Insurance, Blog, Careers, FAQ, Contact, and Appointment pages
- English and Urdu routing
- Appointment request form
- Contact form
- WhatsApp click-to-chat links
- Starter WhatsApp Cloud API hook for appointment notifications
- Admin content manager for CRUD updates to doctors, departments, services, and hospital preferences
- SEO files: sitemap and robots

## Real hospital details already added

- Hospital name: `Zain General And Surgical Hospital Battagram`
- Contact number: `0332-9094718`
- WhatsApp number: `0332-9094718`
- Address: `Near Tablighi Markaz Battagram`

## Local development

Open this project in a terminal inside:

```powershell
E:\Zain Hospital Website
```

Install packages:

```powershell
npm install
```

Start the website:

```powershell
npm run dev
```

Open:

```text
http://localhost:3000
```

## Build for production

```powershell
npm run build
```

## Important files

- App pages: `src/app`
- Homepage: `src/app/[locale]/page.tsx`
- Hospital content and contact info: `src/lib/site-content.ts`
- Admin panel: `src/app/admin/page.tsx`
- Admin editable data file: `src/data/content-overrides.json`
- Styles and theme: `src/app/globals.css`
- Appointment API: `src/app/api/appointments/route.ts`
- Contact API: `src/app/api/contact/route.ts`

## Admin content manager

Open:

```text
http://localhost:3000/admin
```

From there, you can:

- edit hospital preferences
- add, edit, or delete departments
- add, edit, or delete doctors
- add, edit, or delete services
- add, edit, or delete insurance partners
- add, edit, or delete blog posts
- edit full blog article content
- add, edit, or delete career openings
- add, edit, or delete FAQs
- add, edit, or delete testimonials

When you click save, the data is stored in:

```text
src/data/content-overrides.json
```

For password protection, add this to `.env.local`:

```env
ADMIN_PASSWORD=your-secure-password
```

Important:

- local admin saving works immediately on your computer
- for a live Vercel website, you should use the admin panel locally, then commit and push the updated JSON file to GitHub so Vercel redeploys the change
- live serverless file saving is not a proper long-term CMS/database setup

## WhatsApp environment variables

Create a local file named `.env.local` in the project root if you want automated WhatsApp template messages:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_PASSWORD=change-this-password
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_APPOINTMENT_TEMPLATE_NAME=appointment_confirmation
```

If these values are empty, the website still works. It will keep using normal WhatsApp chat links.

## Beginner publishing guide

Read the full guide here:

- [DEPLOYMENT-GUIDE.md](./DEPLOYMENT-GUIDE.md)
- [DEPLOYMENT-GUIDE.pdf](./DEPLOYMENT-GUIDE.pdf)
- [OWNER-MANUAL.md](./OWNER-MANUAL.md)

That guide covers:

- how to put the project on GitHub
- how to deploy it on Vercel
- how to use the free tiers carefully
- how to add environment variables
- how to use the admin panel correctly with GitHub and Vercel
- how to update the website after it is live
