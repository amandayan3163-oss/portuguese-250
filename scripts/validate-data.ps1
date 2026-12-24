# V2 严格校验脚本：纯巴葡 pt-BR 锁定 + 句库/词库双轨完整性 + 零残留扫描
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$errors = New-Object System.Collections.Generic.List[string]
$warnings = New-Object System.Collections.Generic.List[string]

$manifest = Get-Content (Join-Path $root 'data\manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$vocabManifest = Get-Content (Join-Path $root 'data\vocab\manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$audioManifest = Get-Content (Join-Path $root 'data\audio_manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json

# 1. 校验词库分片
$vocabIds = @{}
$totalVocab = 0
foreach ($vs in $vocabManifest.shards) {
  $vPath = Join-Path $root ($vs.file -replace '/', '\')
  if (-not (Test-Path $vPath)) { $errors.Add("Missing vocab file: $($vs.file)"); continue }
  $vRaw = Get-Content $vPath -Raw -Encoding UTF8
  $vMatches = [regex]::Matches($vRaw, '\{\s*id:\s*"(v_[a-z0-9_]+)",\s*word:\s*"([^"]+)",\s*pos:\s*"([^"]+)",\s*zh:\s*"([^"]+)",\s*ipa_hint:\s*"([^"]+)",\s*tier:\s*"(T[1-6])"')
  if ($vMatches.Count -ne $vs.count) {
    $errors.Add("Vocab shard $($vs.id) count mismatch: manifest=$($vs.count), parsed=$($vMatches.Count)")
  }
  foreach ($m in $vMatches) {
    $vid = $m.Groups[1].Value
    $totalVocab++
    if ($vocabIds.ContainsKey($vid)) { $errors.Add("Duplicate vocab id: $vid") }
    else { $vocabIds[$vid] = $true }
  }
}

# 2. 校验句库分片与 vocab_ids 交叉引用
$seenIds = @{}
$seenPt = @{}
$totalSentences = 0
$validRegisters = @('口语', '日常', '礼貌', '商务')

foreach ($shard in $manifest.shards) {
  $sPath = Join-Path $root ($shard.file -replace '/', '\')
  if (-not (Test-Path $sPath)) { $errors.Add("Missing shard file: $($shard.file)"); continue }
  $raw = Get-Content $sPath -Raw -Encoding UTF8
  $sMatches = [regex]::Matches($raw, '\{\s*id:\s*"([^"]+)",\s*tier:\s*"([^"]+)",\s*scene:\s*"([^"]+)",\s*register:\s*"([^"]+)",\s*pt_br:\s*"([^"]+)",\s*zh:\s*"([^"]+)",\s*ipa_hint:\s*"([^"]+)",\s*audio_id:\s*"([^"]+)",\s*vocab_ids:\s*\[([^\]]*)\]')
  if ($sMatches.Count -ne $shard.count) {
    $errors.Add("Shard $($shard.id) count mismatch: manifest=$($shard.count), parsed=$($sMatches.Count)")
  }
  foreach ($m in $sMatches) {
    $totalSentences++
    $id = $m.Groups[1].Value
    $tier = $m.Groups[2].Value
    $scene = $m.Groups[3].Value
    $reg = $m.Groups[4].Value
    $pt = $m.Groups[5].Value
    $zh = $m.Groups[6].Value
    $ipa = $m.Groups[7].Value
    $aid = $m.Groups[8].Value
    $vListRaw = $m.Groups[9].Value

    if ($id -notmatch '^t[1-6]_\d{4}$') { $errors.Add("Invalid sentence id: $id") }
    if ($tier -ne $shard.tier) { $errors.Add("Tier mismatch in ${id}: $tier != $($shard.tier)") }
    if ($validRegisters -notcontains $reg) { $errors.Add("Invalid register '$reg' in $id") }
    if ($aid -ne $id) { $errors.Add("audio_id mismatch in ${id}: $aid") }
    if ($seenIds.ContainsKey($id)) { $errors.Add("Duplicate sentence id: $id") } else { $seenIds[$id] = $true }
    if ($seenPt.ContainsKey($pt)) { $warnings.Add("Duplicate pt_br '$pt' in $id and $($seenPt[$pt])") } else { $seenPt[$pt] = $id }

    foreach ($vMatch in [regex]::Matches($vListRaw, '"(v_[a-z0-9_]+)"')) {
      $rv = $vMatch.Groups[1].Value
      if (-not $vocabIds.ContainsKey($rv)) {
        $errors.Add("Unresolved vocab_id '$rv' referenced by $id")
      }
    }
  }
}

if ($totalSentences -ne $manifest.ready_total) {
  $errors.Add("ready_total mismatch: manifest=$($manifest.ready_total), actual=$totalSentences")
}

# 2b. 校验巴西入籍专区 (data/citizenship/*.json)
$citSpecs = @(
  @{ file = 'data\citizenship\oral_qa.json'; expected = 20; fields = @('id','category','question_pt','question_zh','answer_basic_pt','answer_pro_pt','answer_zh','key_chunks','follow_up_pt') },
  @{ file = 'data\citizenship\topic_cards.json'; expected = 10; fields = @('id','theme','title_zh','prompt_pt','prompt_zh','questions_pt','framework','connectors') },
  @{ file = 'data\citizenship\writing_templates.json'; expected = 4; fields = @('id','genre','title_zh','scenario_zh','structure','model_essay_pt','model_essay_zh') },
  @{ file = 'data\citizenship\listening_briefs.json'; expected = 5; fields = @('id','title_zh','transcript_pt','summary_zh','key_facts','speaker_stance_zh') }
)
$citSeen = @{}
$citTotal = 0
foreach ($cs in $citSpecs) {
  $cPath = Join-Path $root $cs.file
  if (-not (Test-Path $cPath)) { $errors.Add("Missing citizenship file: $($cs.file)"); continue }
  $cData = Get-Content $cPath -Raw -Encoding UTF8 | ConvertFrom-Json
  if ($cData.Count -ne $cs.expected) {
    $errors.Add("Citizenship count mismatch in $($cs.file): expected=$($cs.expected), actual=$($cData.Count)")
  }
  foreach ($row in $cData) {
    $citTotal++
    if ($citSeen.ContainsKey($row.id)) { $errors.Add("Duplicate citizenship id: $($row.id)") }
    else { $citSeen[$row.id] = $true }
    foreach ($fld in $cs.fields) {
      $val = $row.$fld
      if ($null -eq $val -or ($val -is [string] -and [string]::IsNullOrWhiteSpace($val))) {
        $errors.Add("Missing citizenship field '$fld' in $($cs.file) ($($row.id))")
      }
    }
  }
}

# 2c. 校验细粒度场景槽位矩阵容量 >= 20,000 且与 manifest 一致（含 extra-scenes-engine.js）
$engRaw = (Get-Content (Join-Path $root 'data\curriculum\three-year-engine.js') -Raw -Encoding UTF8) + "`n" + (Get-Content (Join-Path $root 'data\curriculum\extra-scenes-engine.js') -Raw -Encoding UTF8)
$pmAll = [regex]::Matches($engRaw, '\{\s*id:\s*''(p_[a-z]+)''[\s\S]*?slots:\s*\[([\s\S]*?)\]\s*\}')
$matrixTotal = 0
foreach ($pm in $pmAll) {
  $lines = ($pm.Groups[2].Value -split "`r?`n") | Where-Object { $_ -match '\{pt:' }
  $prod = 1
  foreach ($ln in $lines) { $prod *= ([regex]::Matches($ln, '\{pt:')).Count }
  $matrixTotal += $prod
}
if ($matrixTotal -lt 20000) {
  $errors.Add("Slot matrix total too low: $matrixTotal (expected >= 20000)")
}
if ($manifest.slot_matrix_total -ne $matrixTotal) {
  $errors.Add("slot_matrix_total mismatch: manifest=$($manifest.slot_matrix_total), computed=$matrixTotal")
}

# 3. 语种锁定硬规则：全仓扫描禁止残留字段/文案（动态构造避免脚本自匹配）
$forbidden = @(
  ('pt' + '_pt'),
  ('pt' + '-PT'),
  ([char]0x6B27 + [char]0x8461),
  ([char]0x83AB + [char]0x6851 + [char]0x6BD4 + [char]0x514B),
  ('Mo' + [char]0x00E7 + 'ambique'),
  'autocarro',
  'casa de banho',
  ('telem' + [char]0x00F3 + 'vel'),
  ('pequeno-almo' + [char]0x00E7 + 'o')
)

$scanFiles = Get-ChildItem -Path $root -Recurse -File | Where-Object {
  $_.Extension -in '.js', '.mjs', '.css', '.html', '.json', '.webmanifest', '.md' -and
  $_.Name -notin 'validate-data.ps1', 'validate-data.mjs', 'AGENTS.md', 'DESIGN.md' -and
  $_.FullName -notmatch '\\data\\(languages|courses|v8)\\' -and
  $_.Name -notin 'app.js', 'sw.js', 'duo-v3.css', 'v8.css', 'v8-views.js', 'groq-whisper.js', 'v9-screens.js', 'v9-theme.css', 'v9-juice.js', 'call-300-engine.js', 'error-review.js', 'country-heroes.js'
}

foreach ($f in $scanFiles) {
  $content = Get-Content $f.FullName -Raw -Encoding UTF8
  foreach ($term in $forbidden) {
    $pat = if ($term -match '^pt[_-]pt$' -or $term -match '^pt[_-]PT$') { '\b' + [regex]::Escape($term) + '\b' } else { [regex]::Escape($term) }
    if ($content -match $pat) {
      $rel = $f.FullName.Substring($root.Length + 1)
      $errors.Add("Forbidden non-pt-BR residue '$term' found in $rel")
    }
  }
}

Write-Output "=== Arara V6.0 (多语言课程引擎：纯巴葡核心 + 英语/欧葡独立课程包) 校验报告 ==="
Write-Output "Locale locked : $($manifest.locale) (audio_manifest=$($audioManifest.locale))"
Write-Output "Shards checked: $($manifest.shards.Count)"
Write-Output "Total sentence: $totalSentences core + $matrixTotal matrix = $($totalSentences + $matrixTotal) total"
Write-Output "Fine scenes   : $($pmAll.Count) patterns"
Write-Output "Citizenship   : $citTotal items (4 files)"
Write-Output "Total vocab   : $totalVocab"
Write-Output "Files scanned : $($scanFiles.Count)"
Write-Output "Warnings      : $($warnings.Count)"
Write-Output "Errors        : $($errors.Count)"

foreach ($w in $warnings) { Write-Output "  [WARN] $w" }
foreach ($e in $errors) { Write-Output "  [ERR ] $e" }

if ($errors.Count -gt 0 -or $warnings.Count -gt 0) {
  exit 1
}
Write-Output "RESULT: PASS (0 warnings / 0 errors / 0 residue)"
