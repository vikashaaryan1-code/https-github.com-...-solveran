# Coolify Live Deployment Guide — `solveran.akuldravin.com`

## 1. DNS Records (Domain Registrar / Cloudflare for `akuldravin.com`)
Add these `A` records pointing to your Coolify VPS Public IP (`YOUR_SERVER_IP`):

| Type | Name | Content / Target | Proxy (Cloudflare) |
|------|------|------------------|--------------------|
| A | `solveran` | `YOUR_SERVER_IP` | DNS Only (or Full Strict SSL) |
| A | `api.solveran` | `YOUR_SERVER_IP` | DNS Only (or Full Strict SSL) |
| A | `ai.solveran` | `YOUR_SERVER_IP` | DNS Only (or Full Strict SSL) |

## 2. Create Resource in Coolify Dashboard
1. Open your Coolify Dashboard → **Projects** → **+ New Resource** → **Docker Compose** (or Git Repository).
2. Point Compose File path to: `infra/coolify/docker-compose.coolify.yml`.
3. Under **Environment Variables**, set:
   - `JWT_SECRET` = strong random 32+ char string
   - `NEXT_PUBLIC_API_URL` = `https://api.solveran.akuldravin.com/api/v1`
   - `NEXT_PUBLIC_AI_URL` = `https://ai.solveran.akuldravin.com`
   - `CORS_ORIGIN` = `https://solveran.akuldravin.com`
4. Under **Domains** for each service in Coolify:
   - `web` → `https://solveran.akuldravin.com:3000`
   - `api` → `https://api.solveran.akuldravin.com:4000`
   - `ai-orchestrator` → `https://ai.solveran.akuldravin.com:8000`
5. Click **Deploy** — Coolify's Traefik proxy will automatically issue Let's Encrypt HTTPS certificates and bring **`https://solveran.akuldravin.com`** live!
