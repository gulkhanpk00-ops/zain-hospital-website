import { promises as fs } from "node:fs";
import path from "node:path";

import { NextResponse } from "next/server";

import { adminSeedContent } from "@/lib/site-content";

const contentPath = path.join(
  process.cwd(),
  "src",
  "data",
  "content-overrides.json",
);

function isAuthorized(request: Request) {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword) {
    return true;
  }

  return request.headers.get("x-admin-password") === configuredPassword;
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const content = await fs.readFile(contentPath, "utf8");
    const storedContent = JSON.parse(content) as Partial<typeof adminSeedContent>;

    return NextResponse.json({
      ...adminSeedContent,
      ...storedContent,
      hospitalMeta: {
        ...adminSeedContent.hospitalMeta,
        ...storedContent.hospitalMeta,
        address: {
          ...adminSeedContent.hospitalMeta.address,
          ...storedContent.hospitalMeta?.address,
        },
        location: {
          ...adminSeedContent.hospitalMeta.location,
          ...storedContent.hospitalMeta?.location,
        },
        tagline: {
          ...adminSeedContent.hospitalMeta.tagline,
          ...storedContent.hospitalMeta?.tagline,
        },
        hours: {
          ...adminSeedContent.hospitalMeta.hours,
          ...storedContent.hospitalMeta?.hours,
        },
        socialLinks: {
          ...adminSeedContent.hospitalMeta.socialLinks,
          ...storedContent.hospitalMeta?.socialLinks,
        },
      },
    });
  } catch {
    return NextResponse.json(adminSeedContent);
  }
}

export async function PUT(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();

  await fs.writeFile(contentPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");

  return NextResponse.json({
    ok: true,
    message:
      "Content saved. If you deploy with GitHub and Vercel, commit and push this file so the live website updates too.",
  });
}
