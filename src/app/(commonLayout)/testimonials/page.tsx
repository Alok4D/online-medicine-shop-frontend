"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { Star, Loader, Play, CheckCircle } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { useGetAllTestimonialsQuery } from '@/redux/api/testimonial/testimonialApi';
import { ITestimonial } from '@/types/global';
import TestimonialHero from './_components/TestimonialHero';

const TestimonialCard = ({ testimonial }: { testimonial: ITestimonial }) => {
    const getYouTubeId = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url?.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const videoId = getYouTubeId(testimonial.links);
    const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : null;

    const handlePlayVideo = () => {
        if (testimonial.links) {
            window.open(testimonial.links, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <div className="group relative flex flex-col h-[480px] bg-white rounded-[1rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-sm transition-all duration-500 mx-2 mb-8 transform hover:-translate-y-2">
            {/* Top Section: Video or Pattern Overlay */}
            <div className={`relative h-56 w-full overflow-hidden ${!thumbnailUrl ? "bg-linear-to-br from-blue-50 to-sky-50" : "bg-black"}`}>
                {thumbnailUrl ? (
                    <div className="relative w-full h-full cursor-pointer" onClick={handlePlayVideo}>
                        <img 
                            src={thumbnailUrl} 
                            alt="Video Thumbnail" 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <Play className="fill-white text-white ml-1" size={24} />
                            </div>
                        </div>
                        <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1 bg-blue-600 rounded-full text-white text-[10px] font-bold uppercase tracking-wider">
                            <Play size={10} className="fill-white" />
                            Video Review
                        </div>
                    </div>
                ) : (
                    <div className="absolute inset-0 opacity-20">
                        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0 100 C 20 0 50 0 100 100" fill="none" stroke="currentColor" className="text-blue-200" strokeWidth="0.5" />
                            <path d="M0 80 C 30 20 70 20 100 80" fill="none" stroke="currentColor" className="text-blue-200" strokeWidth="0.5" />
                        </svg>
                    </div>
                )}
                
                {/* Quote Icon Overlay */}
                <div className="absolute top-6 right-6 text-blue-600/10 group-hover:text-blue-600/20 transition-colors">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H11.017V4H21.017V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM3.0166 21L3.0166 18C3.0166 16.8954 3.91203 16 5.0166 16H8.0166C8.56888 16 9.0166 15.5523 9.0166 15V9C9.0166 8.44772 8.56888 8 8.0166 8H4.0166C3.46432 8 3.0166 8.44772 3.0166 9V12C3.0166 12.5523 2.56888 13 2.0166 13H0.0166016V4H10.0166V15C10.0166 18.3137 7.3303 21 4.0166 21H3.0166Z" />
                    </svg>
                </div>
            </div>

            {/* Profile Image - Partially Overlapping */}
            <div className="relative -mt-12 ml-8 z-10">
                <div className="w-24 h-24 rounded-[1.5rem] bg-white p-1 shadow-xl group-hover:shadow-blue-200/50 transition-shadow duration-500">
                    <div className="w-full h-full rounded-[1.25rem] overflow-hidden bg-gray-100 flex items-center justify-center border border-gray-50">
                        {testimonial.profilePhoto ? (
                            <img src={testimonial.profilePhoto} alt={testimonial.profileName} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-blue-600 text-3xl font-bold">{testimonial.profileName[0].toUpperCase()}</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="px-8 pb-8 pt-6 flex flex-col items-start grow">
                <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                    ))}
                </div>
                
                <p className="text-gray-600 text-base leading-[1.8] font-medium grow italic line-clamp-4">
                    &quot;{testimonial.description}&quot;
                </p>

                <div className="mt-6 pt-6 border-t border-gray-100 w-full">
                    <h4 className="text-[#2F3375] font-bold text-lg">{testimonial.profileName}</h4>
                    <p className="text-blue-500 text-xs font-semibold uppercase tracking-widest mt-1 italic flex items-center gap-2">
                        <CheckCircle size={12} />
                        Verified Partner
                    </p>
                </div>
            </div>
            
            {/* Background Decorative Element */}
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-50 rounded-tl-[5rem] -z-10 group-hover:bg-blue-100 transition-colors duration-500" />
        </div>
    );
};

const staticTestimonials: ITestimonial[] = [
    {
        id: "static-1",
        profileName: "Edwin R., Napa, CA",
        description: "eeMedicalsupply for You is a great website. They respond quickly, offer competitive prices, and have a wide range of products.",
        links: "",
        profilePhoto: "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D", location: "", createdAt: "", updatedAt: ""
    },
    {
        id: "static-2",
        profileName: "Ndiba N. Woodland, GA",
        description: "I've never used this store before, but the order process was straightforward, and their prices are more affordable than other choices. I'll now consider this my go-to shop.",
        links: "",
        profilePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop", location: "", createdAt: "", updatedAt: ""
    },
    {
        id: "static-3",
        profileName: "Simon S, Gainesville, GA",
        description: "Already have one needed band only. As a senior citizen, I find the unit very comfortable to work with. For the price, I already ordered extra.",
        links: "",
        profilePhoto: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=256&auto=format&fit=crop", location: "", createdAt: "", updatedAt: ""
    },
    {
        id: "static-4",
        profileName: "Gruskin D, Bronston, MA",
        description: "Nice website, easy to navigate. The checkout service was very simple and easy.",
        links: "",
        profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop", location: "", createdAt: "", updatedAt: ""
    },
    {
        id: "static-5",
        profileName: "Catherin B., Grosse Pointe Park, MI",
        description: "I like the suggestions of add-ons to my order. The site is quick in response and easy to use.",
        links: "",
        profilePhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=256&auto=format&fit=crop", location: "", createdAt: "", updatedAt: ""
    },
    {
        id: "static-6",
        profileName: "Goddy S., Corpus, TX",
        description: "Good. Easy to place an order. Product information is great! Thanks, and good price on the product I needed.",
        links: "",
        profilePhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop", location: "", createdAt: "", updatedAt: ""
    }
];

const PublicTestimonialsPage = () => {

    const { data: testimonialsData, isLoading, error } = useGetAllTestimonialsQuery(undefined);
    const fetchedTestimonials = testimonialsData?.data || [];
    const testimonials = [...staticTestimonials, ...fetchedTestimonials];

    const [emblaRef, emblaApi] = useEmblaCarousel(
        { 
            loop: true, 
            align: 'start',
            slidesToScroll: 1,
            breakpoints: {
                '(min-width: 768px)': { slidesToScroll: 2 },
                '(min-width: 1024px)': { slidesToScroll: 3 },
            }
        },
        [Autoplay({ delay: 4000, stopOnInteraction: false })]
    );

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        setScrollSnaps(emblaApi.scrollSnapList());
        emblaApi.on('select', onSelect);
        onSelect();
    }, [emblaApi, onSelect]);



    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Loader className="h-10 w-10 animate-spin text-[#2F3375]" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center min-h-[60vh] text-center px-4">
                <p className="text-red-500 text-lg mb-4">Unable to load testimonials at this time.</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="px-6 py-2 bg-[#2F3375] text-white rounded-lg hover:bg-[#1a1e4a] transition-colors"
                >
                  Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen pb-20 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-[800px] -left-20 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -z-10" />
            <div className="absolute top-[1200px] -right-20 w-[600px] h-[600px] bg-sky-50/50 rounded-full blur-3xl -z-10" />
            
            <TestimonialHero />

            <div className="max-w-[1357px] mx-auto lg:px-0 ">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 leading-tight">
                    <div className="space-y-2">
                        <h3 className="text-3xl md:text-5xl font-extrabold text-[#2F3375]">Community Feedback</h3>
                    </div>
     
                </div>

                {/* Testimonials Slider */}
                {testimonials.length === 0 ? (
                    <div className="text-center py-24 bg-gray-50 rounded-md border-2 border-dashed border-gray-200">
                        <p className="text-gray-400 text-lg italic">Our customers&apos; stories will appear here soon...</p>
                    </div>
                ) : (
                    <div className="relative group/embla">
                        <div className="overflow-hidden" ref={emblaRef}>
                            <div className="flex -ml-4">
                                {testimonials.map((testimonial: ITestimonial) => (
                                    <div key={testimonial.id} className="flex-[0_0_100%] min-w-0 pl-4 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                                        <TestimonialCard testimonial={testimonial} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Dot Indicators */}
                        <div className="flex justify-center gap-2 mt-10">
                            {scrollSnaps.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => emblaApi?.scrollTo(index)}
                                    className={`h-2.5 rounded-full transition-all duration-300 ${
                                        index === selectedIndex ? 'w-8 bg-[#2F3375]' : 'w-2.5 bg-gray-300'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PublicTestimonialsPage;
