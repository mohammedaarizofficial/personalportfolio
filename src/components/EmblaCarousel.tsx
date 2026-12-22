import type { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import {
  NextButton,
  PrevButton,
  usePrevNextButtons
} from './EmblaCarouselArrowButtons.tsx'
import { DotButton, useDotButton } from './EmblaCarouselDotButton.tsx'

export type Slide = { src: string; title: string; kind: string }

type PropType = {
  slides: Slide[]
  options?: EmblaOptionsType
}

const EmblaCarousel = (props: PropType) => {
  const { slides, options } = props
  const [emblaRef, emblaApi] = useEmblaCarousel(options)

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi)

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi)

  return (
    <div className="embla" aria-roledescription="carousel" aria-label="Internships and certificates">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((slide, index) => (
            <figure className="embla__slide m-0" key={index}>
              <div className="well flex h-full flex-col gap-[var(--space-md)] p-[var(--space-md)]">
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[6px] bg-paper-3">
                  <img
                    src={slide.src}
                    alt={slide.title}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full select-none object-contain opacity-90"
                  />
                </div>
                <figcaption className="flex flex-col px-[var(--space-xs)] pb-[var(--space-xs)]">
                  <span className="text-xs text-muted">{slide.kind}</span>
                  <span className="text-md text-ink">{slide.title}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      <div className="embla__controls">
        <div className="embla__buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>

        <div className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => onDotButtonClick(index)}
              className={'embla__dot'.concat(
                index === selectedIndex ? ' embla__dot--selected' : ''
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default EmblaCarousel
