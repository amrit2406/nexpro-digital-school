import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { Quote, Star, Linkedin, CheckCircle } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonials = [
  {
    id: 1,
    name: "Sushant Swain",
    role: "Full Stack Developer",
    company: "TechCorp",
    quote: "The MERN stack projects were exactly what my current role demanded. I landed the job two weeks after graduation. Unbeatable practical experience.",
    rating: 5,
    image: "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
  },
  {
    id: 2,
    name: "Abhisek Pradhan",
    role: "Digital Marketing Manager",
    company: "GrowthHackers",
    quote: "I boosted my company's organic traffic by 150% using strategies I learned in the first module. This course is pure ROI.",
    rating: 5,
    image: "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
  },
  {
    id: 3,
    name: "Subham Mishra",
    role: "Frontend Developer",
    company: "WebSolutions",
    quote: "Mastering advanced React and Tailwind gave me confidence to take on large-scale enterprise applications.",
    rating: 4,
    image: "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
  },
  {
    id: 4,
    name: "Sheik Alfaz",
    role: "Data Analyst",
    company: "DataInsights",
    quote: "The Python and data analysis modules gave me the exact skills needed for my HCL promotion.",
    rating: 5,
    image: "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
  },
  {
    id: 5,
    name: "Kavita Reddy",
    role: "PPC Specialist",
    company: "AdMasters",
    quote: "The PPC optimization lessons helped me reduce cost-per-lead by over 30% in just one month.",
    rating: 5,
    image: "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
  },
];

const TestimonialsCarousel = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 25px 25px, #1D71B8 2%, transparent 0%), radial-gradient(circle at 75px 75px, #1D71B8 2%, transparent 0%)', backgroundSize: '100px 100px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 border border-orange-200 mb-6"
          >
            <Star className={`w-4 h-4 text-[#F88D1A] mr-2`} />
            <span className="text-sm font-semibold text-[#F88D1A]">
              Success Stories
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4"
          >
            What Our Graduates Say
          </motion.h2>
          
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-blue-400 to-blue-600 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          ></motion.div>
          
          <motion.p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Hear from professionals who transformed their careers with our programs
          </motion.p>
        </div>

        {/* Enhanced Swiper Carousel */}
        <Swiper
          modules={[Pagination, Autoplay, Navigation]}
          // pagination={{ 
          //   clickable: true,
          //   dynamicBullets: true,
          //   dynamicMainBullets: 3
          // }}
          autoplay={{ 
            delay: 5000, 
            disableOnInteraction: false 
          }}
          loop
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 40 },
            1024: { slidesPerView: 3, spaceBetween: 50 },
          }}
          className="max-w-7xl mx-auto px-4"
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="group"
              >
                {/* Card Glow Effect on Hover */}
                {/* <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div> */}
                
                <div className="relative bg-white m-2 rounded-2xl shadow-md p-8 h-full flex flex-col justify-between border border-gray-100">
                  {/* Card Header with Rating */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center">
                      <div className="relative">
                        <img 
                          src={t.image} 
                          alt={t.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow"
                        />
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      <div className="ml-4 text-left">
                        <h4 className="font-bold text-gray-900">{t.name}</h4>
                        <p className="text-sm text-gray-600">{t.role}</p>
                        <p className="text-xs text-gray-500">{t.company}</p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < t.rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="mb-6">
                    <Quote className="w-8 h-8 text-blue-200 mb-3" />
                    <p className="text-gray-700 text-base leading-relaxed">
                      "{t.quote}"
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                      <span>Successfully Placed</span>
                    </div>
                    {/* <a 
                      href="#" 
                      className="text-blue-600 hover:text-blue-800 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a> */}
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
          
          {/* Custom Navigation Buttons */}
          {/* <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div> */}
        </Swiper>

        {/* Stats Section */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            { value: "95%", label: "Placement Rate" },
            { value: "4.9/5", label: "Average Rating" },
            { value: "10K+", label: "Happy Students" }
          ].map((stat, index) => (
            <div key={index} className="text-center bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>


      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .swiper-button-next,
        .swiper-button-prev {
          color: #1D71B8;
          background-color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 16px;
          font-weight: bold;
        }
        
        .swiper-pagination-bullet {
          background-color: #1D71B8;
          opacity: 0.5;
        }
        
        .swiper-pagination-bullet-active {
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsCarousel;