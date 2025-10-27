import { Heart, Building2, Shield } from 'lucide-react';

const industries = [
  {
    icon: Heart,
    title: 'Healthcare',
    description: 'Revolutionizing patient care with AI-driven diagnostics, treatment planning, and operational efficiency. From clinical decision support to automated workflows, we help healthcare providers deliver better outcomes.',
    gradient: 'from-rose-500 to-pink-500',
    features: ['Clinical Decision Support', 'Patient Engagement', 'Care Coordination', 'Population Health']
  },
  {
    icon: Building2,
    title: 'Banking',
    description: 'Transforming financial services with intelligent automation, risk management, and personalized customer experiences. Our solutions help banks stay competitive in the digital age.',
    gradient: 'from-blue-500 to-indigo-500',
    features: ['Risk Assessment', 'Customer Analytics', 'Process Automation', 'Regulatory Compliance']
  },
  {
    icon: Shield,
    title: 'Insurance',
    description: 'Modernizing insurance operations with advanced analytics, fraud detection, and automated claims processing. Deliver faster, more accurate service while reducing operational costs.',
    gradient: 'from-emerald-500 to-teal-500',
    features: ['Claims Processing', 'Fraud Detection', 'Risk Modeling', 'Underwriting Automation']
  }
];

export default function Industries() {
  return (
    <section id="industries" className="py-20 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Industries We Serve
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Specialized expertise across critical sectors driving innovation and growth
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group bg-slate-900/50 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 border border-slate-800 backdrop-blur-sm"
            >
              <div className={`bg-gradient-to-br ${industry.gradient} p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
                <industry.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold mb-4 text-white">{industry.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{industry.description}</p>

              <div className="space-y-2">
                {industry.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${industry.gradient}`}></div>
                    <span className="text-sm text-gray-300 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
