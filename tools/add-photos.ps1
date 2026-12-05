param([string]$Site, [string]$Folder, [string]$Ref, [string[]]$Files, [int]$Start = 1, [double]$Fill = 0.55)
# Crops photos sent in chat to the ring standard and saves them as REF.jpg / REF-N.jpg starting at position $Start.
$stage = "$env:TEMP\sgb\addstage"; if (Test-Path $stage) { Remove-Item $stage -Recurse -Force -Confirm:$false }
New-Item -ItemType Directory "$stage\in" | Out-Null
$i = $Start; foreach ($f in $Files) { Copy-Item $f "$stage\in\$Ref--$i.jpg"; $i++ }
& "$env:TEMP\sgb\crop.ps1" -Fill $Fill -Max 1200 -Src "$stage\in" -Dest "$stage\out" | Out-Null
foreach ($f in Get-ChildItem "$stage\out" -File) {
  $n = [int]($f.BaseName -replace '^.*--', '')
  $name = if ($n -eq 1) { "$Ref.jpg" } else { "$Ref-$n.jpg" }
  Copy-Item $f.FullName "$Site\images\$Folder\$name" -Force; $name
}
