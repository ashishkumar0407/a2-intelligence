import { Zap } from 'lucide-react';

export default function Header() {
  return (
    // fixed header with transparent glass-like centered pill
    <header className="fixed top-6 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mx-auto max-w-4xl">
          <div className="pointer-events-auto bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-2 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-lg font-semibold text-white">
                A2 Intelligence
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <a href="#services" className="text-white/80 hover:text-white transition-colors font-medium">
                Services
              </a>
              <a href="#products" className="text-white/80 hover:text-white transition-colors font-medium">
                Products
              </a>
              <a href="#industries" className="text-white/80 hover:text-white transition-colors font-medium">
                Industries
              </a>
              <button className="border border-white/20 text-white/90 px-5 py-2 rounded-full hover:bg-white/6 transition-all font-medium">
                Contact Us
              </button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
