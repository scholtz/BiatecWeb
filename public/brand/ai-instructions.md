# Biatec brand instructions for AI agents (v2)

Follow these instructions when you design, restyle or write code for Biatec or any Biatec product.
The human-readable version is at https://www.biatec.io/branding.

## Rules

1. Use the official SVG files. Never redraw, trace, retype or generate the logo, the emblem or the lettering.
2. Use only v2 files: their names contain `-v2`, apart from `biatec-emblem.svg` and `font.svg`, which are also v2. Files such as `wallet.svg` or `biatec.svg` are the retired v1 logos. Replace them wherever you find them.
3. Do not change a logo's proportions, colors, gradient or letter spacing. Do not rotate it, outline it or add effects.
4. Use one product palette per product. Do not mix palettes or invent colors.
5. If a file or value you need is not listed here, ask the user. Do not guess.

## Files

Base URL for downloads:

`https://raw.githubusercontent.com/scholtz/BiatecWeb/main/src/assets/projects/`

| File | Use |
| --- | --- |
| `<slug>-v2-color.svg` | Color badge with its own background. The default choice. |
| `<slug>-v2.svg` | Single-color logo with a transparent background. |
| `biatec-emblem.svg` | Rider emblem only, single color. For tight spaces. |
| `<slug>-icon-v2-color.svg` | Square app icon in the product's colors. The source for favicons. |
| `font.svg` | The Biatec display alphabet, A to Z. |

Copy the files into the project. Do not hotlink them: the files on `main` can change, and GitHub's raw file server is not meant for hosting site images.

## Which logo to use

- Header, landing page, README or social card: `<slug>-v2-color.svg`.
- Photo, video or patterned background: `<slug>-v2-color.svg`, because it brings its own background.
- Plain background where the logo must follow the theme: `<slug>-v2.svg`.
- Favicon, app icon or square avatar: `<slug>-icon-v2-color.svg`. Export the PNG and ICO sizes from it. For `apple-touch-icon.png`, remove the `rx` from the `rect` first, because iOS rounds the corners itself.
- Smaller than 120 px wide: `biatec-emblem.svg`, at least 24 px high.
- Keep clear space on every side of at least 10 % of the logo's height.

## Embedding

Color badge, always as an image:

```html
<img src="/brand/wallet-v2-color.svg" alt="Biatec Wallet" height="48" />
```

The single-color files are filled with `var(--primary-color)`. That variable only resolves when the SVG is inlined in the page. In an `<img>`, or opened as a file, they render black. To color one:

- Use it as a CSS mask:

```css
.logo {
  aspect-ratio: 915 / 180; /* 660 / 180 for biatec-v2.svg */
  height: 48px;
  background: #0a6b43;
  -webkit-mask: url('/brand/wallet-v2.svg') left center / contain no-repeat;
  mask: url('/brand/wallet-v2.svg') left center / contain no-repeat;
}
```

- Or inline the SVG and set `--primary-color` on a parent element.
- Or, for a static file, replace every `var(--primary-color)` with a hex value from the palette.

Give a masked logo `role="img"` and an `aria-label`. When you inline several logos on one page, remove their `id` attributes, because the files share ids. This applies to the single-color files only: the color badges need their ids for the gradients, so use them as images.

The single-color product files share a 915 x 180 canvas, so short names have empty space on the right. Align them left.

## Palette

| Product | Slug | Start | Mid | End | Tint | Emblem top | Emblem bottom |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Biatec | `biatec` | `#0b1f5c` | `#1238a8` | `#1d8fe0` | `#ffffff` | `#ffffff` | `#a9d4ff` |
| Biatec Wallet | `wallet` | `#03301f` | `#0a6b43` | `#19b36b` | `#adf2cd` | `#f2fff8` | `#94edbf` |
| Biatec DEX | `dex` | `#1f0a4d` | `#4a1fa8` | `#8b4df5` | `#d9c8ff` | `#faf7ff` | `#cdb5ff` |
| Biatec Identity | `identity` | `#062b47` | `#0a5a8f` | `#18a3e6` | `#b0e2ff` | `#f2faff` | `#96d8ff` |
| Biatec Scan | `scan` | `#0a1220` | `#0f3a4d` | `#0f93ad` | `#9aeaf8` | `#f0fdff` | `#7fe3f5` |
| Biatec Gold | `gold` | `#2b1c03` | `#7a5208` | `#d9a019` | `#ffe08a` | `#fffbea` | `#ffd966` |
| Biatec NFTs | `nfts` | `#3a0a45` | `#8a1687` | `#e0358f` | `#ffc9e6` | `#fff5fb` | `#ffb8de` |
| Biatec Scheduler | `scheduler` | `#451505` | `#a3380a` | `#f07a1a` | `#ffd9ad` | `#fff8f0` | `#ffcf99` |
| Biatec Accounting | `accounting` | `#042f2e` | `#0b5c58` | `#14a394` | `#99f1e1` | `#f0fdfa` | `#7ee8d6` |
| Biatec Audits | `audits` | `#111433` | `#262b7a` | `#4f58d6` | `#c0c6ff` | `#f5f6ff` | `#aab3ff` |
| Biatec Studio | `studio` | `#450a17` | `#9c1230` | `#ed3b5c` | `#ffc4ce` | `#fff5f6` | `#ffb3c0` |

