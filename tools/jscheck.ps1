param([string[]]$Files)
# Rough JS structure check: walks the code skipping strings, template literals, regexes (basic) and comments,
# and reports unbalanced brackets with the line they were opened on.
foreach ($f in $Files) {
  $s = [IO.File]::ReadAllText((Resolve-Path $f), [Text.Encoding]::UTF8)
  $stack = New-Object System.Collections.Stack; $line = 1; $i = 0; $n = $s.Length; $err = $null
  $tmplDepth = New-Object System.Collections.Stack
  $pairs = @{ ')' = '('; ']' = '['; '}' = '{' }
  while ($i -lt $n -and -not $err) {
    $c = $s[$i]
    if ($c -eq "`n") { $line++; $i++; continue }
    if ($c -eq '/' -and $i + 1 -lt $n -and $s[$i + 1] -eq '/') { while ($i -lt $n -and $s[$i] -ne "`n") { $i++ }; continue }
    if ($c -eq '/' -and $i + 1 -lt $n -and $s[$i + 1] -eq '*') { $i += 2; while ($i + 1 -lt $n -and -not ($s[$i] -eq '*' -and $s[$i + 1] -eq '/')) { if ($s[$i] -eq "`n") { $line++ }; $i++ }; $i += 2; continue }
    if ($c -eq '"' -or $c -eq "'") {
      $q = $c; $i++
      while ($i -lt $n -and $s[$i] -ne $q) { if ($s[$i] -eq '\') { $i++ }; if ($s[$i] -eq "`n") { $err = "unterminated string on line $line" }; $i++ }
      $i++; continue
    }
    if ($c -eq '`' -or ($c -eq '}' -and $tmplDepth.Count -gt 0 -and $stack.Count -eq $tmplDepth.Peek())) {
      if ($c -eq '}') { [void]$tmplDepth.Pop() }
      $i++
      while ($i -lt $n -and $s[$i] -ne '`') {
        if ($s[$i] -eq '\') { $i += 2; continue }
        if ($s[$i] -eq "`n") { $line++ }
        if ($s[$i] -eq '$' -and $i + 1 -lt $n -and $s[$i + 1] -eq '{') { $tmplDepth.Push($stack.Count); $i += 2; break }
        $i++
      }
      if ($i -lt $n -and $s[$i] -eq '`') { $i++ }
      continue
    }
    if ('([{'.Contains([string]$c)) { $stack.Push(@($c, $line)) }
    elseif (')]}'.Contains([string]$c)) {
      if ($stack.Count -eq 0) { $err = "unexpected '$c' on line $line" }
      else { $top = $stack.Pop(); if ($top[0] -ne $pairs[[string]$c]) { $err = "'$c' on line $line closes '$($top[0])' from line $($top[1])" } }
    }
    $i++
  }
  if (-not $err -and $stack.Count) { $top = $stack.Peek(); $err = "'$($top[0])' opened on line $($top[1]) never closed" }
  if ($err) { "$f : PROBLEM: $err" } else { "$f : brackets balanced ($line lines)" }
}
