param([string]$Site, [string]$Out)
$u8 = New-Object Text.UTF8Encoding $false
function Read8($p) { [IO.File]::ReadAllText((Join-Path $Site $p), [Text.Encoding]::UTF8) }

$pages = @{ home = 'index.html'; shop = 'shop.html'; product = 'product.html'; basket = 'basket.html'; wishlist = 'wishlist.html';
            stories = 'stories.html'; story = 'story.html'; bespoke = 'bespoke.html'; about = 'about.html'; contact = 'contact.html' }
$templates = foreach ($k in $pages.Keys) {
  $html = Read8 $pages[$k]
  $m = [regex]::Match($html, '(?s)<main id="main">.*?</main>')
  if (-not $m.Success) { throw "No <main> in $($pages[$k])" }
  "<template id=""tpl-$k"">$($m.Value)</template>"
}

$router = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'router.js'), [Text.Encoding]::UTF8)
$page = @"
<title>Simon Gorgin Website Preview</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Jost:ital,wght@0,300;0,400;1,300&display=swap" rel="stylesheet">
<style>
$(Read8 'css/style.css')
</style>
$($templates -join "`n")
<div id="app"></div>
<script>
$router
</script>
<script>
$(Read8 'js/config.js')
</script>
<script>
$(Read8 'js/data.js')
</script>
<script>
// PREVIEW_TRIM: the preview host holds at most 511 files, so newer sections show the main photo + one extra here.
SG_PRODUCTS.forEach(function (p) {
  var max = p.category === "beads" ? 1 : p.category === "preloved-earrings" ? 2 : 99;
  p.images = p.images.filter(function (src) { var m = src.match(/-(\d+)\.jpg$/); return !m || +m[1] <= max; });
});
</script>
<script>
$(Read8 'js/site.js')
</script>
"@
[IO.File]::WriteAllText($Out, $page, $u8)
"{0:N0} KB" -f ((Get-Item $Out).Length / 1KB)
