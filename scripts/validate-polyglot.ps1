# Verify all 10 polyglot expansion languages have 40 scenes x 8 items x 8 intents x 8 tails = 20,480 sentences each
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$errors = New-Object System.Collections.Generic.List[string]

$files = @(
  @{ file = 'data\courses\packs\romance-pack.js'; packs = @('ES_PACK','FR_PACK','IT_PACK') },
  @{ file = 'data\courses\packs\germanic-sea-pack.js'; packs = @('EN_PACK','PTPT_PACK','DE_PACK','MS_PACK') },
  @{ file = 'data\courses\packs\asian-pack.js'; packs = @('JA_PACK','KO_PACK','TH_PACK') }
)

$totalPoly = 0
foreach ($spec in $files) {
  $raw = Get-Content (Join-Path $root $spec.file) -Raw -Encoding UTF8
  for ($i = 0; $i -lt $spec.packs.Count; $i++) {
    $name = $spec.packs[$i]
    $startPat = "export const $name\s*="
    $mStart = [regex]::Match($raw, $startPat)
    if (-not $mStart.Success) { $errors.Add("Missing $name in $($spec.file)"); continue }
    $nextIdx = $raw.Length
    if ($i + 1 -lt $spec.packs.Count) {
      $mNext = [regex]::Match($raw.Substring($mStart.Index + 10), "export const $($spec.packs[$i + 1])\s*=")
      if ($mNext.Success) { $nextIdx = $mStart.Index + 10 + $mNext.Index }
    }
    $block = $raw.Substring($mStart.Index, $nextIdx - $mStart.Index)

    $mIntents = [regex]::Match($block, 'intents:\s*\[([\s\S]*?)\]')
    $nIntents = ([regex]::Matches($mIntents.Groups[1].Value, '\{\s*t:')).Count

    $mTails = [regex]::Match($block, 'tails:\s*\[([\s\S]*?)\]')
    $nTails = ([regex]::Matches($mTails.Groups[1].Value, '\{\s*t:')).Count

    $mScenes = [regex]::Match($block, 'sceneWords:\s*\[([\s\S]*?)\n  \],')
    $sceneRows = ([regex]::Matches($mScenes.Groups[1].Value, '\[[^\]]+\]'))
    $nScenes = $sceneRows.Count
    $badRows = 0
    foreach ($sr in $sceneRows) {
      $items = ([regex]::Matches($sr.Value, "'[^']+'"))
      if ($items.Count -ne 8) { $badRows++; $errors.Add("$name has scene row with $($items.Count) items (expected 8): $($sr.Value.Substring(0, [Math]::Min(60, $sr.Value.Length)))") }
    }

    $cap = $nScenes * $nIntents * 8 * $nTails
    $totalPoly += $cap
    if ($nIntents -ne 8) { $errors.Add("$name intents=$nIntents (expected 8)") }
    if ($nTails -ne 8) { $errors.Add("$name tails=$nTails (expected 8)") }
    if ($nScenes -ne 40) { $errors.Add("$name scenes=$nScenes (expected 40)") }
    Write-Output "$name : $nScenes scenes x $nIntents intents x 8 words x $nTails tails = $cap sentences (badRows=$badRows)"
  }
}

Write-Output "Polyglot total (10 languages): $totalPoly"
Write-Output "Grand total with pt-BR (23333): $($totalPoly + 23333)"
if ($errors.Count -gt 0) {
  foreach ($e in $errors) { Write-Output "  [ERR] $e" }
  exit 1
}
Write-Output "POLYGLOT CHECK: PASS (0 errors)"
