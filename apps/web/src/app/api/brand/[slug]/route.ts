import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';

const BRAND_ASSETS: Record<string, { path: string; mime: string }> = {
  'original-logo': {
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/.user_uploaded/media_1798693622588_57006180.png',
    mime: 'image/png',
  },
  logo: {
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/solveran_horizontal_logo_1798693185569.jpg',
    mime: 'image/jpeg',
  },
  emblem: {
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/.user_uploaded/media_1798692314741_18f66180.png',
    mime: 'image/png',
  },
  'launch-banner': {
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/solveran_launch_banner_1798692386781.jpg',
    mime: 'image/jpeg',
  },
  'advisory-scene': {
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/solveran_advisory_scene_1798692389501.jpg',
    mime: 'image/jpeg',
  },
  '4d-poster': {
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/solveran_4d_poster_1798692387711.jpg',
    mime: 'image/jpeg',
  },
  'lead-consult-banner': {
    path: 'C:/Users/pc/.gemini/antigravity/brain/01ce06a4-3373-43b3-bd12-fa39755edad7/solveran_lead_consult_banner_1798696203174.jpg',
    mime: 'image/jpeg',
  },
  'marketing-studio-banner': {
    path: 'C:/Users/pc/.gemini/antigravity/brain/01ce06a4-3373-43b3-bd12-fa39755edad7/solveran_marketing_studio_banner_1798696217755.jpg',
    mime: 'image/jpeg',
  },
};

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const asset = BRAND_ASSETS[slug];
  if (!asset) {
    return NextResponse.json({ error: 'Brand asset not found' }, { status: 404 });
  }
  try {
    const buffer = await readFile(asset.path);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': asset.mime,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Asset file unavailable' }, { status: 404 });
  }
}
