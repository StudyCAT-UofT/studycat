'use client'

import { Text, TextProps } from '@mantine/core'
import DOMPurify from 'dompurify'

interface RichTextProps extends Omit<TextProps, 'children'> {
    /** Question HTML (stem, option, justification, reference); sanitized before rendering */
    html: string
}

/**
 * Renders sanitized question HTML with Mantine text styling.
 * Renders a <div> rather than Text's default <p>, so block-level HTML
 * (paragraphs, lists, code blocks, tables) is valid inside it.
 */
export const RichText = ({ html, ...props }: RichTextProps) => (
    <Text component="div" {...props} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />
)
