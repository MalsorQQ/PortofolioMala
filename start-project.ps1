param(
  [int]$Port = 3000,
  [switch]$NoOpen
)

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$stdoutLog = Join-Path $projectRoot "dev-server.current.out.log"
$stderrLog = Join-Path $projectRoot "dev-server.current.err.log"
$projectUrl = "http://localhost:$Port"

function Get-LocalResponse {
  param([string]$Url)

  try {
    return Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 2
  }
  catch {
    return $null
  }
}

function Test-ProjectAlreadyRunning {
  param([string]$Url)

  $response = Get-LocalResponse -Url $Url

  if (-not $response) {
    return $false
  }

  return $response.Content -match "Malsor Qelaj"
}

function Test-PortOccupiedByDifferentApp {
  param([string]$Url)

  $response = Get-LocalResponse -Url $Url

  if (-not $response) {
    return $false
  }

  return $response.Content -notmatch "Malsor Qelaj"
}

function Get-ChromePath {
  $candidates = @(
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
    "$env:ProgramFiles(x86)\Google\Chrome\Application\chrome.exe",
    "$env:LocalAppData\Google\Chrome\Application\chrome.exe"
  )

  foreach ($candidate in $candidates) {
    if (Test-Path $candidate) {
      return $candidate
    }
  }

  return $null
}

Push-Location $projectRoot

try {
  if (-not (Test-Path (Join-Path $projectRoot "node_modules"))) {
    Write-Host "Installing dependencies..." -ForegroundColor Cyan
    & npm.cmd install
  }

  if (Test-ProjectAlreadyRunning -Url $projectUrl) {
    Write-Host "Next.js dev server is already running for this project." -ForegroundColor Green
  }
  elseif (Test-PortOccupiedByDifferentApp -Url $projectUrl) {
    throw "Port $Port is already in use by another process. Free the port or run: .\start-project.ps1 -Port 3001"
  }
  else {
    Remove-Item $stdoutLog, $stderrLog -ErrorAction SilentlyContinue

    $process = Start-Process `
      -FilePath "npm.cmd" `
      -ArgumentList "run", "dev" `
      -WorkingDirectory $projectRoot `
      -RedirectStandardOutput $stdoutLog `
      -RedirectStandardError $stderrLog `
      -PassThru

    $serverReady = $false

    for ($attempt = 0; $attempt -lt 40; $attempt++) {
      Start-Sleep -Milliseconds 750

      if (Test-ProjectAlreadyRunning -Url $projectUrl) {
        $serverReady = $true
        break
      }

      if ($process.HasExited) {
        break
      }
    }

    if (-not $serverReady) {
      $stderrOutput = if (Test-Path $stderrLog) { Get-Content $stderrLog -Raw } else { "" }
      $stdoutOutput = if (Test-Path $stdoutLog) { Get-Content $stdoutLog -Raw } else { "" }

      throw "The dev server did not start correctly.`nSTDOUT:`n$stdoutOutput`nSTDERR:`n$stderrOutput"
    }

    Write-Host "Next.js dev server started successfully (PID $($process.Id))." -ForegroundColor Green
  }

  if (-not $NoOpen) {
    $chromePath = Get-ChromePath

    if ($chromePath) {
      Start-Process -FilePath $chromePath -ArgumentList $projectUrl | Out-Null
      Write-Host "Opened in Google Chrome: $projectUrl" -ForegroundColor Cyan
    }
    else {
      Start-Process $projectUrl | Out-Null
      Write-Host "Google Chrome was not found. Opened in the default browser: $projectUrl" -ForegroundColor Yellow
    }
  }
  else {
    Write-Host "Server ready at $projectUrl" -ForegroundColor Cyan
  }

  Write-Host "Output log: $stdoutLog"
  Write-Host "Error log: $stderrLog"
}
finally {
  Pop-Location
}
