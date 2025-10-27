import { Layers } from 'lucide-react';
import Galaxy from './Galaxy';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <Galaxy
          mouseRepulsion={true}
          mouseInteraction={true}
          density={1.5}
          glowIntensity={0.6}
          saturation={0.8}
          hueShift={260}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center pt-20">
        {/* 'New Background' pill removed as requested */}

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white">
          Transform Your Business with
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-400">
            Intelligent Solutions
          </span>
        </h1>

        <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-10">
          We deliver cutting-edge AI and software solutions that drive innovation across
          healthcare, banking, and insurance industries.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-8 py-4 rounded-full hover:opacity-95 transition-all font-medium shadow-lg flex items-center gap-3">
            <span>Explore Our Services</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>

          <button className="border border-white/20 text-white/90 px-8 py-4 rounded-full hover:bg-white/6 transition-all font-medium">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
