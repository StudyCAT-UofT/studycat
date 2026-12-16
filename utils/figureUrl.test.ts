import { describe, it, expect } from 'vitest'
import { getDisplayableFigureUrl } from './figureUrl'

describe('getDisplayableFigureUrl', () => {
    it('returns null for missing or blank values', () => {
        expect(getDisplayableFigureUrl(null)).toBeNull()
        expect(getDisplayableFigureUrl(undefined)).toBeNull()
        expect(getDisplayableFigureUrl('')).toBeNull()
        expect(getDisplayableFigureUrl('   ')).toBeNull()
    })

    it('returns null for placeholder text', () => {
        for (const value of ['[none]', 'none', 'None', 'N/A', 'n/a', 'null', '-', 'no image']) {
            expect(getDisplayableFigureUrl(value)).toBeNull()
        }
    })

    it('accepts http and https URLs', () => {
        expect(getDisplayableFigureUrl('https://example.com/fig.png')).toBe('https://example.com/fig.png')
        expect(getDisplayableFigureUrl('http://example.com/figures?id=3')).toBe('http://example.com/figures?id=3')
    })

    it('rejects other URL schemes', () => {
        expect(getDisplayableFigureUrl('javascript:alert(1)')).toBeNull()
        expect(getDisplayableFigureUrl('ftp://example.com/fig.png')).toBeNull()
        expect(getDisplayableFigureUrl('data:text/html,<p>hi</p>')).toBeNull()
    })

    it('accepts data:image URLs', () => {
        expect(getDisplayableFigureUrl('data:image/png;base64,iVBORw0KGgo=')).toBe('data:image/png;base64,iVBORw0KGgo=')
    })

    it('accepts root-relative and protocol-relative paths', () => {
        expect(getDisplayableFigureUrl('/images/fig1.png')).toBe('/images/fig1.png')
        expect(getDisplayableFigureUrl('/api/figures/12')).toBe('/api/figures/12')
        expect(getDisplayableFigureUrl('//cdn.example.com/fig.png')).toBe('//cdn.example.com/fig.png')
    })

    it('accepts relative paths to a file', () => {
        expect(getDisplayableFigureUrl('images/fig1.png')).toBe('images/fig1.png')
        expect(getDisplayableFigureUrl('./fig1.png')).toBe('./fig1.png')
        expect(getDisplayableFigureUrl('../shared/fig-1.jpg')).toBe('../shared/fig-1.jpg')
    })

    it('rejects paths containing spaces', () => {
        expect(getDisplayableFigureUrl('/images/my fig.png')).toBeNull()
        expect(getDisplayableFigureUrl('my fig.png')).toBeNull()
    })

    it('trims surrounding whitespace', () => {
        expect(getDisplayableFigureUrl('  https://example.com/fig.png  ')).toBe('https://example.com/fig.png')
    })
})
