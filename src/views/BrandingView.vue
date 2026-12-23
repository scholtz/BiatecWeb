<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Layout from '@/layouts/PublicLayout.vue'
import Alphabet from '@/assets/projects/font.svg?raw'
import EmblemUrl from '@/assets/projects/biatec-emblem.svg?url'
import FontUrl from '@/assets/projects/font.svg?url'
import { brandProducts, type BrandProduct } from '@/brand/products'
import { brandPrompts, instructionsPath } from '@/brand/prompts'

const logoUrls = import.meta.glob<string>('../assets/projects/*-v2*.svg', {
  eager: true,
  as: 'url'
})
const colorLogo = (slug: string) => logoUrls[`../assets/projects/${slug}-v2-color.svg`]
const icon = (slug: string) => logoUrls[`../assets/projects/${slug}-icon-v2-color.svg`]
const monoLogo = (slug: string) => logoUrls[`../assets/projects/${slug}-v2.svg`]

const master = brandProducts[0]

const swatches = ({ colors }: BrandProduct) => [
  { label: 'Start', value: colors.start },
  { label: 'Mid', value: colors.mid },
  { label: 'End', value: colors.end },
  { label: 'Tint', value: colors.tint }
]

const gradient = ({ colors }: BrandProduct) =>
  `linear-gradient(135deg, ${colors.start}, ${colors.mid} 55%, ${colors.end})`

const maskStyle = (url: string, color: string) => ({
  '--logo-url': `url("${url}")`,
  backgroundColor: color
})

const instructions = ref('')
const instructionsFailed = ref(false)

const copyStatus = ref('')
const copyFailed = ref(false)
let statusTimer: ReturnType<typeof setTimeout> | undefined

const copy = async (text: string, label: string) => {
  try {
    await navigator.clipboard.writeText(text)
    copyStatus.value = `Copied: ${label}`
    copyFailed.value = false
  } catch {
    copyStatus.value = 'Your browser blocked copying. Select the text and copy it manually.'
    copyFailed.value = true
  }
  clearTimeout(statusTimer)
  statusTimer = setTimeout(() => (copyStatus.value = ''), 3000)
}

onMounted(async () => {
  try {
    const response = await fetch(instructionsPath)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    instructions.value = await response.text()
  } catch {
    instructionsFailed.value = true
  }
})
onBeforeUnmount(() => clearTimeout(statusTimer))
</script>

