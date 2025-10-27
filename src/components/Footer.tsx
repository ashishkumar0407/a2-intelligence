import { Zap, Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 p-2 rounded-lg">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">A2 Intelligence</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming businesses through cutting-edge AI solutions and intelligent automation.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="text-gray-400 hover:text-cyan-400 transition-colors">Services</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-cyan-400 transition-colors">Products</a></li>
              <li><a href="#industries" className="text-gray-400 hover:text-cyan-400 transition-colors">Industries</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">About Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>contact@a2intelligence.com</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="bg-slate-700 p-2 rounded-lg hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-500 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="bg-slate-700 p-2 rounded-lg hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-500 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-slate-700 p-2 rounded-lg hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-500 transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 A2 Intelligence. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
