#Requires -Version 5.1
<#
.SYNOPSIS
    Fail-closed, redacted Gitleaks secret scanning wrapper.
.DESCRIPTION
    Supports dir, staged, history, and explicitly scoped path scans.
    Always passes --redact and never exposes matched secret values.
    Exit codes: 0 = PASS (no leaks), 1 = FAIL (leaks detected), 2 = BLOCKED (scanner unavailable or error).
#>

[CmdletBinding()]
param(
    [ValidateSet('dir', 'staged', 'history', 'path')]
    [string]$Mode = 'dir',
    [string]$Target = '.',
    [string]$ConfigPath = '',
    [string]$GitleaksBinary = 'gitleaks'
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
if ([string]::IsNullOrWhiteSpace($ConfigPath)) {
    $ConfigPath = Join-Path $repoRoot '.gitleaks.toml'
}

$cmdInfo = Get-Command -Name $GitleaksBinary -ErrorAction SilentlyContinue
if (-not $cmdInfo) {
    Write-Output "[BLOCKED] Mandatory secret scanner '$GitleaksBinary' not found on PATH. Publication must remain blocked."
    exit 2
}

if (-not (Test-Path -LiteralPath $ConfigPath)) {
    Write-Output "[BLOCKED] Gitleaks configuration not found at '$ConfigPath'. Failing closed."
    exit 2
}

$glArgs = @()
switch ($Mode) {
    'dir' {
        $glArgs = @('dir', $Target, '--config', $ConfigPath, '--redact', '--no-banner')
    }
    'path' {
        if (-not (Test-Path -LiteralPath $Target)) {
            Write-Output "[BLOCKED] Target path '$Target' does not exist."
            exit 2
        }
        $glArgs = @('dir', $Target, '--config', $ConfigPath, '--redact', '--no-banner')
    }
    'staged' {
        $glArgs = @('git', '--staged', '--config', $ConfigPath, '--redact', '--no-banner')
    }
    'history' {
        $glArgs = @('git', '--config', $ConfigPath, '--redact', '--no-banner')
    }
}

$prevEap = $ErrorActionPreference
$ErrorActionPreference = 'Continue'
try {
    $outputLines = & $cmdInfo.Source @glArgs 2>&1
    $exitCode = $LASTEXITCODE
} finally {
    $ErrorActionPreference = $prevEap
}

# Sanitize output: report only high-level summary / rule / file metadata (never print Secret: raw values)
$safeLines = @()
foreach ($line in $outputLines) {
    $text = [string]$line
    if ($text -match '^\s*(Secret|Match)\s*:') { continue }
    $safeLines += $text
}

if ($exitCode -eq 0) {
    $summary = ($safeLines | Where-Object { $_ -match 'scanned|no leaks found|commits scanned' }) -join ' | '
    Write-Output "[PASS] Gitleaks ($Mode): no leaks found. $summary"
    exit 0
} elseif ($exitCode -eq 1) {
    Write-Output "[FAIL] Gitleaks ($Mode): potential secret findings detected (redacted metadata only; raw values suppressed)."
    foreach ($s in ($safeLines | Where-Object { $_ -match 'Finding|RuleID|File|StartLine|leaks found' })) {
        Write-Output "  $s"
    }
    exit 1
} else {
    Write-Output "[BLOCKED] Gitleaks ($Mode) exited unexpectedly with code $exitCode. Failing closed."
    exit 2
}