<template>
  <Layout>
    <main class="brand">
      <header class="brand-header">
        <RouterLink to="/" class="brand-home">
          <img :src="colorLogo('biatec')" alt="Biatec home" />
        </RouterLink>
        <h1>Branding</h1>
        <p class="brand-lead">
          Logos, colors and lettering for Biatec and its products, version 2. The earlier script
          logos are retired.
        </p>
        <nav aria-label="On this page">
          <RouterLink to="#logo">Logo</RouterLink>
          <RouterLink to="#products">Products</RouterLink>
          <RouterLink to="#lettering">Lettering</RouterLink>
          <RouterLink to="#usage">Usage</RouterLink>
          <RouterLink to="#ai">Using AI</RouterLink>
        </nav>
      </header>

      <section id="logo">
        <h2>Logo</h2>
        <p>
          Use the color badge by default. It brings its own background, so it also works on photos
          and video. Use the single-color logo on plain backgrounds, and the emblem where the full
          logo does not fit.
        </p>
        <div class="brand-logo-grid">
          <figure>
            <div class="brand-tile">
              <img :src="colorLogo('biatec')" alt="Biatec color badge" />
            </div>
            <figcaption>
              Color badge
              <a :href="colorLogo('biatec')" download="biatec-v2-color.svg">Download SVG</a>
            </figcaption>
          </figure>
          <figure>
            <div class="brand-tile brand-tile-light">
              <div
                class="brand-mask brand-mask-center"
                role="img"
                aria-label="Biatec single-color logo"
                :style="maskStyle(monoLogo('biatec'), master.colors.mid)"
              ></div>
            </div>
            <figcaption>
              Single color
              <a :href="monoLogo('biatec')" download="biatec-v2.svg">Download SVG</a>
            </figcaption>
          </figure>
          <figure>
            <div class="brand-tile brand-tile-light">
              <div
                class="brand-mask brand-mask-center"
                role="img"
                aria-label="Biatec emblem"
                :style="maskStyle(EmblemUrl, master.colors.mid)"
              ></div>
            </div>
            <figcaption>
              Emblem
              <a :href="EmblemUrl" download="biatec-emblem.svg">Download SVG</a>
            </figcaption>
          </figure>
          <figure>
            <div class="brand-tile">
              <img :src="icon('biatec')" alt="Biatec app icon" />
            </div>
            <figcaption>
              App icon
              <a :href="icon('biatec')" download="biatec-icon-v2-color.svg">Download SVG</a>
            </figcaption>
          </figure>
        </div>
        <p class="brand-note">
          The single-color files take their color from the CSS variable
          <code>--primary-color</code>. Opened on their own, they appear black.
        </p>
      </section>

      <section id="products">
        <h2>Products</h2>
        <p>
          Each product has its own logo and palette. Mid is the main color for buttons and links,
          and Tint replaces it on dark backgrounds. Select a color to copy it.
        </p>
        <div class="brand-product-grid">
          <article v-for="product in brandProducts" :key="product.slug" class="brand-product">
            <h3>
              <a v-if="product.url" :href="product.url" target="_blank" rel="noopener noreferrer">{{
                product.name
              }}</a>
              <template v-else>{{ product.name }}</template>
            </h3>
            <div class="brand-logos">
              <img
                class="brand-badge"
                :src="colorLogo(product.slug)"
                :alt="`${product.name} color badge`"
              />
              <img class="brand-icon" :src="icon(product.slug)" :alt="`${product.name} app icon`" />
            </div>
            <div class="brand-mono">
              <div
                class="brand-mask"
                role="img"
                :aria-label="`${product.name} single-color logo`"
                :style="maskStyle(monoLogo(product.slug), product.colors.mid)"
              ></div>
            </div>
            <div class="brand-gradient" :style="{ background: gradient(product) }"></div>
            <ul class="brand-swatches">
              <li v-for="swatch in swatches(product)" :key="swatch.label">
                <button
                  type="button"
                  :aria-label="`Copy ${product.name} ${swatch.label} ${swatch.value}`"
                  @click="copy(swatch.value, swatch.value)"
                >
                  <span class="brand-chip" :style="{ background: swatch.value }"></span>
                  <span>{{ swatch.label }}</span>
                  <code>{{ swatch.value }}</code>
                </button>
              </li>
            </ul>
            <p class="brand-downloads">
              <a :href="colorLogo(product.slug)" :download="`${product.slug}-v2-color.svg`"
                >Color SVG</a
              >
              <a :href="monoLogo(product.slug)" :download="`${product.slug}-v2.svg`"
                >Single-color SVG</a
              >
              <a :href="icon(product.slug)" :download="`${product.slug}-icon-v2-color.svg`"
                >Icon SVG</a
              >
            </p>
          </article>
        </div>
      </section>

      <section id="lettering">
        <h2>Lettering</h2>
        <p>
          Product names in the logos use the Biatec display alphabet. It is a sheet of vector
          capitals, not an installable font, so use it only for logos. Set all other text in Inter.
        </p>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div class="brand-alphabet" v-html="Alphabet"></div>
        <p class="brand-downloads"><a :href="FontUrl" download="font.svg">Alphabet SVG</a></p>
      </section>

      <section id="usage">
        <h2>Usage</h2>
        <div class="brand-columns">
          <div>
            <h3>Do</h3>
            <ul>
              <li>Use the SVG files from this page.</li>
              <li>Keep clear space of at least 10% of the logo's height on every side.</li>
              <li>Switch to the emblem when the logo would be narrower than 120 px.</li>
              <li>Keep to one product palette per product.</li>
              <li>Put white text on Start or Mid, where it stays readable.</li>
            </ul>
          </div>
          <div>
            <h3>Don't</h3>
            <ul>
              <li>Stretch, rotate, outline or recolor the badge.</li>
              <li>Place the single-color logo on a photo or video.</li>
              <li>Retype a product name in a similar font.</li>
              <li>Combine the v2 logos with the old script logos.</li>
              <li>Put small white text on End.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="ai">
        <h2>Using AI with the brand</h2>
        <p>
          AI tools tend to redraw logos and guess colors. To prevent that, give the tool the brand
          instructions before it starts.
        </p>
        <ol>
          <li>Copy a prompt below and fill in the parts in angle brackets.</li>
          <li>
            If the tool cannot open links, paste the full instructions after the prompt, and attach
            the SVG files it needs.
          </li>
          <li>
            Compare the result with this page. Check that the logo is the original file, the colors
            match the palette and the text is readable.
          </li>
        </ol>

        <h3>Prompts</h3>
        <article v-for="prompt in brandPrompts" :key="prompt.title" class="brand-prompt">
          <div class="brand-prompt-header">
            <div>
              <h4>{{ prompt.title }}</h4>
              <p>{{ prompt.description }}</p>
            </div>
            <button
              type="button"
              class="brand-action"
              :aria-label="`Copy prompt: ${prompt.title}`"
              @click="copy(prompt.text, prompt.title)"
            >
              Copy prompt
            </button>
          </div>
          <pre tabindex="0">{{ prompt.text }}</pre>
        </article>

        <h3>Instructions for AI agents</h3>
        <p>
          The full rules in one file: which logo to use, how to embed it, every palette and how to
          build a logo for a new product. You can also save it in a product repository and refer to
          it from <code>AGENTS.md</code> or <code>CLAUDE.md</code>.
        </p>
        <p class="brand-downloads">
          <button
            type="button"
            class="brand-action"
            :disabled="!instructions"
            @click="copy(instructions, 'AI instructions')"
          >
            Copy instructions
          </button>
          <a :href="instructionsPath" target="_blank">Open the file</a>
          <a :href="instructionsPath" download="biatec-brand.md">Download</a>
        </p>
        <p v-if="instructionsFailed" role="alert">
          The instructions could not be loaded here. Open or download the file instead.
        </p>
        <pre v-else class="brand-instructions" tabindex="0">{{ instructions || 'Loading…' }}</pre>
      </section>

      <div class="brand-status" role="status">
        <span v-if="copyStatus" :class="{ 'brand-status-error': copyFailed }">{{
          copyStatus
        }}</span>
      </div>
    </main>
  </Layout>
