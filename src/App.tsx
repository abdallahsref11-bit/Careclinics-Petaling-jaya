/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Clock, 
  Calendar as CalendarIcon, 
  MapPin, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  ChevronRight, 
  Star,
  Users,
  ShieldCheck,
  HeartPulse,
  Activity,
  CalendarDays
} from 'lucide-react';

// --- Types ---
interface TimeSlot {
  time: string;
  available: boolean;
}

// --- Components ---

const Preloader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="mb-8 p-6 bg-clinic-mint rounded-full"
      >
        <Stethoscope className="w-16 h-16 text-clinic-blue" />
      </motion.div>
      
      <div className="relative flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-4xl font-serif font-bold text-clinic-trust mb-4 text-center"
        >
          Careclinics Petaling Jaya
        </motion.h1>
        
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{ delay: 1, duration: 1, ease: "circOut" }}
          className="h-1 bg-clinic-blue rounded-full mb-4"
        />
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="text-lg text-gray-500 font-sans tracking-widest"
        >
          YOUR HEALTH, OUR PRIORITY
        </motion.p>
      </div>
    </motion.div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 glass shadow-sm' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Stethoscope className="w-8 h-8 text-clinic-blue" />
          <span className="text-xl font-serif font-bold text-clinic-blue">Careclinics</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#hero" className="hover:text-clinic-blue transition-colors">Home</a>
          <a href="#booking" className="hover:text-clinic-blue transition-colors">Booking</a>
          <a href="#services" className="hover:text-clinic-blue transition-colors">Services</a>
          <a href="#contact" className="hover:text-clinic-blue transition-colors">Contact</a>
          <a 
            href="#booking" 
            className="px-6 py-2.5 bg-clinic-blue text-white rounded-full hover:bg-clinic-blue/90 transition-all active:scale-95"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800); // Slightly more than 2.5s for smooth exit
    const clock = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(clock);
    };
  }, []);

  const isOpen = useMemo(() => {
    const hours = currentTime.getHours();
    return hours >= 8 && hours < 19;
  }, [currentTime]);

  const bookingDate = useMemo(() => {
    return selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  }, [selectedDate]);

  const timeSlots: TimeSlot[] = [
    { time: "08:00 AM", available: true },
    { time: "09:00 AM", available: true },
    { time: "10:00 AM", available: true },
    { time: "11:00 AM", available: true },
    { time: "12:00 PM", available: true },
    { time: "02:00 PM", available: true },
    { time: "03:00 PM", available: true },
    { time: "04:00 PM", available: true },
    { time: "05:00 PM", available: true },
    { time: "06:00 PM", available: true },
  ];

  const handleWhatsAppBooking = () => {
    if (!selectedTime) return;
    const message = `Hello Careclinics! I would like to book an appointment for:\nDate: ${bookingDate}\nTime: ${selectedTime}`;
    window.open(`https://wa.me/60169311128?text=${encodeURIComponent(message)}`, '_blank');
  };

  const peakHoursData = [
    { hour: "8am", level: 30 },
    { hour: "10am", level: 85 },
    { hour: "12pm", level: 60 },
    { hour: "2pm", level: 40 },
    { hour: "4pm", level: 90 },
    { hour: "6pm", level: 25 },
  ];

  return (
    <div className="relative min-h-screen">
      <AnimatePresence>
        {loading && <Preloader key="loader" />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          
          <main className="pt-24">
            {/* Hero Section */}
            <section id="hero" className="relative px-6 py-12 md:py-24 overflow-hidden">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-3 mb-6 bg-clinic-blue/5 w-fit px-4 py-2 rounded-full border border-clinic-blue/10">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-semibold text-clinic-blue">4.8 Rating (139 Reviews)</span>
                  </div>
                  
                  <h2 className="text-5xl md:text-7xl font-serif font-bold text-clinic-trust mb-8 leading-tight">
                    Compassionate Care <br />
                    <span className="text-clinic-blue italic">For Your Family</span>
                  </h2>
                  
                  <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
                    Personalized healthcare solutions in Damansara Jaya. We believe in building 
                    lifelong relationships through trust and expert medical care.
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <a 
                      href="#booking"
                      className="px-8 py-4 bg-clinic-blue text-white rounded-full font-bold shadow-lg shadow-clinic-blue/20 hover:scale-105 transition-all text-center"
                    >
                      Instant Booking
                    </a>
                    <a 
                      href="tel:+60169311128"
                      className="px-8 py-4 glass rounded-full font-bold text-clinic-trust hover:bg-white/90 transition-all flex items-center justify-center gap-2"
                    >
                      <Phone className="w-5 h-5" />
                      Contact Us
                    </a>
                    <a 
                      href="#contact"
                      className="px-8 py-4 border-2 border-clinic-blue/20 rounded-full font-bold text-clinic-blue hover:bg-clinic-blue hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <MapPin className="w-5 h-5" />
                      View Location
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Status & Time Card */}
                  <div className="glass p-8 rounded-3xl relative z-10 shadow-xl border border-white/40">
                    <div className="flex justify-between items-start mb-10">
                      <div>
                        <p className="text-gray-400 text-xs tracking-widest uppercase mb-2">Damansara Jaya Time</p>
                        <h3 className="text-4xl font-serif font-bold text-clinic-trust">
                          {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        </h3>
                        <p className="text-gray-500 text-sm">{currentTime.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' })}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-2 mb-2">
                          <motion.div 
                            animate={{ opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className={`w-3 h-3 rounded-full ${isOpen ? 'bg-green-500 shadow-sm shadow-green-400' : 'bg-red-500'}`}
                          />
                          <span className={`text-sm font-bold ${isOpen ? 'text-green-600' : 'text-red-600'}`}>
                            {isOpen ? 'OPEN NOW' : 'CLOSED'}
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-400">Closes at 7:00 PM</span>
                      </div>
                    </div>

                    {/* Peak Hours Card */}
                    <div className="bg-white/50 p-6 rounded-2xl border border-white/60">
                      <div className="flex items-center gap-2 mb-6">
                        <Activity className="w-5 h-5 text-clinic-blue" />
                        <span className="text-sm font-bold text-clinic-trust">Peak Hours Analysis</span>
                      </div>
                      <div className="flex items-end justify-between h-24 gap-2">
                        {peakHoursData.map((data) => (
                          <div key={data.hour} className="flex flex-col items-center flex-1 group">
                            <motion.div 
                              initial={{ height: 0 }}
                              whileInView={{ height: `${data.level}%` }}
                              className={`w-full rounded-t-lg transition-all duration-500 ${data.level > 70 ? 'bg-red-400' : 'bg-clinic-blue/40'} group-hover:bg-clinic-blue`}
                            />
                            <span className="text-[10px] text-gray-400 mt-2">{data.hour}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinic-blue/10 rounded-full blur-3xl opacity-50" />
                  <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-clinic-mint/40 rounded-full blur-3xl opacity-50" />
                </motion.div>
              </div>
            </section>

            {/* Services Section */}
            <section id="services" className="px-6 py-24 bg-white/30">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-serif font-bold text-clinic-trust mb-4"
                  >
                    Our Healthcare Services
                  </motion.h2>
                  <p className="text-gray-500 max-w-2xl mx-auto">
                    Modern diagnostic and treatment solutions provided by our team of experienced professionals in a comfortable environment.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    { icon: <Users className="w-10 h-10" />, title: "General Consultation", tags: ["Family care", "Diagnosis"] },
                    { icon: <HeartPulse className="w-10 h-10" />, title: "Health Screening", tags: ["Full Checkup", "Fast Results"] },
                    { icon: <Activity className="w-10 h-10" />, title: "Minor Surgery", tags: ["Safe", "Expert Hands"] },
                    { icon: <ShieldCheck className="w-10 h-10" />, title: "Vaccinations", tags: ["Dengue", "Pediatric"] },
                  ].map((service, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ translateY: -10 }}
                      className="p-8 glass rounded-3xl border border-white/60 group cursor-default"
                    >
                      <div className="mb-6 p-4 bg-clinic-blue/5 rounded-2xl w-fit text-clinic-blue group-hover:bg-clinic-blue group-hover:text-white transition-all">
                        {service.icon}
                      </div>
                      <h4 className="text-xl font-serif font-bold text-clinic-trust mb-3">{service.title}</h4>
                      <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                        Comprehensive care tailored to your specific needs and medical history.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.tags.map(tag => (
                          <span key={tag} className="text-[10px] px-2 py-1 bg-white rounded-md border border-gray-100 font-medium text-gray-500 capitalize">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Booking System Section */}
            <section id="booking" className="px-6 py-24">
              <div className="max-w-7xl mx-auto">
                <div className="glass rounded-[40px] p-8 md:p-16 border border-white/80 shadow-2xl overflow-hidden relative">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3 mb-6 font-bold text-clinic-blue">
                        <CalendarDays className="w-6 h-6" />
                        <span className="uppercase tracking-widest text-sm">Smart Booking System</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-serif font-bold text-clinic-trust mb-8">
                        Select Your Prefered <br />
                        <span className="italic text-clinic-blue">Visit Time</span>
                      </h2>
                      
                      <div className="p-6 bg-white/40 rounded-3xl border border-white/60 mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-sm font-bold">April 2026</span>
                            <div className="flex gap-2">
                                <button className="p-2 hover:bg-white rounded-full transition-colors"><ChevronRight className="w-4 h-4 rotate-180" /></button>
                                <button className="p-2 hover:bg-white rounded-full transition-colors"><ChevronRight className="w-4 h-4" /></button>
                            </div>
                        </div>
                        <div className="grid grid-cols-7 gap-y-4 text-center">
                          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                            <span key={d} className="text-[10px] font-bold text-gray-400 uppercase">{d}</span>
                          ))}
                          {Array.from({ length: 30 }).map((_, i) => {
                            const day = i + 1;
                            const isPast = day < currentTime.getDate();
                            const isSelected = selectedDate.getDate() === day;
                            const isBusy = (day % 4 === 0);
                            
                            return (
                              <button
                                key={i}
                                disabled={isPast}
                                onClick={() => setSelectedDate(new Date(2026, 3, day))}
                                className={`relative p-2 text-sm font-medium rounded-xl transition-all ${
                                  isPast ? 'text-gray-300 cursor-not-allowed' : 
                                  isSelected ? 'bg-clinic-blue text-white shadow-lg shadow-clinic-blue/40' :
                                  'hover:bg-white text-clinic-trust'
                                }`}
                              >
                                {day}
                                {!isPast && isBusy && !isSelected && (
                                    <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-400 rounded-full" />
                                )}
                                {!isPast && !isBusy && !isSelected && (
                                    <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-green-400 rounded-full" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-6 flex justify-center gap-6 text-[10px] font-bold uppercase tracking-wider">
                            <div className="flex items-center gap-2 text-green-500">
                                <div className="w-2 h-2 rounded-full bg-green-500" /> Available
                            </div>
                            <div className="flex items-center gap-2 text-red-500">
                                <div className="w-2 h-2 rounded-full bg-red-400" /> Busy
                            </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <div className="bg-white/40 p-8 rounded-3xl border border-white/60 h-full">
                        <p className="text-clinic-trust text-sm font-bold mb-6 flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          Work Hours Available ({bookingDate})
                        </p>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot.time}
                              onClick={() => setSelectedTime(slot.time)}
                              className={`p-4 rounded-2xl border text-sm font-bold transition-all ${
                                selectedTime === slot.time 
                                ? 'bg-clinic-blue text-white border-clinic-blue shadow-lg scale-105' 
                                : 'bg-white/80 border-white hover:border-clinic-blue/30 text-clinic-trust'
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>

                        <button
                          disabled={!selectedTime}
                          onClick={handleWhatsAppBooking}
                          className={`w-full py-6 rounded-3xl flex items-center justify-center gap-3 font-serif text-xl font-bold transition-all ${
                            selectedTime 
                            ? 'bg-[#25D366] text-white shadow-xl hover:scale-[1.02] active:scale-100' 
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          <MessageCircle className="w-7 h-7" />
                          Book via WhatsApp
                        </button>
                        
                        <p className="mt-6 text-xs text-gray-400 text-center uppercase tracking-widest leading-loose">
                          You will be redirected to WhatsApp <br /> to confirm your appointment
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-1/2 h-full bg-clinic-blue/5 -skew-x-12 -translate-y-12" />
                </div>
              </div>
            </section>

            {/* Working Hours & Expert Note Section */}
            <section className="px-6 py-24 mb-24">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 glass rounded-[32px] p-10 border border-white/60"
                    >
                        <h3 className="text-2xl font-serif font-bold text-clinic-trust mb-8">Opening Hours</h3>
                        <div className="space-y-4">
                            {[
                                { day: "Monday", hours: "8:00 AM - 7:00 PM" },
                                { day: "Tuesday", hours: "8:00 AM - 7:00 PM" },
                                { day: "Wednesday", hours: "8:00 AM - 7:00 PM" },
                                { day: "Thursday", hours: "8:00 AM - 7:00 PM" },
                                { day: "Friday", hours: "8:00 AM - 7:00 PM" },
                                { day: "Saturday", hours: "8:00 AM - 7:00 PM" },
                                { day: "Sunday", hours: "Closed" },
                            ].map((item) => {
                                const isToday = currentTime.toLocaleDateString('en-US', { weekday: 'long' }) === item.day;
                                return (
                                    <div key={item.day} className={`flex justify-between items-center p-3 rounded-xl transition-all ${isToday ? 'bg-clinic-blue text-white shadow-lg' : 'hover:bg-white/40'}`}>
                                        <span className="font-bold">{item.day}</span>
                                        <span className={`text-sm ${isToday ? 'text-white' : 'text-gray-500'}`}>{item.hours}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 glass rounded-[32px] p-10 border border-white/60 bg-clinic-mint/20 relative overflow-hidden"
                    >
                        <div className="flex gap-6 items-start relative z-10">
                            <img 
                                src="https://picsum.photos/seed/doctor1/200/200" 
                                alt="Dr. Wee Shea Ann" 
                                className="w-24 h-24 rounded-2xl object-cover shadow-lg border-2 border-white"
                                referrerPolicy="no-referrer"
                            />
                            <div>
                                <h3 className="text-2xl font-serif font-bold text-clinic-trust mb-2">Dr. Wee Shea Ann</h3>
                                <p className="text-clinic-blue font-bold text-sm uppercase tracking-widest mb-4">Medical Director</p>
                                <div className="space-y-4 text-gray-600 italic font-serif text-lg leading-relaxed">
                                    <p>"Patience and listening are as critical as diagnosis. We treat people, not just symptoms."</p>
                                    <p className="not-italic text-sm text-clinic-trust/60 font-sans">15+ years experience in Family Medicine</p>
                                </div>
                            </div>
                        </div>
                        <CheckCircle2 className="absolute bottom-8 right-8 w-16 h-16 text-clinic-blue/10" />
                    </motion.div>
                </div>
            </section>

            {/* Contact & Map Section */}
            <section id="contact" className="px-6 py-24 bg-clinic-trust text-white rounded-t-[60px]">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12">Connect With <br />Our Medical Team</h2>
                            <div className="space-y-8">
                                <div className="flex items-start gap-6 group cursor-pointer">
                                    <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-clinic-blue transition-colors">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs tracking-widest uppercase mb-1">Our Location</p>
                                        <p className="text-lg leading-relaxed">69, Jalan SS 22/11, Damansara Jaya, <br />47400 Petaling Jaya, Selangor</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-6 group cursor-pointer">
                                    <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-clinic-blue transition-colors">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs tracking-widest uppercase mb-1">Emergency Call</p>
                                        <p className="text-2xl font-serif font-bold">016-931 1128</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-6 group cursor-pointer">
                                    <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-[#25D366] transition-colors">
                                        <MessageCircle className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs tracking-widest uppercase mb-1">Quick WhatsApp</p>
                                        <p className="text-lg font-bold">Health Assistance Chat</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="h-[400px] rounded-[40px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl relative">
                            <iframe 
                                title="Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.9238321046835!2d101.61460361421255!3d3.1251341542385153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc494955555555%3A0x6b4ef1788734606f!2s69%2C%20Jalan%20SS%2022%2F11%2C%20Damansara%20Jaya%2C%2047400%20Petaling%20Jaya%2C%20Selangor!5e0!3m2!1sen!2smy!4v1620000000000!5m2!1sen!2smy" 
                                className="w-full h-full border-0"
                                loading="lazy"
                            ></iframe>
                            <div className="absolute inset-0 pointer-events-none border-[12px] border-clinic-trust"></div>
                        </div>
                    </div>

                    <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-2">
                            <Stethoscope className="w-6 h-6 text-clinic-blue" />
                            <span className="text-lg font-serif font-bold">Careclinics</span>
                        </div>
                        <p className="text-gray-500 text-sm">© 2026 Careclinics Petaling Jaya. All rights reserved.</p>
                        <div className="flex gap-6 text-gray-500 text-sm">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </section>
          </main>
        </>
      )}
    </div>
  );
}
