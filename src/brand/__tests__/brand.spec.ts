import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { brandProducts } from '../products'

const asset = (name: string) => readFileSync(`src/assets/projects/${name}`, 'utf8')
const instructions = readFileSync('public/brand/ai-instructions.md', 'utf8')

describe.each(brandProducts)('$name brand data', ({ slug, name, colors }) => {
  const badge = asset(`${slug}-v2-color.svg`)

  it('matches the color badge', () => {
    const stops = [...badge.matchAll(/stop-color="(#\w{6})"/g)].map((match) => match[1])
    expect(stops.slice(0, 3)).toEqual([colors.start, colors.mid, colors.end])
    expect(stops.slice(-2)).toEqual([colors.emblemTop, colors.emblemBottom])
    expect(badge.match(/id="biatec-wordmark"[^>]*fill="(#\w{6})"/)?.[1]).toBe(colors.tint)
  })

  it('matches the app icon', () => {
    const icon = asset(`${slug}-icon-v2-color.svg`)
    const stops = [...icon.matchAll(/stop-color="(#\w{6})"/g)].map((match) => match[1])
    const { start, mid, end, emblemTop, emblemBottom } = colors
    expect(stops).toEqual([start, mid, end, emblemTop, emblemBottom])
    expect(icon).toContain(`aria-label="${name}"`)
  })

  it('matches the AI instructions', () => {
    const { start, mid, end, tint, emblemTop, emblemBottom } = colors
    const cells = [slug, start, mid, end, tint, emblemTop, emblemBottom].map((c) => `\`${c}\``)
    expect(instructions).toContain(`| ${name} | ${cells.join(' | ')} |`)
  })

  it('has a single-color logo that follows the primary color', () => {
    expect(asset(`${slug}-v2.svg`)).toContain('var(--primary-color)')
  })
})

describe('new logo recipe in the AI instructions', () => {
  it.each(brandProducts.filter(({ slug }) => slug !== 'biatec'))(
    'reproduces the $name badge width',
    ({ slug }) => {
      const advances = [...asset('font.svg').matchAll(/data-advance="(\d+)"[\s\S]*?<\/g>/g)].map(
        (match) => ({
          advance: Number(match[1]),
          paths: [...match[0].matchAll(/ d="([^"]+)"/g)].map((path) => path[1]).join()
        })
      )
      const badge = asset(`${slug}-v2-color.svg`)
      const glyphs = [
        ...badge
          .slice(badge.indexOf('id="product-name"'))
          .matchAll(/translate\(([\d.]+) 0\)"[^>]*>(.*?)<\/g>/g)
      ]
      const last = glyphs[glyphs.length - 1]
      const paths = [...last[2].matchAll(/ d="([^"]+)"/g)].map((path) => path[1]).join()
      const glyph = advances.find((candidate) => candidate.paths === paths)
      const width = Math.max(499.3, 265.35 + 0.45 * (Number(last[1]) + glyph!.advance))
      expect(Number(badge.match(/viewBox="0 0 ([\d.]+)/)?.[1])).toBeCloseTo(width, 0)
    }
  )
})
