import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const BRAND_ASSETS: Record<string, { publicFile?: string; path: string; mime: string }> = {
  founder: {
    publicFile: 'founder-ceo.jpg',
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/.user_uploaded/media_1798706569553_34afb10d.jpg',
    mime: 'image/jpeg',
  },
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
    publicFile: 'launch-banner.jpg',
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/solveran_launch_banner_1798692386781.jpg',
    mime: 'image/jpeg',
  },
  'advisory-scene': {
    publicFile: 'advisory-scene.jpg',
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/solveran_advisory_scene_1798692389501.jpg',
    mime: 'image/jpeg',
  },
  '4d-poster': {
    publicFile: '4d-poster.jpg',
    path: 'C:/Users/pc/.gemini/antigravity/brain/db2f0652-224a-41db-b4c3-c4d614af5ec6/solveran_4d_poster_1798692387711.jpg',
    mime: 'image/jpeg',
  },
  'lead-consult-banner': {
    publicFile: 'lead-consult-banner.jpg',
    path: 'C:/Users/pc/.gemini/antigravity/brain/01ce06a4-3373-43b3-bd12-fa39755edad7/solveran_lead_consult_banner_1798696203174.jpg',
    mime: 'image/jpeg',
  },
  'marketing-studio-banner': {
    publicFile: 'marketing-studio-banner.jpg',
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
    let buffer: Buffer | null = null;
    if (asset.publicFile) {
      try {
        buffer = await readFile(path.join(process.cwd(), 'public', 'brand', asset.publicFile));
      } catch {
        buffer = null;
      }
    }
    if (!buffer) {
      buffer = await readFile(asset.path);
    }
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': asset.mime,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
  } catch {
    const CLOUD_PHOTO_FALLBACKS: Record<string, string> = {
      'launch-banner': 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
      'advisory-scene': 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=1600&q=80',
      '4d-poster': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'lead-consult-banner': 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1600&q=80',
      'marketing-studio-banner': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
    };
    if (CLOUD_PHOTO_FALLBACKS[slug]) {
      return NextResponse.redirect(CLOUD_PHOTO_FALLBACKS[slug], 307);
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500">
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F5DF98"/>
          <stop offset="45%" stop-color="#C89B3C"/>
          <stop offset="100%" stop-color="#8A6114"/>
        </linearGradient>
        <linearGradient id="darkBldg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#222733"/>
          <stop offset="100%" stop-color="#0D0F14"/>
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill="#FFFFFF"/>
      <!-- Skyscrapers cluster centered in x:330..570, y:20..205 -->
      <rect x="345" y="130" width="32" height="72" fill="url(#darkBldg)" stroke="url(#goldGrad)" stroke-width="3"/>
      <rect x="385" y="100" width="38" height="102" fill="url(#darkBldg)" stroke="url(#goldGrad)" stroke-width="3"/>
      <polygon points="432,202 432,48 456,28 480,48 480,202" fill="url(#darkBldg)" stroke="url(#goldGrad)" stroke-width="3.5"/>
      <rect x="490" y="75" width="36" height="127" fill="url(#darkBldg)" stroke="url(#goldGrad)" stroke-width="3"/>
      <rect x="534" y="115" width="28" height="87" fill="url(#darkBldg)" stroke="url(#goldGrad)" stroke-width="3"/>
      <!-- 3D Metallic Gold 'S' Ribbon & Global Orbit -->
      <path d="M510 34 C435 12, 365 44, 385 88 C405 130, 520 120, 525 162 C528 190, 465 206, 360 198" fill="none" stroke="url(#goldGrad)" stroke-width="18" stroke-linecap="round"/>
      <path d="M210 198 Q480 218 760 128 Q795 112 720 96" fill="none" stroke="url(#goldGrad)" stroke-width="7" stroke-linecap="round"/>
      <!-- Orbiting Golden Globe -->
      <circle cx="695" cy="112" r="46" fill="url(#goldGrad)" stroke="#8A6114" stroke-width="2.5"/>
      <ellipse cx="695" cy="112" rx="22" ry="45" fill="none" stroke="#FFF7D6" stroke-width="2" opacity="0.7"/>
      <line x1="650" y1="112" x2="740" y2="112" stroke="#FFF7D6" stroke-width="2" opacity="0.7"/>
      <path d="M660 90 Q695 102 730 90" fill="none" stroke="#FFF7D6" stroke-width="1.8" opacity="0.6"/>
      <path d="M660 134 Q695 122 730 134" fill="none" stroke="#FFF7D6" stroke-width="1.8" opacity="0.6"/>
    </svg>`;
    return new NextResponse(svg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
  }
}
