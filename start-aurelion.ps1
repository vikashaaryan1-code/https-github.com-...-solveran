# Aurelion AI-REOS - One-Click Windows PowerShell Launcher
$ErrorActionPreference = "Continue"
Set-Location -Path $PSScriptRoot

Write-Host "=== AURELION AI-REOS Launcher ===" -ForegroundColor Cyan
Write-Host "Project Directory: $PSScriptRoot" -ForegroundColor Gray

# 0. Free ports 8700, 4000, 8000 if occupied by old processes
foreach ($p in @(8700, 4000, 8000)) {
    Get-NetTCPConnection -LocalPort $p -ErrorAction SilentlyContinue | ForEach-Object {
        if ($_.OwningProcess -gt 0) {
            Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue
        }
    }
}

# 0b. Clear stale Next.js .next cache to prevent Internal Server Error after edits
if (Test-Path "apps\web\.next") {
    Remove-Item -Recurse -Force "apps\web\.next" -ErrorAction SilentlyContinue
}

# 1. Start Docker stack if Docker is available
if (Get-Command docker -ErrorAction SilentlyContinue) {
    Write-Host "[1/4] Starting Docker services..." -ForegroundColor Yellow
    docker compose -f infra/docker-compose.yml up -d
} else {
    Write-Host "[1/4] Docker not found - skipping (API will use built-in in-memory fallback)." -ForegroundColor DarkYellow
}

# 2. Install apps/web and apps/api independently (avoids Windows workspace symlink EPERM)
if (-not (Test-Path "apps\web\node_modules\.bin\next.cmd")) {
    Write-Host "[2/4] Installing Web dependencies (apps/web)..." -ForegroundColor Yellow
    npm --prefix apps/web install --legacy-peer-deps
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: apps/web npm install failed." -ForegroundColor Red
        exit 1
    }
}

if (-not (Test-Path "apps\api\node_modules\.bin\tsx.cmd")) {
    Write-Host "[2/4] Installing Core API dependencies (apps/api)..." -ForegroundColor Yellow
    npm --prefix apps/api install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: apps/api npm install failed." -ForegroundColor Red
        exit 1
    }
}

# 3. Install Python dependencies
Write-Host "[3/4] Installing Python AI Orchestrator dependencies..." -ForegroundColor Yellow
python -m pip install -r apps/ai-orchestrator/requirements.txt

# 4. Launch services in separate PowerShell windows
Write-Host "[4/4] Launching Core API (4000), AI Orchestrator (8000), and Web (8700)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot'; npm run dev:api"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot\apps\ai-orchestrator'; python -m uvicorn main:app --reload --port 8000"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot'; npm run dev:web"

Write-Host ""
Write-Host "All services launched! Open http://localhost:8700 in your browser." -ForegroundColor Cyan
