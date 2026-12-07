import { describe, it, expect } from 'vitest'
import { htmlToPlainText, plainTextExcerpt } from './html'

describe('htmlToPlainText', () => {
    it('returns an empty string for empty input', () => {
        expect(htmlToPlainText('')).toBe('')
        expect(htmlToPlainText(null)).toBe('')
        expect(htmlToPlainText(undefined)).toBe('')
    })

    it('leaves plain text unchanged', () => {
        expect(htmlToPlainText('What is 2+2?')).toBe('What is 2+2?')
    })

    it('removes inline tags without adding spaces', () => {
        expect(htmlToPlainText('What is <b>x</b>?')).toBe('What is x?')
    })

    it('separates block elements and line breaks with a space', () => {
        expect(htmlToPlainText('<p>Consider:</p><pre>x = 1\ny = 2</pre>')).toBe('Consider: x = 1 y = 2')
        expect(htmlToPlainText('one<br>two')).toBe('one two')
        expect(htmlToPlainText('<ul><li>a</li><li>b</li></ul>')).toBe('a b')
    })

    it('decodes entities', () => {
        expect(htmlToPlainText('a &lt; b &amp;&amp; c')).toBe('a < b && c')
    })

    it('drops script and style contents', () => {
        expect(htmlToPlainText('<style>p{}</style>Hi<script>alert(1)</script>')).toBe('Hi')
    })
})

describe('plainTextExcerpt', () => {
    it('returns short text unchanged', () => {
        expect(plainTextExcerpt('<i>short</i>', 50)).toBe('short')
    })

    it('cuts long text to the limit and adds an ellipsis', () => {
        expect(plainTextExcerpt('<p>abcdef ghij</p>', 7)).toBe('abcdef…')
    })
})
