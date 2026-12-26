import { useId } from 'react'
import styled from 'styled-components'
import { BREAKPOINTS, COLORS, FONT_SIZES, RADII, SPACING } from '../../../theme/tokens'

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.md};
`

const Title = styled.h2`
  font-size: ${FONT_SIZES.lg};
`

const Grid = styled.div<{ $layout: 'portrait' | 'landscape' }>`
  display: grid;
  gap: ${SPACING.md};
  grid-template-columns: ${({ $layout }) =>
    $layout === 'portrait' ? 'repeat(4, minmax(0, 1fr))' : 'repeat(2, minmax(0, 1fr))'};

  @media (max-width: ${BREAKPOINTS.sm}) {
    grid-template-columns: ${({ $layout }) =>
      $layout === 'portrait' ? 'repeat(2, minmax(0, 1fr))' : '1fr'};
  }
`

const Figure = styled.figure`
  background: ${COLORS.surface};
  border: 1px solid ${COLORS.border};
  border-radius: ${RADII.md};
  margin: 0;
  overflow: hidden;
`

const Image = styled.img<{ $layout: 'portrait' | 'landscape' }>`
  aspect-ratio: ${({ $layout }) => ($layout === 'portrait' ? '9 / 16' : '16 / 9')};
  display: block;
  height: auto;
  object-fit: cover;
  width: 100%;
`

type Screenshot = {
  src: string
  alt: string
  width: number
  height: number
}

type ScreenshotGalleryProps = {
  title: string
  layout: 'portrait' | 'landscape'
  screenshots: readonly Screenshot[]
}

export function ScreenshotGallery({
  title,
  layout,
  screenshots,
}: ScreenshotGalleryProps) {
  const titleId = useId()

  return (
    <Section aria-labelledby={titleId}>
      <Title id={titleId}>{title}</Title>
      <Grid $layout={layout}>
        {screenshots.map((screenshot) => (
          <Figure key={screenshot.src}>
            <Image
              $layout={layout}
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
              loading="lazy"
              decoding="async"
            />
          </Figure>
        ))}
      </Grid>
    </Section>
  )
}
