
const TestimonialHero = () => {
  return (
    <section className="w-full bg-white">
      <div className="w-full" />

      <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] overflow-hidden">
        <img
          src="/testimonial-hero-v3.png"
          alt="Testimonials Banner"
          className="w-full h-full object-cover"
        />
        {/* Refined Professional Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-[#0070F3]/60 via-[#0070F3]/40 to-[#0070F3]/60" />
        <div className="absolute inset-0 bg-black/10" />
        
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="text-center space-y-3">
            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight drop-shadow-lg">
              eeMedical Supply Reviews and Testimonials
            </h1>
            {/* <p className="text-white/95 text-sm sm:text-base md:text-lg font-medium max-w-2xl mx-auto drop-shadow-md">
              Hear from our valued partners and the medical professionals who trust us every day.
            </p> */}
          </div>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="max-w-[1357px] mx-auto px-2 md:px-3 lg:px-0 py-10 text-[#4a4a4a]">
        <div className="space-y-6 text-[15px] md:text-[16px] leading-relaxed max-w-[1357px] mx-auto">
          <p>
            At eeMedical Supply, we are dedicated to enhancing health and wellness by offering high-quality medical supplies at affordable prices. For over 13 years, we have proudly served individuals, healthcare professionals, clinics, and hospitals with reliable products and exceptional customer service.
          </p>

          <p>
            We provide a wide range of durable medical equipment, healthcare supplies, and wellness products from trusted brands, ensuring our customers always have access to dependable solutions for their medical and personal health needs.
          </p>

          <p>
            Our commitment to quality and service has earned the trust of thousands of customers across multiple platforms, as reflected in our outstanding 4.7-star rating from many satisfied buyers. These reviews emphasize our dedication to product excellence, fast delivery, and customer satisfaction.
          </p>

          <p>
            Whether you are shopping for personal use, medical practice, or a healthcare facility, eeMedical Supply is your reliable source for premium medical supplies. Our mission is simple: to deliver quality health products you can trust, supported by service you can depend on.
          </p>

          <p className="font-semibold text-[#2F3375]">
            eeMedical Supply - All Your Health Products in One Place.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialHero;