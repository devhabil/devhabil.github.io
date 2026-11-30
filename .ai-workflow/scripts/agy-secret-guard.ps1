#Requires -Version 5.1
<#
.SYNOPSIS
    Antigravity PreToolUse security guard (fail-closed) blocking sensitive file
    access and indirect secret/environment dumping commands.
.NOTES
    Defense-in-depth guardrail only; command-pattern filtering is NOT equivalent
    to an OS-level terminal sandbox.
#>

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Emit-Decision {
    param(
        [Parameter(Mandatory = $true)][ValidateSet('deny', 'ask', 'allow')][string]$Decision,
        [string]$Reason = ''
    )
    $obj = [ordered]@{ decision = $Decision }
    if ($Reason) { $obj.reason = $Reason }
    [Console]::Out.WriteLine(($obj | ConvertTo-Json -Compress))
    exit 0
}

function Normalize-PathString {
    param([string]$RawPath)
    if ([string]::IsNullOrWhiteSpace($RawPath)) { return '' }
    $p = $RawPath.Trim().Trim('"', "'")
    $p = $p -replace '^file:///+', ''
    $p = $p -replace '\\', '/'
    $isHome = $p.StartsWith('~/')
    $isAbs = $p.StartsWith('/') -or ($p -match '^[A-Za-z]:/')
    $prefix = ''
    if ($isHome) {
        $prefix = '~/'
        $p = $p.Substring(2)
    } elseif ($p -match '^([A-Za-z]:/)(.*)$') {
        $prefix = $Matches[1].ToLowerInvariant()
        $p = $Matches[2]
    } elseif ($isAbs) {
        $prefix = '/'
        $p = $p.TrimStart('/')
    }

    $stack = New-Object System.Collections.Generic.List[string]
    foreach ($seg in ($p -split '/')) {
        if ([string]::IsNullOrEmpty($seg) -or $seg -eq '.') { continue }
        if ($seg -eq '..') {
            if ($stack.Count -gt 0 -and $stack[$stack.Count - 1] -ne '..') {
                $stack.RemoveAt($stack.Count - 1)
            } elseif (-not $isAbs -and -not $isHome) {
                $stack.Add('..')
            }
            continue
        }
        $stack.Add($seg.ToLowerInvariant())
    }
    return ($prefix + ($stack -join '/'))
}

function Test-SensitivePath {
    param([string]$RawPath)
    $norm = Normalize-PathString -RawPath $RawPath
    if ([string]::IsNullOrEmpty($norm)) { return $true }

    # Block private global AI/cloud/SSH directories regardless of filename
    if ($norm -match '(^|/)(\.gemini|\.aws|\.ssh|\.kube|\.claude|\.cursor)(/|$)') {
        return $true
    }

    # Block documented GitHub CLI credential stores (POSIX & Windows, case-insensitive)
    if ($norm -match '(^|/)(gh|github cli)/hosts\.ya?ml$') {
        return $true
    }

    $leaf = ($norm -split '/')[-1]

    # Permit explicitly sanitized example templates only (root or nested)
    if ($leaf -match '^\.env\.(example|template|sample)$') {
        return $false
    }

    # Block environment files (root, nested, variants, suffix *.env)
    if ($leaf -eq '.env' -or $leaf -match '^\.env\..+$' -or $leaf -match '^.+\.env$') {
        return $true
    }

    # Block private keys, auth stores, DB dumps, local secret configs
    $blockedPatterns = @(
        '\.(pem|key|p12|pfx|jks|keystore|dump|pgdump|sqlite|sqlite3|db)$',
        '\.sql\.(bak|gz)$',
        '^(id_rsa|id_ed25519|oauth_creds\.json|google_accounts\.json|credentials\.json|mcp_oauth_tokens\.json|\.npmrc|\.pypirc|dump\.rdb|settings\.local\.json|mcp_config\.local\.json|mcp_config\.json)$',
        '^secrets\.(json|ya?ml)$',
        'service-account.*\.json$',
        '\.secrets\.',
        '\.local\.(json|ya?ml|toml|env)$'
    )
    foreach ($pat in $blockedPatterns) {
        if ($leaf -match $pat) { return $true }
    }
    return $false
}

