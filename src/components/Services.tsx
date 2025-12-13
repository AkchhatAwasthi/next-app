'use client';



import { useRef, useEffect } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';

import { Navigation } from 'swiper/modules';

import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';

import 'swiper/css/navigation';



const services = [

    { title: "Thai Dry Therapy", desc: "Traditional healing massage using rhythmic stretches and pressure points to promote flexibility and deep relaxation." },

    { title: "Swedish Therapy", desc: "Classic European massage with long strokes and gentle kneading that enhances circulation and relaxes tired muscles." },

    { title: "Royal Herbal Compress", desc: "Thai herbal pouch massage that soothes muscle tension and inflammation with natural healing herbs." },

    { title: "Balinese Therapy", desc: "Holistic massage combining acupressure, skin rolling, and stroking to stimulate blood flow and relieve stress." },

    { title: "Aroma Therapy", desc: "A calming massage using essential oils tailored to your mood, leaving the body and mind deeply relaxed and refreshed." },

    { title: "Elements Therapy", desc: "A signature blend of massage techniques designed to harmonize body and mind, releasing fatigue and restoring inner balance." },

    { title: "Deep Tissue Therapy", desc: "Targets deeper muscle layers with firm pressure to relieve chronic aches, stiffness, and stress-related tension" },

    { title: "Lomi Lomi Therapy", desc: "A traditional Hawaiian healing massage combining long, flowing, wave-like strokes with the gentle warmth of smooth stone" },

    { title: "Jet Lag Elimination with Steam", desc: "Includes body polishing with natural crystal salts. Followed by stem and a rejuvenating Swedish massage." },

    { title: "Body Wrap Therapy", desc: "A full-body exfoliation and wrap that nourishes the skin, removes impurities, and leaves you glowing and refreshed followed by Oil Therapy" },

    { title: "Body Scrubs", desc: "Gentle exfoliation with natural scrubs to remove dead skin cells, leaving the skin smooth, soft, and radiant" },

    { title: "Couple Spa", desc: "A romantic shared spa journey where both partners enjoy synchronized massages in a calming, intimate setting" },

];



export default function Services() {

    const swiperRef = useRef<SwiperType | null>(null);



    useEffect(() => {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) entry.target.classList.add('visible');

            });

        }, { threshold: 0.2 });



        const t = setTimeout(() => {

            document.querySelectorAll('.service-card').forEach((card, i) => {

                // @ts-ignore

                card.style.setProperty('--delay', `${i * 0.04}s`);

                observer.observe(card);

            });

        }, 300);



        return () => {

            clearTimeout(t);

            observer.disconnect();

        };

    }, []);



    return (

        <section id="services" className="w-full bg-transparent py-8">

            {/* Constrain width but zero left padding so first card aligns with page content edge */}

            <div className="w-full max-w-[1400px] ml-0 px-0 sm:px-0 lg:px-0">

                <h2 className="section-heading text-3xl md:text-4xl font-serif mb-4 text-center md:text-left">Our Services</h2>



                <div className="slider-wrapper relative flex items-center">

                    <button

                        aria-label="previous"

                        className="arrow left hidden md:inline-flex items-center justify-center h-10 w-10 rounded-full shadow-sm mr-4 bg-olive-700 text-white"

                        onClick={() => swiperRef.current?.slidePrev()}

                    >

                        &#171;

                    </button>



                    <div className="slider-track w-full overflow-visible">

                        <Swiper

                            modules={[Navigation]}

                            slidesPerView="auto"            /* allowed — CSS forces slide width to card width */

                            centeredSlides={false}

                            spaceBetween={20}

                            onBeforeInit={(swiper) => { swiperRef.current = swiper; }}

                            className="mySwiper"

                            style={{ width: '100%' }}

                        >

                            {services.map((service, idx) => (

                                <SwiperSlide key={idx} style={{ display: 'flex' }}>

                                    <div className="service-card">

                                        <h3 className="service-title">{service.title}</h3>

                                        <p className="service-desc">{service.desc}</p>

                                    </div>

                                </SwiperSlide>

                            ))}

                        </Swiper>

                    </div>



                    <button

                        aria-label="next"

                        className="arrow right hidden md:inline-flex items-center justify-center h-10 w-10 rounded-full shadow-sm ml-4 bg-olive-700 text-white"

                        onClick={() => swiperRef.current?.slideNext()}

                    >

                        &#187;

                    </button>

                </div>

            </div>

        </section>

    );

}