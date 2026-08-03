import { describe, expect, it } from 'vitest'
import { formatCategory, formatDate, isExternalVideo, slugify, splitParagraphs } from '@/lib/utils'

describe('Utility functions', () => {
  it('slugify transforms strings correctly', () => {
    expect(slugify('Weekly Reels - Inventure Academy')).toBe('weekly-reels-inventure-academy')
    expect(slugify('Executive LinkedIn Strategy')).toBe('executive-linkedin-strategy')
  })

  it('formatCategory capitalizes categories', () => {
    expect(formatCategory('video')).toBe('Video')
    expect(formatCategory('campaign')).toBe('Campaign')
  })

  it('splitParagraphs handles multi-line strings', () => {
    const text = 'First line\n\nSecond line'
    expect(splitParagraphs(text)).toEqual(['First line', 'Second line'])
  })

  it('isExternalVideo detects video links', () => {
    expect(isExternalVideo('https://www.youtube.com/watch?v=123')).toBe(true)
    expect(isExternalVideo('https://vimeo.com/123')).toBe(true)
    expect(isExternalVideo('https://example.com/video.mp4')).toBe(false)
  })

  it('formatDate formats timestamp to readable string', () => {
    const formatted = formatDate('2026-01-14T08:30:00.000Z')
    expect(formatted).toContain('2026')
  })
})
