"use client";

import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  Phone, MapPin, Clock, Leaf, ShieldCheck, Users,
  IndianRupee, Star, MessageCircle, Menu as MenuIcon, X,
  ChevronRight, Utensils, Award, PartyPopper, Car, Wind,
  CheckCircle2
} from "lucide-react";
import { useState, useRef } from "react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const autoScrollPlugin = useRef(AutoScroll({ speed: 1.5, stopOnInteraction: false }));

  const menuItems = [
    { name: "Paneer Butter Masala", price: "₹150", image: "/assets/Menu/Paneer.png", desc: "Rich tomato gravy, authentic spices" },
    { name: "Dal Makhni", price: "₹120", image: "/assets/Menu/Dal Makhni.jpg", desc: "Slow-cooked black lentils, creamy finish" },
    { name: "Premium Veg Thali", price: "₹150", image: "/assets/gourmet_food.png", desc: "Complete traditional family meal" },
    { name: "Aloo Tikki", price: "₹60", image: "/assets/Menu/Aloo Tikki.jpg", desc: "Crispy potato patties with chutneys" },
    { name: "Poori Sabji", price: "₹80", image: "/assets/Menu/Poori Sabji.jpg", desc: "Fluffy fried bread with potato curry" },
    { name: "Mix Veg Rolls", price: "₹100", image: "/assets/Menu/Veg Rolls.jpg", desc: "Fresh veggies wrapped in thin bread" },
  ];

  const reviews = [
    { name: "Rahul Sharma", rating: 5.0, date: "2 weeks ago", text: "An absolute gem in Vidisha. The Paneer Butter Masala has a depth of flavor you rarely find outside of high-end metropolitan restaurants. Impeccable hygiene." },
    { name: "Priya Sahu", rating: 4.8, date: "1 month ago", text: "The perfect destination for a refined family dinner. The ambiance is calming, the staff is highly attentive, and the culinary execution is flawless every single time." },
    { name: "Amit Verma", rating: 4.6, date: "3 months ago", text: "Exceptional quality at an incredible price point. Their Veg Thali is a masterclass in authentic Indian flavors. I bring all my visiting clients here." },
  ];

  const faqs = [
    { question: "Do you maintain a 100% vegetarian kitchen?", answer: "Absolutely. Tiwari Rest House is strictly a pure vegetarian establishment. We uphold the highest standards of culinary purity and hygiene." },
    { question: "Are reservations required?", answer: "While we welcome walk-ins, we highly recommend reserving your table during weekends to ensure a seamless dining experience." },
    { question: "Do you accommodate private dining and events?", answer: "Yes, we offer tailored experiences for family gatherings, corporate lunches, and intimate celebrations. Please reach out to our management team." },
    { question: "Is parking available?", answer: "We provide convenient and secure parking facilities for all our patrons right next to the restaurant." },
  ];

  const galleryImages = [
    "/assets/Visual Journey/45ea2c14bcca0baa48a77f76d9f9641b.jpg",
    "/assets/Visual Journey/60107cdf2a80cc4c248c6fcf6cdd7d7b.jpg",
    "/assets/Visual Journey/7698c35478a01b3a90075c9af7388e5e.jpg",
    "/assets/Visual Journey/80e818ea0a0b767705d7b2e05017b566.jpg",
    "/assets/Visual Journey/be949a0a15b83f3bb834bf242d630966.jpg"
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f5] selection:bg-[#D4AF37]/30 selection:text-white font-sans overflow-x-hidden scroll-smooth">
      {/* Navbar - Ultra Minimal */}
      <nav className="absolute top-0 w-full z-50 bg-gradient-to-b from-black/80 to-transparent">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-28 border-b border-white/10">
            {/* Logo */}
            <Link href="/" className="flex flex-col z-50">
              <span className="font-heading text-2xl md:text-3xl font-light tracking-wide text-white leading-none mb-1">
                <span className="text-[#D4AF37] font-serif italic">Tiwari</span> Rest House
              </span>
              <span className="text-white/50 text-[9px] md:text-[10px] uppercase tracking-[0.3em]">Restaurant & Bhojnalaya</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-10">
              <Link href="#home" className="text-xs uppercase tracking-widest text-[#D4AF37] transition-colors">Home</Link>
              <Link href="#about" className="text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors">Story</Link>
              <Link href="#menu" className="text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors">Menu</Link>
              <Link href="#gallery" className="text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors">Ambiance</Link>
              <Link href="#reviews" className="text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors">Reviews</Link>
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center">
              <Link href="#reservation" className="text-xs uppercase tracking-widest text-[#050505] bg-[#D4AF37] px-8 py-3 hover:bg-white transition-all duration-500 font-bold">
                Reserve Table
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center z-50">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
                {isMobileMenuOpen ? <X className="h-8 w-8" /> : <MenuIcon className="h-8 w-8 text-[#D4AF37]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-[#050505] z-40 flex flex-col justify-center items-center space-y-8 animate-in fade-in duration-500">
            <Link href="#home" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading tracking-widest text-white hover:text-[#D4AF37] transition-colors">Home</Link>
            <Link href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading tracking-widest text-white hover:text-[#D4AF37] transition-colors">Our Story</Link>
            <Link href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading tracking-widest text-white hover:text-[#D4AF37] transition-colors">The Menu</Link>
            <Link href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading tracking-widest text-white hover:text-[#D4AF37] transition-colors">Ambiance</Link>
            <Link href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-heading tracking-widest text-white hover:text-[#D4AF37] transition-colors">Reviews</Link>
            <div className="pt-8 flex flex-col items-center gap-6 border-t border-white/10 w-[80%]">
              <a href="tel:+918103488384" className="text-sm uppercase tracking-widest text-white/70 flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37]" /> Call 081034 86384
              </a>
              <Link href="#reservation" onClick={() => setIsMobileMenuOpen(false)} className="text-xs uppercase tracking-widest text-[#050505] bg-[#D4AF37] px-8 py-4 w-full text-center font-bold">
                Reserve Table
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Cinematic Hero Section */}
      <section id="home" className="relative flex flex-col lg:block lg:min-h-[90svh] pt-28 lg:pt-0 bg-[#050505]">

        {/* Image Container - Fixed height on mobile, absolute full on desktop */}
        <div className="relative w-full h-[50svh] lg:absolute lg:inset-0 lg:h-full z-0">
          <Image
            src="/assets/hero.png"
            alt="Tiwari Rest House Exterior"
            fill
            sizes="100vw"
            className="object-cover object-center lg:object-right"
            priority
            quality={100}
          />
          {/* Adjusted cinematic vignette for better transparency on desktop, fade out on mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 lg:via-[#050505]/50 to-transparent" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/60 lg:via-[#050505]/20 to-transparent" />
        </div>

        {/* Text Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col lg:justify-center lg:h-[90svh] pb-16 lg:pb-0 pt-10 lg:pt-20">
          <div className="max-w-2xl">

            {/* Elegant Trust Badges */}
            <div className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-none text-[10px] sm:text-xs uppercase tracking-widest text-white drop-shadow-md">
                <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-current" /> 4.8 Rating
              </div>
              <div className="flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-none text-[10px] sm:text-xs uppercase tracking-widest text-white drop-shadow-md">
                <Leaf className="w-3.5 h-3.5 text-green-500" /> Pure Veg
              </div>
            </div>

            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.1] mb-6 sm:mb-8 text-white drop-shadow-xl">
              A Taste of <br />
              <span className="font-serif italic text-white drop-shadow-2xl">Perfection.</span>
            </h1>

            <p className="text-base md:text-lg text-white/70 mb-10 max-w-lg leading-relaxed font-light drop-shadow-lg">
              Immerse yourself in the finest pure vegetarian cuisine. Every dish is a masterpiece, crafted with passion and served in an atmosphere of refined elegance.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
              <Link href="#menu" className="group flex items-center justify-center sm:justify-start gap-4 text-sm uppercase tracking-widest text-[#D4AF37] pb-2 border-b border-[#D4AF37] hover:border-white hover:text-white transition-colors w-max">
                Explore the Menu <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Elegant Quick Info */}
      <section className="bg-[#050505] border-b border-white/5 relative z-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-white/10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 md:px-8">
              <Clock className="w-5 h-5 text-[#D4AF37] opacity-80" />
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-1">Hours</p>
                <p className="text-white font-light text-sm tracking-wide">11:00 AM - 11:30 PM</p>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 md:px-8">
              <MapPin className="w-5 h-5 text-[#D4AF37] opacity-80" />
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-1">Location</p>
                <p className="text-white font-light text-sm tracking-wide">Vidisha, MP</p>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 md:px-8">
              <Phone className="w-5 h-5 text-[#D4AF37] opacity-80" />
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-1">Reservations</p>
                <p className="text-white font-light text-sm tracking-wide">081034 86384</p>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 md:px-8">
              <Leaf className="w-5 h-5 text-[#D4AF37] opacity-80" />
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] mb-1">Cuisine</p>
                <p className="text-white font-light text-sm tracking-wide">Pure Vegetarian</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Story */}
      <section id="about" className="py-32 md:py-40 px-6 lg:px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-center">

            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-4 mb-8">
                <p className="text-[#D4AF37] font-serif italic tracking-wider text-sm">Our Philosophy</p>
              </div>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light mb-10 leading-[1.1] text-white">
                Elevating <span className="font-serif italic text-white/70">Tradition.</span>
              </h2>
              <p className="text-white/60 text-lg mb-8 leading-relaxed font-light">
                Tiwari Rest House is more than a dining destination; it is an homage to authentic Indian culinary traditions. We believe that true luxury lies in the purity of ingredients and the meticulous care taken in preparation.
              </p>
              <p className="text-white/60 text-lg mb-12 leading-relaxed font-light">
                Nestled in the heart of Vidisha, our hygienic kitchen and serene ambiance provide the perfect canvas for flavors that speak directly to the soul. Experience dining where every detail is curated for your absolute satisfaction.
              </p>

              <Image src="/assets/signature.png" alt="Signature" width={150} height={60} className="opacity-50 invert" />
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="relative h-[600px] w-full">
                <div className="absolute top-0 right-0 w-5/6 h-5/6 overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="/assets/interior.png"
                    alt="Dining Interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 border-[8px] border-[#050505] overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="/assets/gourmet_food.png"
                    alt="Premium Thali"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes (Menu) */}
      <section id="menu" className="py-32 md:py-40 px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px bg-[#D4AF37] w-12"></div>
                <p className="text-[#D4AF37] font-serif italic tracking-wider text-sm">Culinary Masterpieces</p>
              </div>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] text-white">
                Signature <span className="font-serif italic text-white/70">Dishes</span>
              </h2>
            </div>
            <Link href="#reservation" className="text-xs uppercase tracking-widest text-white pb-2 border-b border-white/20 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors">
              Request Full Menu
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
            {menuItems.map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative h-[350px] md:h-[400px] w-full overflow-hidden mb-6 rounded-2xl shadow-xl">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                  />
                </div>

                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-heading text-xl md:text-2xl font-light text-white mb-2 group-hover:text-[#D4AF37] transition-colors">{item.name}</h3>
                    <p className="text-sm font-light text-white/40">{item.desc}</p>
                  </div>
                  <span className="text-lg font-serif italic text-[#D4AF37]">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities (Editorial Cards) */}
      <section className="py-32 px-6 lg:px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
              Refined <span className="font-serif italic text-white/70">Hospitality</span>
            </h2>
            <p className="text-white/50 font-light max-w-2xl mx-auto text-lg">Every detail is designed to ensure an impeccable dining experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Wind, title: "Climate Controlled", desc: "Optimal comfort in our elegant AC dining halls." },
              { icon: Users, title: "Intimate Seating", desc: "Spacious arrangements ensuring privacy for families." },
              { icon: ShieldCheck, title: "Pristine Hygiene", desc: "Uncompromising cleanliness in our open kitchens." },
              { icon: Car, title: "Valet & Parking", desc: "Seamless arrival with dedicated secure parking." }
            ].map((facility, idx) => (
              <div key={idx} className="bg-[#0a0a0a] p-10 border border-white/5 hover:border-white/10 transition-colors group">
                <facility.icon className="w-8 h-8 text-[#D4AF37] mb-8" strokeWidth={1} />
                <h3 className="text-lg font-light text-white mb-4">{facility.title}</h3>
                <p className="text-white/40 font-light text-sm leading-relaxed">{facility.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-sliding Masonry/Gallery Carousel */}
      <section id="gallery" className="py-32 px-6 lg:px-8 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16 justify-center">
            <div className="h-px bg-[#D4AF37] w-8"></div>
            <p className="text-[#D4AF37] font-serif italic tracking-wider text-lg">Visual Journey</p>
            <div className="h-px bg-[#D4AF37] w-8"></div>
          </div>

          <Carousel
            plugins={[autoScrollPlugin.current]}
            className="w-full cursor-grab active:cursor-grabbing"
            opts={{ loop: true, align: "center", dragFree: true }}
          >
            <CarouselContent className="-ml-4">
              {galleryImages.map((src, idx) => (
                <CarouselItem key={idx} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="relative h-[400px] w-full overflow-hidden border border-white/10 group rounded-2xl shadow-lg">
                    <Image
                      src={src}
                      alt={`Gallery image ${idx}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Authentic Reviews Section */}
      <section id="reviews" className="py-32 px-6 lg:px-8 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
              Guest <span className="font-serif italic text-white/70">Reflections</span>
            </h2>
            <div className="flex items-center justify-center gap-3 bg-[#0a0a0a] border border-white/10 px-6 py-3 w-max mx-auto text-sm uppercase tracking-widest text-white/70">
              <span className="text-white font-bold text-lg">4.8</span>
              <div className="flex gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span>Google Reviews</span>
            </div>
          </div>

          <Carousel className="w-full cursor-grab active:cursor-grabbing" opts={{ align: "start" }}>
            <CarouselContent className="-ml-6">
              {reviews.map((review, idx) => (
                <CarouselItem key={idx} className="pl-6 md:basis-1/2 lg:basis-1/3">
                  <div className="h-full bg-[#0a0a0a] p-10 border border-white/5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white/5 flex items-center justify-center text-[#D4AF37] font-serif text-xl border border-white/10">
                            {review.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-white text-sm uppercase tracking-wider mb-1">{review.name}</h4>
                            <div className="flex text-[#D4AF37] gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < Math.floor(review.rating) ? 'fill-current' : 'fill-white/10 text-white/10'}`} />
                              ))}
                            </div>
                          </div>
                        </div>
                        {/* Premium 'G' Trust Indicator */}
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                          <span className="text-xs font-serif italic text-[#D4AF37]">G</span>
                        </div>
                      </div>
                      <p className="text-white/60 font-light leading-relaxed mb-6">"{review.text}"</p>
                    </div>
                    <p className="text-xs text-white/30 uppercase tracking-widest">{review.date}</p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-8 mt-16">
              <CarouselPrevious className="relative inset-0 translate-y-0 h-12 w-12 border border-white/20 bg-transparent hover:bg-white hover:text-black text-white rounded-none transition-colors" />
              <CarouselNext className="relative inset-0 translate-y-0 h-12 w-12 border border-white/20 bg-transparent hover:bg-white hover:text-black text-white rounded-none transition-colors" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Minimal FAQ & Reservation Form Side-by-Side */}
      <section className="py-32 px-6 lg:px-8 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">

            {/* FAQ */}
            <div>
              <div className="mb-12">
                <p className="text-[#D4AF37] font-serif italic tracking-wider text-sm mb-4">Guest Enquiries</p>
                <h2 className="font-heading text-3xl md:text-4xl font-light text-white">Frequently Asked</h2>
              </div>
              <Accordion className="w-full">
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border-b border-white/10 py-2">
                    <AccordionTrigger className="text-white font-light hover:no-underline py-6 text-left text-lg group">
                      <span className="group-hover:text-[#D4AF37] transition-colors">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-white/50 font-light leading-relaxed pb-8 text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Reservation Form */}
            <div id="reservation" className="bg-[#050505] p-10 md:p-14 border border-white/5">
              <h3 className="font-heading text-3xl font-light text-white mb-2">Book a Table</h3>
              <p className="text-white/40 font-light mb-10 text-sm">Reserve your culinary experience</p>

              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-widest text-white/50">Full Name</label>
                    <Input placeholder="John Doe" className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 h-10 text-white focus-visible:ring-0 focus-visible:border-[#D4AF37]" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-widest text-white/50">Phone Number</label>
                    <Input placeholder="+91" className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 h-10 text-white focus-visible:ring-0 focus-visible:border-[#D4AF37]" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-widest text-white/50">Date</label>
                    <Input type="date" className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 h-10 text-white/50 focus-visible:ring-0 focus-visible:border-[#D4AF37] [color-scheme:dark]" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-widest text-white/50">Guests</label>
                    <Select>
                      <SelectTrigger className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 h-10 text-white focus:ring-0 focus:border-[#D4AF37]">
                        <SelectValue placeholder="Number of guests" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0a0a0a] border-white/10 text-white">
                        <SelectItem value="2">2 Guests</SelectItem>
                        <SelectItem value="4">4 Guests</SelectItem>
                        <SelectItem value="6">6 Guests</SelectItem>
                        <SelectItem value="group">Large Group (6+)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="pt-6">
                  <Button className="w-full h-14 bg-white text-black hover:bg-white/90 text-sm uppercase tracking-widest font-bold rounded-none">
                    Confirm Reservation
                  </Button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Elegant Multi-Action CTA */}
      <section className="py-32 px-6 lg:px-8 relative overflow-hidden bg-[#050505]">
        {/* Deep luxurious gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a0a] to-[#050505] z-0" />

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-white mb-8 leading-[1.1]">
            We await your <span className="font-serif italic text-white/70">Arrival.</span>
          </h2>
          <p className="text-white/50 text-lg mb-16 max-w-xl mx-auto font-light leading-relaxed">
            From intimate dinners to grand celebrations, Tiwari Rest House promises an unforgettable culinary journey.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="#reservation" className="text-xs uppercase tracking-widest text-[#050505] bg-[#D4AF37] px-10 py-5 hover:bg-white transition-colors duration-500 w-full sm:w-auto font-bold text-center">
              Reserve Table
            </Link>
            <Link href="#menu" className="text-xs uppercase tracking-widest text-white border border-white/20 px-10 py-5 hover:bg-white/5 transition-colors duration-500 w-full sm:w-auto text-center flex justify-center items-center gap-2">
              <Utensils className="w-4 h-4" /> View Menu
            </Link>
            <a href="https://wa.me/918103488384" target="_blank" rel="noreferrer" className="text-xs uppercase tracking-widest text-[#25D366] border border-[#25D366]/30 px-10 py-5 hover:bg-[#25D366]/10 transition-colors duration-500 w-full sm:w-auto text-center flex justify-center items-center gap-2">
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer with Map */}
      <footer id="contact" className="bg-[#0a0a0a] pt-24 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">

            {/* Brand */}
            <div className="lg:col-span-3">
              <Link href="/" className="flex flex-col mb-8">
                <span className="font-heading text-2xl font-light tracking-wide text-white leading-none mb-1">
                  <span className="text-[#D4AF37] font-serif italic">Tiwari</span> Rest House
                </span>
              </Link>
              <p className="text-white/40 font-light text-sm leading-relaxed mb-8">
                The pinnacle of pure vegetarian dining in Vidisha, Madhya Pradesh.
              </p>

              <div className="flex items-center gap-4">
                <a href="https://wa.me/918103488384" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors text-white/70">
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a href="tel:+918103488384" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors text-white/70">
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="lg:col-span-2 lg:pl-8">
              <h4 className="text-xs uppercase tracking-[0.2em] mb-8 text-[#D4AF37]">Links</h4>
              <ul className="space-y-4">
                <li><Link href="#home" className="text-white/60 hover:text-white transition-colors font-light text-sm">Home</Link></li>
                <li><Link href="#about" className="text-white/60 hover:text-white transition-colors font-light text-sm">Our Story</Link></li>
                <li><Link href="#menu" className="text-white/60 hover:text-white transition-colors font-light text-sm">Signature Menu</Link></li>
                <li><Link href="#gallery" className="text-white/60 hover:text-white transition-colors font-light text-sm">Ambiance Gallery</Link></li>
                <li><Link href="#reviews" className="text-white/60 hover:text-white transition-colors font-light text-sm">Guest Reviews</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h4 className="text-xs uppercase tracking-[0.2em] mb-8 text-[#D4AF37]">Contact & Hours</h4>
              <ul className="space-y-6">
                <li className="text-white/60 font-light text-sm leading-relaxed flex items-start gap-4">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0 opacity-50" />
                  Gali No. 7, Near Bus Stand<br />Vidisha, MP 464001
                </li>
                <li className="text-white/60 font-light text-sm flex items-center gap-4">
                  <Clock className="w-4 h-4 flex-shrink-0 opacity-50" />
                  Mon - Sun: 11:00 AM - 11:30 PM
                </li>
                <li className="text-white/60 font-light text-sm flex items-center gap-4">
                  <Phone className="w-4 h-4 flex-shrink-0 opacity-50" />
                  <a href="tel:08103486384" className="hover:text-white">081034 86384</a>
                </li>
              </ul>
            </div>

            {/* Google Maps Integration */}
            <div className="lg:col-span-4">
              <div className="w-full h-full min-h-[250px] border border-white/10 p-2 bg-[#050505]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.484978772118!2d77.8155428!3d23.5150531!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c05aef49f4bd5%3A0xe37613b22b57d4c8!2sTiwari%20rest%20house%2Crestaurant%20and%20bhojnalaya!5e0!3m2!1sen!2sin!4v1780811640355!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '230px' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                ></iframe>
              </div>
            </div>

          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-white/30 text-xs font-light tracking-wide">© {new Date().getFullYear()} Tiwari Rest House. All Rights Reserved.</p>
            <p className="text-white/30 text-xs font-light tracking-wide">Curated for Excellence</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <a
          href="tel:+918103488384"
          className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
          aria-label="Call Us"
        >
          <Phone className="w-6 h-6 text-[#050505]" />
        </a>
        <a
          href="https://wa.me/918103488384"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:scale-110 transition-transform"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </a>
      </div>

    </div>
  );
}
