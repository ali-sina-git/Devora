'use client'

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from "swiper/modules";

const TrustedBy = () => {
    return (
        <div className="w-full h-45 flex flex-col justify-between items-center border-b border-t border-(--text-primary)/7 py-7.5">
            <h2 className="text-lg text-(--text-muted) font-semibold">
                TRUSTED BY DEVELOPERS USING
            </h2>
            <Swiper
                className='text-(--text-muted) w-50 sm:w-100 md:w-150 lg:w-250'
                spaceBetween={10}
                slidesPerView={1}
                loop={true}
                modules={[Autoplay]}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    640: {
                        slidesPerView: 2
                    },
                    768: {
                        slidesPerView: 4
                    },
                    1024: {
                        slidesPerView: 5
                    }
                }}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
            >
                <SwiperSlide>
                    <div className='h-full flex items-center justify-center'>
                        <img className='w-30' src="/images/trusted-by/github.png" alt="github" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='h-full flex items-center justify-center'>
                        <img className='w-30' src="/images/trusted-by/nextjs.png" alt="nextjs" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='h-full flex items-center justify-center'>
                        <img className='w-35' src="/images/trusted-by/typescript.png" alt="typescript" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='h-full flex items-center justify-center'>
                        <img className='w-30' src="/images/trusted-by/react.png" alt="react" />
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='h-full flex items-center justify-center'>
                        <img className='w-40' src="/images/trusted-by/tailwind.png" alt="tailwind" />
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default TrustedBy;