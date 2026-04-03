/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  ChevronDown, 
  Star, 
  ShieldCheck, 
  Truck, 
  Clock, 
  MessageCircle, 
  Phone,
  ArrowRight,
  Menu,
  X,
  Droplets,
  Sparkles,
  Heart
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
              Fumira
            </span>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#problem" className="text-gray-600 hover:text-rose-500 transition-colors">সমস্যা</a>
            <a href="#product" className="text-gray-600 hover:text-rose-500 transition-colors">সমাধান</a>
            <a href="#benefits" className="text-gray-600 hover:text-rose-500 transition-colors">বৈশিষ্ট্য</a>
            <a href="#reviews" className="text-gray-600 hover:text-rose-500 transition-colors">রিভিউ</a>
            <a href="#pricing" className="bg-rose-500 text-white px-5 py-2 rounded-full font-medium hover:bg-rose-600 transition-all shadow-lg shadow-rose-200">
              অর্ডার করুন
            </a>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-rose-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#problem" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600">সমস্যা</a>
              <a href="#product" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600">সমাধান</a>
              <a href="#benefits" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600">বৈশিষ্ট্য</a>
              <a href="#reviews" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-600">রিভিউ</a>
              <a href="#pricing" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-rose-500 font-bold">অর্ডার করুন</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-rose-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex justify-between items-center text-left hover:text-rose-600 transition-colors"
      >
        <span className="font-semibold text-lg text-gray-800">{question}</span>
        <ChevronDown className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-gray-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-rose-50/30 font-sans text-gray-900 selection:bg-rose-200">
      <Navbar />

      {/* Section 1: Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-rose-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1 rounded-full bg-rose-100 text-rose-600 font-semibold text-sm mb-6">
                আত্মবিশ্বাস ফিরে পাওয়ার নতুন শুরু
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                বুক ফাটে, কিন্তু মুখ ফাটে না — <span className="text-rose-500">আপনার স্ত্রীর না বলা কষ্টটা বুঝুন</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
                বিয়ের পরে বা মা হওয়ার পরে স্ট্রেচ মার্ক নিয়ে যে লজ্জা তিনি বহন করছেন, সেটা দূর করার সময় এসেছে। আজই তাঁর মুখে হাসি ফোটান।
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#pricing" 
                  className="inline-flex items-center justify-center px-8 py-4 bg-rose-500 text-white rounded-full font-bold text-lg hover:bg-rose-600 transition-all shadow-xl shadow-rose-200 group"
                >
                  এখনই অর্ডার করুন
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <div className="flex items-center gap-2 px-4 py-2">
                  <ShieldCheck className="text-green-500" />
                  <span className="text-sm font-medium text-gray-500">৩০ দিনের মানি ব্যাক গ্যারান্টি</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/skincare/800/1000" 
                  alt="Confident Woman" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-rose-50">
                <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center text-white">
                  <Star fill="currentColor" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">৪.৯/৫ রেটিং</p>
                  <p className="text-xs text-gray-500">৫০০০+ সন্তুষ্ট গ্রাহক</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Pain Points */}
      <section id="problem" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">আপনি কি এই পরিচিত দৃশ্যগুলো লক্ষ্য করেছেন?</h2>
            <div className="h-1.5 w-24 bg-rose-500 mx-auto rounded-full" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Heart className="text-rose-500" />, text: "একান্ত মুহূর্তে লজ্জা পাচ্ছেন, আগের মতো কাছে আসছেন না" },
              { icon: <Sparkles className="text-rose-500" />, text: "পছন্দের পোশাক পরে আর সাজতে চান না" },
              { icon: <ShieldCheck className="text-rose-500" />, text: "বেড়াতে যাওয়ার কথা বললে নিজেকে আড়াল করেন" },
              { icon: <MessageCircle className="text-rose-500" />, text: "ভেতরে ভেতরে কষ্ট পাচ্ছেন, কিন্তু বলছেন না" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-rose-50 border border-rose-100 text-center"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                  {item.icon}
                </div>
                <p className="text-gray-700 font-medium leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <p className="text-2xl font-semibold text-gray-800 italic">
              "এই কষ্টটা তাঁর একার না — এটা আপনার সম্পর্কেরও কষ্ট।"
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Product Intro */}
      <section id="product" className="py-20 bg-rose-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">পরিচয় করিয়ে দিচ্ছি — <span className="text-rose-500">Fumira Stretch Mark Remover Cream</span></h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                ফুমিরা স্ট্রেচ মার্ক রিমুভার ক্রিম বিশেষভাবে তৈরি করা হয়েছে গর্ভাবস্থা বা ওজন পরিবর্তনের ফলে হওয়া জেদি দাগ দূর করতে। এটি ত্বকের গভীর থেকে কাজ করে এবং প্রাকৃতিক উজ্জ্বলতা ফিরিয়ে আনে।
              </p>
              
              <div className="space-y-6">
                <h3 className="font-bold text-xl">মূল উপাদানসমূহ:</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Shea Butter", desc: "গভীর ময়েশ্চারাইজিং" },
                    { name: "Vitamin E", desc: "ত্বকের কোষ মেরামত" },
                    { name: "Collagen", desc: "ইলাস্টিসিটি বৃদ্ধি" },
                    { name: "Aloe Vera", desc: "শীতলতা ও আরাম" }
                  ].map((ing, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 bg-rose-500 rounded-full p-0.5">
                        <CheckCircle2 size={16} className="text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{ing.name}</p>
                        <p className="text-xs text-gray-500">{ing.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-rose-200 rounded-full blur-3xl opacity-30 animate-pulse" />
                <img 
                  src="https://picsum.photos/seed/product/600/600" 
                  alt="Fumira Product" 
                  className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl transform hover:rotate-2 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Benefits */}
      <section id="benefits" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Fumira কেন আলাদা?</h2>
            <p className="text-gray-500">হাজারো নারীর আস্থার প্রতীক</p>
          </div>
          
          <div className="overflow-hidden rounded-3xl border border-rose-100 shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-rose-500 text-white">
                  <th className="p-6 text-lg font-bold">বৈশিষ্ট্য</th>
                  <th className="p-6 text-lg font-bold">বিস্তারিত</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-100">
                {[
                  { title: "✔️ স্ট্রেচ মার্ক কমায়", desc: "নিয়মিত ব্যবহারে দৃশ্যমান পরিবর্তন" },
                  { title: "✔️ স্কিন স্মুথ ও সফট করে", desc: "ত্বকের আর্দ্রতা ধরে রাখে" },
                  { title: "✔️ স্কিন টাইট করে", desc: "ঝুলে পড়া ত্বকে কার্যকর" },
                  { title: "✔️ পার্শ্বপ্রতিক্রিয়া মুক্ত", desc: "সব ধরনের ত্বকের জন্য নিরাপদ" },
                  { title: "✔️ সহজ ব্যবহার", desc: "দিনে মাত্র একবার" }
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-rose-50 transition-colors">
                    <td className="p-6 font-bold text-gray-800">{row.title}</td>
                    <td className="p-6 text-gray-600">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 5: Testimonials */}
      <section id="reviews" className="py-20 bg-rose-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">তারা ব্যবহার করেছেন, নিজেই দেখুন</h2>
            <div className="flex justify-center gap-1 text-yellow-400 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "আফসানা মিমি", 
                role: "গৃহিণী", 
                text: "বাচ্চা হওয়ার পর পেটের দাগ নিয়ে খুব চিন্তায় ছিলাম। ফুমিরা ব্যবহার করে ২ মাসেই অনেক ভালো রেজাল্ট পেয়েছি।",
                img: "https://i.pravatar.cc/150?u=1"
              },
              { 
                name: "কামরুল হাসান", 
                role: "স্বামী", 
                text: "আমার স্ত্রীকে এটা গিফট করেছিলাম। ওর আত্মবিশ্বাস ফিরে আসতে দেখে আমার খুব ভালো লাগছে। ধন্যবাদ ফুমিরা!",
                img: "https://i.pravatar.cc/150?u=2"
              },
              { 
                name: "নুসরাত জাহান", 
                role: "চাকরিজীবী", 
                text: "অনেক ক্রিম ট্রাই করেছি কিন্তু কাজ হয়নি। ফুমিরা সত্যিই জাদুর মতো কাজ করে। স্কিন এখন অনেক স্মুথ।",
                img: "https://i.pravatar.cc/150?u=3"
              }
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-rose-50"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{review.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: How to Use */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">মাত্র ৩টি ধাপে শুরু করুন</h2>
            <p className="text-gray-500">সহজ ব্যবহার, সেরা ফলাফল</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-rose-100 -translate-y-1/2 z-0" />
            
            {[
              { step: "১", icon: "🧼", title: "পরিষ্কার করুন", desc: "আক্রান্ত স্থানটি হালকা গরম পানি দিয়ে পরিষ্কার করে শুকিয়ে নিন।" },
              { step: "২", icon: "🤲", title: "ম্যাসাজ করুন", desc: "পরিমাণমতো ফুমিরা ক্রিম লাগিয়ে আলতো করে ৫ মিনিট ম্যাসাজ করুন।" },
              { step: "৩", icon: "📅", title: "নিয়মিত ব্যবহার", desc: "সেরা ফলাফলের জন্য প্রতিদিন অন্তত একবার নিয়মিত ব্যবহার করুন।" }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 text-center">
                <div className="w-20 h-20 bg-white border-4 border-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl shadow-xl">
                  {item.icon}
                </div>
                <div className="bg-rose-500 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto -mt-10 mb-6 relative z-20 font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Trust & Guarantee */}
      <section className="py-16 bg-rose-600 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <ShieldCheck size={64} className="mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">ঝুঁকি শূন্য — ৩০ দিনের মানি ব্যাক গ্যারান্টি</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto mb-10">
            "যদি সন্তুষ্ট না হন, পুরো টাকা ফেরত পাবেন — কোনো প্রশ্ন নেই। আমরা আমাদের পণ্যের গুণগত মান নিয়ে শতভাগ নিশ্চিত।"
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-80">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} />
              <span>১০০% অরিজিনাল</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} />
              <span>নিরাপদ পেমেন্ট</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} />
              <span>দ্রুত ডেলিভারি</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Pricing & Offer */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">আজই তাঁর আত্মবিশ্বাস ফিরিয়ে দিন</h2>
            <p className="text-rose-500 font-bold animate-bounce">সীমিত সময়ের জন্য অফার চলছে!</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Single Pack */}
            <div className="bg-white rounded-3xl border-2 border-rose-100 p-8 shadow-lg hover:border-rose-500 transition-all flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">সিঙ্গেল প্যাক</h3>
                <p className="text-gray-500">১ মাসের কোর্স</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold text-gray-900">৳৯৫০</span>
                <span className="text-lg text-gray-400 line-through ml-2">৳১২০০</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-green-500" />
                  <span>১টি ফুমিরা ক্রিম</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-green-500" />
                  <span>ডেলিভারি চার্জ প্রযোজ্য</span>
                </li>
              </ul>
              <button className="w-full py-4 bg-gray-100 text-gray-800 rounded-2xl font-bold hover:bg-rose-500 hover:text-white transition-all">
                অর্ডার করুন
              </button>
            </div>
            
            {/* Bundle Pack - Featured */}
            <div className="bg-rose-50 rounded-3xl border-2 border-rose-500 p-8 shadow-2xl relative transform scale-105 z-10 flex flex-col">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-rose-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                সেরা ভ্যালু
              </div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">কম্বো প্যাক</h3>
                <p className="text-rose-600 font-medium">৩ মাসের কমপ্লিট কোর্স</p>
              </div>
              <div className="mb-8">
                <span className="text-4xl font-bold text-gray-900">৳২৫০০</span>
                <span className="text-lg text-gray-400 line-through ml-2">৳৩৬০০</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-rose-500" />
                  <span className="font-bold">৩টি ফুমিরা ক্রিম</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-rose-500" />
                  <span className="font-bold">ফ্রি ডেলিভারি</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-rose-500" />
                  <span>৩০ দিনের গ্যারান্টি</span>
                </li>
              </ul>
              <button className="w-full py-4 bg-rose-500 text-white rounded-2xl font-bold shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all">
                এখনই অর্ডার করুন
              </button>
            </div>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Truck size={18} />
              <span>সারা দেশে ক্যাশ অন ডেলিভারি</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>২৪-৪৮ ঘণ্টায় ডেলিভারি</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: FAQ */}
      <section className="py-20 bg-rose-50/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">সাধারণ কিছু প্রশ্ন (FAQ)</h2>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <FAQItem 
              question="কতদিনে ফলাফল দেখা যাবে?" 
              answer="সাধারণত নিয়মিত ব্যবহারে ২-৪ সপ্তাহের মধ্যে পরিবর্তন লক্ষ্য করা যায়। তবে ভালো ফলাফলের জন্য অন্তত ২-৩ মাস ব্যবহারের পরামর্শ দেওয়া হয়।" 
            />
            <FAQItem 
              question="সব ধরনের স্ট্রেচ মার্কে কি কাজ করে?" 
              answer="হ্যাঁ, এটি গর্ভাবস্থা, ওজন বৃদ্ধি বা হরমোনাল কারণে হওয়া সব ধরনের স্ট্রেচ মার্কের জন্য কার্যকর।" 
            />
            <FAQItem 
              question="গর্ভবতী বা স্তন্যদায়ী মায়েরা কি ব্যবহার করতে পারবেন?" 
              answer="হ্যাঁ, ফুমিরা সম্পূর্ণ প্রাকৃতিক উপাদানে তৈরি এবং এটি গর্ভবতী বা স্তন্যদায়ী মায়েদের জন্য নিরাপদ। তবে ব্যবহারের আগে ডাক্তারের পরামর্শ নেওয়া ভালো।" 
            />
            <FAQItem 
              question="কীভাবে অর্ডার করব?" 
              answer="আমাদের ওয়েবসাইটে 'অর্ডার করুন' বাটনে ক্লিক করে আপনার নাম, ঠিকানা ও ফোন নম্বর দিয়ে অর্ডার করতে পারেন। অথবা সরাসরি আমাদের হটলাইনে কল করতে পারেন।" 
            />
            <FAQItem 
              question="ডেলিভারি কতদিনে পাব?" 
              answer="ঢাকার ভেতরে ২৪ ঘণ্টা এবং ঢাকার বাইরে ৪৮-৭২ ঘণ্টার মধ্যে আমরা ডেলিভারি নিশ্চিত করি।" 
            />
          </div>
        </div>
      </section>

      {/* Section 10: Final CTA & Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">তাঁর না বলা কষ্টটার জবাব দেওয়ার সময় এখনই</h2>
            <a 
              href="#pricing" 
              className="inline-flex items-center justify-center px-10 py-5 bg-rose-500 text-white rounded-full font-bold text-xl hover:bg-rose-600 transition-all shadow-2xl shadow-rose-900/20 group"
            >
              এখনই অর্ডার করুন
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 border-t border-gray-800 pt-16 mb-16">
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent mb-6 block">
                Fumira
              </span>
              <p className="text-gray-400 leading-relaxed">
                নারীদের আত্মবিশ্বাস ফিরিয়ে আনাই আমাদের প্রধান লক্ষ্য। আমরা বিশ্বাস করি প্রতিটি নারীই সুন্দর।
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">যোগাযোগ</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-rose-500" />
                  <span>+৮৮০ ১৭০০-০০০০০০</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-rose-500" />
                  <span>WhatsApp: +৮৮০ ১৭০০-০০০০০০</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">লিঙ্কস</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-rose-500 transition-colors">প্রাইভেসি পলিসি</a></li>
                <li><a href="#" className="hover:text-rose-500 transition-colors">রিফান্ড পলিসি</a></li>
                <li><a href="#" className="hover:text-rose-500 transition-colors">টার্মস অ্যান্ড কন্ডিশন</a></li>
              </ul>
            </div>
          </div>
          
          <div className="text-center text-gray-500 text-sm">
            <p>© ২০২৬ Fumira. সর্বস্বত্ব সংরক্ষিত।</p>
          </div>
        </div>
      </footer>
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/8801700000000" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}