</template>

<style scoped>
.brand {
  --primary-color: #ffffff;
  width: 100%;
  max-width: 1200px;
  box-sizing: border-box;
  margin: 0 auto;
  padding: clamp(1rem, 4vw, 3rem);
  border-radius: 12px;
  background: #081026f2;
  color: #e6ecfa;
  font-family: 'Inter var', Inter, system-ui, sans-serif;
  line-height: 1.6;
}
.brand a {
  color: #a9d4ff;
}
.brand :is(a, button, pre):focus-visible {
  outline: 2px solid #a9d4ff;
  outline-offset: 2px;
}
.brand :is(h1, h2, h3, h4) {
  color: #ffffff;
  line-height: 1.25;
}
.brand h1 {
  margin: 2rem 0 0.5rem;
  font-size: 2.5rem;
}
.brand h2 {
  margin: 0 0 0.5rem;
  font-size: 1.75rem;
}
.brand h3 {
  margin: 1.5rem 0 0.5rem;
  font-size: 1.2rem;
}
.brand h4 {
  margin: 0;
  font-size: 1rem;
}
.brand :is(p, ol, .brand-columns ul) {
  max-width: 70ch;
}
.brand section {
  margin-top: 4rem;
  scroll-margin-top: 1rem;
}
.brand figure {
  margin: 0;
}
.brand-home {
  display: inline-block;
}
.brand-home img {
  display: block;
  height: 64px;
}
.brand-lead {
  font-size: 1.15rem;
}
.brand-header nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
}
.brand-logo-grid,
.brand-product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}
.brand-logo-grid {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
}
.brand-tile {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 180px;
  padding: 1.5rem;
  box-sizing: border-box;
  border-radius: 8px;
  background: #131d3a;
}
.brand-tile img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.brand-tile-light,
.brand-mono {
  background: #ffffff;
}
.brand-mask {
  width: 100%;
  height: 100%;
  -webkit-mask: var(--logo-url) left center / contain no-repeat;
  mask: var(--logo-url) left center / contain no-repeat;
}
.brand-mask-center {
  -webkit-mask-position: center;
  mask-position: center;
}
.brand figcaption {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.5rem;
}
.brand-note {
  font-size: 0.9rem;
}
.brand-product {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.brand-product h3 {
  margin: 0;
}
.brand-logos {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.brand-icon {
  width: 56px;
  height: 56px;
}
.brand-badge {
  flex: 1;
  min-width: 0;
  height: 72px;
  object-fit: contain;
  object-position: left;
}
.brand-mono {
  height: 72px;
  padding: 0.75rem;
  box-sizing: border-box;
  border-radius: 8px;
}
.brand-gradient {
  height: 12px;
  border-radius: 6px;
}
.brand-swatches {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.brand-swatches button {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 0.8rem;
  text-align: left;
  cursor: pointer;
}
.brand-chip {
  height: 32px;
  border: 1px solid #ffffff40;
  border-radius: 6px;
}
.brand-downloads {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.25rem;
  margin: 0;
}
.brand-alphabet {
  margin: 1.5rem 0 1rem;
  padding: 1rem;
  border-radius: 8px;
  background: linear-gradient(135deg, #0b1f5c, #1238a8 55%, #1d8fe0);
}
.brand-alphabet :deep(svg) {
  display: block;
  height: auto;
}
.brand-columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 0 2rem;
}
.brand-columns ul,
.brand ol {
  padding-left: 1.25rem;
}
.brand-prompt {
  margin-top: 1.5rem;
}
.brand-prompt-header {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 0.5rem 1rem;
}
.brand-prompt-header p {
  margin: 0;
}
.brand-action {
  padding: 0.6rem 1rem;
  border: 1px solid #a9d4ff66;
  border-radius: 6px;
  background: #1238a8;
  color: #ffffff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.brand-action:hover:not(:disabled) {
  background: #1b48c9;
}
.brand-action:disabled {
  opacity: 0.6;
  cursor: default;
}
.brand code,
.brand pre {
  font-family: ui-monospace, Consolas, monospace;
}
.brand pre {
  margin: 0.75rem 0 0;
  padding: 1rem;
  border-radius: 8px;
  background: #131d3a;
  font-size: 0.85rem;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.brand-instructions {
  max-height: 60vh;
  overflow: auto;
}
.brand-status {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  left: 1rem;
  text-align: center;
  pointer-events: none;
}
.brand-status span {
  display: inline-block;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  background: #ffffff;
  color: #0b1f5c;
}
.brand-status .brand-status-error {
  color: #9c1230;
}
</style>
