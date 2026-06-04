
'use client';
import { Carousel } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { ReactNode, useRef } from 'react';

interface AutoPlayCaroselProps {
  children: ReactNode;
}

const AutoPlayCarosel = ({ children }: AutoPlayCaroselProps) => {
  const plugin = useRef(Autoplay({ delay: 2000, stopOnInteraction: true }));

  return (
    <Carousel
      plugins={[plugin.current]}
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      className='w-full  max-w-6xl min-h-8 mx-auto'>
      {children}
    </Carousel>
  );
};

export default AutoPlayCarosel;