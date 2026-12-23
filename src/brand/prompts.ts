export const instructionsPath = '/brand/ai-instructions.md'
const instructionsUrl = `https://www.biatec.io${instructionsPath}`

export interface BrandPrompt {
  title: string
  description: string
  text: string
}

export const brandPrompts: BrandPrompt[] = [
  {
    title: 'Rebrand an existing product',
    description: 'For a coding agent that has the product repository open.',
    text: `Rebrand this project to the Biatec v2 brand.
Product: <product name, for example Biatec Wallet>

First read ${instructionsUrl} and follow it exactly.
Replace every v1 logo, favicon and brand color with the v2 files and palette for this product.
Use the official SVG files. Do not redraw or generate a logo.
Keep the layout and copy as they are. When you finish, list what you replaced and anything you could not replace.`
  },
  {
    title: 'Create a logo for a new product',
    description: 'Builds the color badge, single-color logo and app icon from the official parts.',
    text: `Create the Biatec v2 logo files for a new product.
Product name: <name>
Color direction: <for example dark teal to light teal>

First read ${instructionsUrl} and follow the section "Adding a new product logo".
Build the name only from the glyphs in font.svg. Keep the emblem and the BIATEC wordmark unchanged.
Propose the palette and wait for my approval before you create the files.
Then render all three SVG files and compare them with the Biatec Wallet files.`
  },
  {
    title: 'Create a banner or social image',
    description: 'For an AI tool that designs or generates images.',
    text: `Create a <size, for example 1200 x 630> image for <product name>.
Message: <headline>

First read ${instructionsUrl} and use the palette of this product.
Do not draw or generate the logo. Leave an empty area for it and place the official color badge SVG there.
Set the text in Inter, not in the logo lettering.`
  }
]
