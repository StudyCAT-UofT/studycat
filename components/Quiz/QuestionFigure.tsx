import { Flex, Image } from '@mantine/core'
import { getDisplayableFigureUrl } from '@/utils/figureUrl'

interface QuestionFigureProps {
    url: string | null | undefined
    alt: string
}

/** Shows a question's figure, or nothing when the URL is missing or not a usable image location. */
const QuestionFigure = ({ url, alt }: QuestionFigureProps) => {
    const src = getDisplayableFigureUrl(url)
    if (!src) return null

    return (
        <Flex justify="center">
            <Image
                src={src}
                alt={alt}
                w="auto"
                maw="100%"
                mah={500}
                fit="contain"
            />
        </Flex>
    )
}

export default QuestionFigure