- Badge gradient: Start at 0 %, Mid at 55 %, End at 100 %, from top left to bottom right.
- Mid is the product's main color: primary buttons, links on white, and `--primary-color` on light backgrounds. White text on Mid passes WCAG AA for every product.
- Use Tint for `--primary-color`, links and accents on dark backgrounds.
- Do not put small white text on End. For most products the contrast is too low.

```css
/* Example: Biatec Wallet */
:root {
  --brand-start: #03301f;
  --brand-mid: #0a6b43;
  --brand-end: #19b36b;
  --brand-tint: #adf2cd;
  --brand-gradient: linear-gradient(135deg, var(--brand-start), var(--brand-mid) 55%, var(--brand-end));
}
```

## Lettering

- `font.svg` is a sheet of vector glyphs, not an installable font. It holds the capitals A to Z only: no lowercase, digits or punctuation.
- Use it only for product names in a logo. Never set body text, headings or buttons in it, and never replace it with a similar font.
- For all other text use Inter, falling back to the system sans-serif: `Inter, system-ui, sans-serif`.

## Adding a new product logo

Do this only when the user asks for a new product. Confirm the name and palette with the user first.

1. Copy `wallet-v2-color.svg` and `wallet-v2.svg` to `<slug>-v2-color.svg` and `<slug>-v2.svg`. Keep the emblem and the BIATEC wordmark exactly as they are.
2. Replace the glyphs in `<g id="product-name">` with glyphs from `font.svg`. Keep its `translate(216 90) scale(0.45)`.
3. Place the first glyph at x = 0. Each next glyph starts at the previous x + the previous glyph's `data-advance` + 24. The existing logos tighten two pairs: 2 instead of 24 between W and A, and 18 instead of 24 between T and Y.
4. Let N be the last glyph's x plus its `data-advance`. The badge width is W = 265.35 + 0.45 x N, but not less than 499.3.
5. In the color file, use W for the `viewBox`, both kinds of `rect` (background and clip path) and the `x2` of the `-bg` gradient. Set the glow's `cx` to W - 90 and its `r` to the larger of 330 and 0.55 x W.
6. Shift both diagonal shine paths by the change in W. They start at x = W - 330 and x = W - 235.
7. Rename the `wallet-v2c-` ids and every reference to them to `<slug>-v2c-`. Update every `aria-label`.
8. Replace the colors with the new palette: the three gradient stops, the halo, the emblem gradient and the wordmark tint. The halo uses End.
9. In the single-color file, keep the 915 wide `viewBox`. If the name is too long for it (216 + 0.45 x N is more than 905), ask the user.
10. Copy `wallet-icon-v2-color.svg` to `<slug>-icon-v2-color.svg`. Rename its ids and `aria-label`, and set the three background stops and the two emblem stops to the new palette. Change nothing else.
11. Render all three files and compare them with the Wallet files.

## Rebranding an existing product

1. Find every v1 logo, favicon, social image and hard-coded brand color in the project.
2. Copy in the v2 files for that product and replace each v1 logo. Export new favicons from the product's icon file.
3. Define the palette as CSS variables and use them in place of the old brand colors.
4. Keep the layout and copy unless the user asked to change them.
5. Check light and dark themes, a 390 px wide screen and text contrast (at least 4.5:1).
6. Report what you replaced and anything you could not replace.

## Image generators

Image models cannot reproduce the logo reliably. Generate the background without any logo or text, leave an empty area for it, and place the official SVG on top afterwards.