function Test-SensitiveCommand {
    param([string]$Cmd)
    if ([string]::IsNullOrWhiteSpace($Cmd)) { return $true }

    # Allow explicit references ONLY to sanitized .env example files when no other sensitive patterns match
    $sanitized = $Cmd -replace '(?i)\.env\.(example|template|sample)\b', '<SAFE_ENV_EXAMPLE>'

    $blockedCmdPatterns = @(
        # Environment variable enumeration or dumping
        '(?i)\b(Get-ChildItem|gci|dir|ls)\s+(?:Env:|env:)',
        '(?i)\b(printenv|export\s+-p)\b',
        '(?i)(^|[;&|]\s*)set\s*($|[;&|])',
        '(?i)\bcmd(\.exe)?\s+/c\s+set\b',
        '(?i)\$env:[A-Za-z0-9_]*(KEY|SECRET|PASS|PWD|TOKEN|CRED|DSN|DATABASE_URL)',
        '(?i)(\$\{?|%)(GH_TOKEN|GITHUB_TOKEN)(\}|%|\b)',
        '(?i)\[Environment\]::GetEnvironmentVariable',
        # GitHub CLI token extraction commands (preserves read-only gh repo/run/pr/issue & plain gh auth status)
        '(?i)(^|[\s"''&|;\\/])gh(\.exe)?["'']?\s+auth\s+token(\s|$|[;&|>()\"''])',
        '(?i)(^|[\s"''&|;\\/])gh(\.exe)?["'']?\s+auth\s+status\b[^;&|]*(\s--show-token\b|\s-t(\s|$|[;&|>()\"'']))',
        # Direct or indirect reads of .env, keys, credential stores, GitHub CLI hosts.yml, or private global dirs
        '(?i)(^|[\s"''=/\\])\.env(\.[A-Za-z0-9_-]+)?($|[\s"''&|;>()])',
        '(?i)(^|[\s"''=/\\])(gh|github\s+cli)[\\/]hosts\.ya?ml($|[\s"''&|;>()])',
        '(?i)\b(oauth_creds\.json|google_accounts\.json|credentials\.json|mcp_oauth_tokens\.json|id_rsa|id_ed25519)\b',
        '(?i)[~\\/]\.(gemini|aws|ssh|kube)[\\/]',
        '(?i)\.(pem|key|p12|pfx|dump|pgdump|sqlite3?)\b'
    )
    foreach ($pat in $blockedCmdPatterns) {
        if ($sanitized -match $pat) { return $true }
    }
    return $false
}

try {
    $raw = [Console]::In.ReadToEnd()
    if ([string]::IsNullOrWhiteSpace($raw)) {
        Emit-Decision -Decision 'deny' -Reason 'Security guard fail-closed: empty PreToolUse payload.'
    }

    $payload = $raw | ConvertFrom-Json
    if (-not $payload -or -not $payload.toolCall -or -not $payload.toolCall.name) {
        Emit-Decision -Decision 'deny' -Reason 'Security guard fail-closed: missing toolCall metadata.'
    }

    $toolName = ([string]$payload.toolCall.name).ToLowerInvariant()
    $argsObj = $payload.toolCall.args

    $readTools = @('read_file', 'view_file')
    $writeTools = @('write_file', 'edit_file', 'write_to_file', 'replace_file_content')

    if ($readTools -contains $toolName -or $writeTools -contains $toolName) {
        $candidatePaths = @()
        if ($argsObj) {
            foreach ($prop in @('Path', 'AbsolutePath', 'TargetFile', 'path', 'file_path')) {
                if ($argsObj.PSObject.Properties.Name -contains $prop) {
                    $val = [string]$argsObj.$prop
                    if (-not [string]::IsNullOrWhiteSpace($val)) { $candidatePaths += $val }
                }
            }
        }
        if ($candidatePaths.Count -eq 0) {
            Emit-Decision -Decision 'deny' -Reason 'Security guard fail-closed: file tool missing path argument.'
        }
        foreach ($cp in $candidatePaths) {
            if (Test-SensitivePath -RawPath $cp) {
                Emit-Decision -Decision 'deny' -Reason 'Blocked by agy-secret-guard: access to sensitive or private file path is prohibited.'
            }
        }
        if ($readTools -contains $toolName) {
            Emit-Decision -Decision 'allow'
        }
        Emit-Decision -Decision 'ask' -Reason 'Passed secret-guard pre-check; standard write approval applies.'
    }

    if ($toolName -eq 'run_command') {
        $cmdLine = ''
        if ($argsObj) {
            foreach ($prop in @('CommandLine', 'command', 'Command')) {
                if ($argsObj.PSObject.Properties.Name -contains $prop) {
                    $cmdLine = [string]$argsObj.$prop
                    break
                }
            }
        }
        if (Test-SensitiveCommand -Cmd $cmdLine) {
            Emit-Decision -Decision 'deny' -Reason 'Blocked by agy-secret-guard: command attempts sensitive file read, token extraction, or environment enumeration.'
        }
        # Never weaken Windows 10 manual approval: always keep ask for permitted commands
        Emit-Decision -Decision 'ask' -Reason 'Passed secret-guard pre-check; manual command approval remains mandatory.'
    }

    # Unknown matched tool -> fail-closed
    Emit-Decision -Decision 'deny' -Reason "Security guard fail-closed: unrecognized matched tool '$toolName'."
} catch {
    Emit-Decision -Decision 'deny' -Reason 'Security guard fail-closed: malformed JSON or internal execution error.'
}
