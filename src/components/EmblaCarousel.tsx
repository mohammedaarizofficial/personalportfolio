import type { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { NextButton, PrevButton, usePrevNextButtons } from './EmblaCarouselArrowButtons.tsx'
import { DotButton, useDotButton } from './EmblaCarouselDotButton.tsx'

export type Slide = { src: string; title: string; kind: string }

type PropType = {
  slides: Slide[]
  options?: EmblaOptionsType
}

const EmblaCarousel = ({ slides, options }: PropType) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options, [
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ])

  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi)
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi)

  return (
    <div className="embla" aria-roledescription="carousel" aria-label="Internships and certificates">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((slide) => (
            <figure className="embla__slide" key={slide.title}>
              <div className="group overflow-hidden rounded-2xl border border-ink/10 bg-paper-raised p-2">
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-paper-sunk">
                  <img
                    src={slide.src}
                    alt={slide.title}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full select-none object-contain transition-transform duration-500 ease-out-quart group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="px-2 pb-1 pt-3">
                  <div className="label text-ink-3">{slide.kind}</div>
                  <div className="mt-0.5 text-[0.9375rem] font-medium">{slide.title}</div>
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
              className={'embla__dot'.concat(index === selectedIndex ? ' embla__dot--selected' : '')}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default EmblaCarousel
