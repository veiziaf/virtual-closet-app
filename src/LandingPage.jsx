import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Camera, Shirt, Sparkles } from "lucide-react";

export default function LandingPage() {
  const showcase = [
    { title: 'Futuristic Closet', alt: 'Futuristic Closet Graphic', src: '/card1.png' },
    { title: 'Outfit Planning', alt: 'Outfit Planning UI', src: '/card2.png' },
    { title: 'Analytics', alt: 'Analytics Graph', src: '/card3.png' },
    { title: 'AI Style Insights', alt: 'AI Style Insights', src: '/card4.png' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-pink-50 to-white text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 lg:px-20 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-pink-300 rounded-xl flex items-center justify-center shadow-md">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white"><path d="M4 7h16M4 12h16M4 17h16" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span className="font-semibold text-lg">Virtual Closet</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-700">
          <a href="#features" className="hover:text-gray-900">Features</a>
          <a href="#about" className="hover:text-gray-900">About</a>
          <a href="#contact" className="hover:text-gray-900">Contact</a>
          <button className="ml-4 px-4 py-2 bg-indigo-500 text-white rounded-xl shadow-sm hover:bg-indigo-400">Sign in</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 lg:px-20 py-12 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900"
          >
            Your AI‑Powered<br /> Virtual Closet
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="mt-6 text-lg text-gray-700 max-w-xl"
          >
            Manage your wardrobe, get outfit suggestions, and shop smartly — all in one elegant, personalized app. Reduce decision fatigue and build a more sustainable closet.
          </motion.p>

          <div className="mt-8 flex gap-4">
            <motion.button whileHover={{ scale: 1.03 }} className="px-6 py-3 bg-indigo-500 text-white rounded-2xl font-medium shadow">Get Started <ArrowRight size={16} className="inline-block ml-2" /></motion.button>
            <motion.button whileHover={{ scale: 1.03 }} className="px-6 py-3 bg-white border border-gray-200 rounded-2xl font-medium">Learn More</motion.button>
          </div>

          <div className="mt-8 flex gap-6 items-center text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow"> <Camera size={16} /></div>
              <div>
                <div className="font-semibold text-gray-800">Scan your clothes</div>
                <div className="text-xs">Quick photo-to-closet AI</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow"> <Shirt size={16} /></div>
              <div>
                <div className="font-semibold text-gray-800">Daily outfits</div>
                <div className="text-xs">Weather & calendar-aware</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="rounded-3xl overflow-hidden shadow-2xl relative">
            {/* Floating Decorative Shapes */}
            <div className="absolute top-6 right-6 w-24 h-24 bg-indigo-300/30 rounded-2xl blur-xl animate-pulse" />
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-pink-300/20 rounded-full blur-2xl animate-spin" />
            <div className="absolute top-1/2 -left-6 w-20 h-20 bg-yellow-200/30 rounded-lg blur-xl animate-bounce" />
            {/* Hero Image */}
            <img src="/hero.png" alt="Hero Visual" className="w-full h-[480px] object-cover rounded-3xl" />
          </motion.div>

          {/* layered soft gradients */}
          <div className="absolute -bottom-8 -right-8 w-56 h-56 rounded-full bg-gradient-to-br from-pink-300/30 to-indigo-300/20 blur-3xl pointer-events-none" />
          <div className="absolute top-6 -left-6 w-40 h-40 rounded-full bg-gradient-to-br from-yellow-200/30 to-indigo-200/20 blur-2xl pointer-events-none" />
        </div>
      </header>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 lg:px-20 py-16 grid md:grid-cols-3 gap-8">
        {[
          { icon: <Camera size={28} className="text-indigo-500"/>, title: 'Scan & Organize', desc: 'AI-powered closet scanning with auto-tagging.' },
          { icon: <Shirt size={28} className="text-pink-500"/>, title: 'Smart Outfits', desc: 'Outfit suggestions for every occasion.' },
          { icon: <Sparkles size={28} className="text-green-400"/>, title: 'Resell & Swap', desc: 'Buy, sell, or exchange within your community.' }
        ].map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: i*0.08 }} className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-white to-gray-100 flex items-center justify-center mb-3">{f.icon}</div>
            <h4 className="font-semibold text-lg mb-2">{f.title}</h4>
            <p className="text-sm text-gray-600">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Vision & Mission */}
      <section className="max-w-5xl mx-auto px-6 lg:px-20 py-20 text-center">
        <h2 className="text-3xl font-bold mb-8">Our Vision & Mission</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/60 rounded-2xl p-8">
            <h3 className="font-semibold text-xl mb-3">Vision</h3>
            <p className="text-sm text-gray-700">To revolutionize how people interact with their wardrobes by creating the most intelligent, seamless, and sustainable virtual closet experience—helping millions simplify their fashion choices and reduce waste.</p>
          </div>
          <div className="bg-white/60 rounded-2xl p-8">
            <h3 className="font-semibold text-xl mb-3">Mission</h3>
            <p className="text-sm text-gray-700">Empower individuals to express their style effortlessly through AI-driven organization, smart outfit planning, and a community-focused marketplace that encourages mindful consumption.</p>
          </div>
        </div>
      </section>

      {/* About Virtual Closet */}
      <section id="about" className="max-w-6xl mx-auto px-6 lg:px-20 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">What Is Virtual Closet?</h2>
            <p className="text-gray-700 mb-4">Virtual Closet is a next‑generation wardrobe management platform designed to simplify your daily life. By digitizing your wardrobe, our AI organizes your clothes, suggests personalized outfits, tracks your usage habits, and connects you to a marketplace where you can buy, sell, or exchange fashion items within your community.</p>
            <p className="text-gray-700">Whether you want to curate a minimalist wardrobe, explore new combinations, or make fashion more sustainable—Virtual Closet adapts to your lifestyle.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-indigo-50 to-pink-50 rounded-2xl p-4 shadow-sm">
              <h4 className="font-semibold">AI Outfit Suggestions</h4>
              <p className="text-sm text-gray-600">Personalized looks based on your wardrobe and events.</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-indigo-50 rounded-2xl p-4 shadow-sm">
              <h4 className="font-semibold">Virtual Wardrobe</h4>
              <p className="text-sm text-gray-600">A clean, searchable archive of your clothes.</p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-indigo-50 rounded-2xl p-4 shadow-sm">
              <h4 className="font-semibold">Personalized Shopping</h4>
              <p className="text-sm text-gray-600">Buy pieces that perfectly match your existing items.</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-indigo-50 rounded-2xl p-4 shadow-sm">
              <h4 className="font-semibold">Community Marketplace</h4>
              <p className="text-sm text-gray-600">Sell or swap your gently used items locally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Graphic Showcase (4 cards with interactive animations) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-20 py-20">
        <h2 className="text-3xl font-bold text-center mb-10">Experience the Future of Your Wardrobe</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcase.map((card, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: i*0.08 }} whileHover={{ scale: 1.07, rotateY: 6, rotateX: -3 }} className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer">
              <motion.img src={card.src} alt={card.alt} className="w-full h-64 object-cover" initial={{ scale: 1.02 }} whileHover={{ scale: 1.08 }} transition={{ duration: 0.6 }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
              <div className="absolute bottom-6 left-6 z-10">
                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                <p className="text-sm text-white/90">{card.title === 'AI Style Insights' ? 'Smart trend detection and personal outfit recommendations powered by AI.' : 'Interactive preview of the feature.'}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-24 px-6 lg:px-20">
        <h2 className="text-3xl font-bold mb-4">Start Building Your Smart Closet Today</h2>
        <p className="mt-2 text-gray-700 max-w-2xl mx-auto">Join thousands of users who are simplifying their wardrobes, improving their style, and reducing waste.</p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button className="px-6 py-3 bg-indigo-500 text-white rounded-2xl shadow hover:bg-indigo-400 flex items-center gap-2">Download App <Smartphone size={16} /></button>
          <button className="px-6 py-3 bg-white border rounded-2xl">Contact Us</button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="text-center py-16 px-6 lg:px-20">
        <h2 className="text-3xl font-bold mb-6">Our Team</h2>
        <p className="text-gray-700 mb-8">For any inquiries, feel free to reach out.</p>
        <div className="max-w-md mx-auto bg-white/70 rounded-2xl shadow p-6">
          <ul className="text-gray-800 space-y-2 text-lg">
            <li>Bobur Fayziev</li>
            <li>Tatyana Gerasimenko</li>
            <li>Dilyafruz Khudoyberdieva</li>
            <li>Ra'no Bakhramova</li>
          </ul>
        </div>
      </section>

    </div>
  );
}