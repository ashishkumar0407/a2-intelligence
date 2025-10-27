import { Brain, Workflow, Shield, TrendingUp, Clock, Lock, AlertTriangle } from 'lucide-react';

const products = [
  {
    category: 'A2 Foundry',
    items: [
      {
        icon: Brain,
        title: 'Agentic AI',
        description: 'Autonomous AI agents that learn, adapt, and make intelligent decisions in real-time.',
        gradient: 'from-blue-600 to-cyan-500'
      },
      {
        icon: Workflow,
        title: 'CCG',
        description: 'Clinical Care Guidance system for evidence-based healthcare decision support.',
        gradient: 'from-cyan-500 to-teal-500'
      },
      {
        icon: Shield,
        title: 'PBMCert',
        description: 'Pharmacy Benefit Management certification and compliance platform.',
        gradient: 'from-teal-500 to-emerald-500'
      },
      {
        icon: TrendingUp,
        title: 'Next Best Actions',
        description: 'Predictive analytics to recommend optimal next steps for customer engagement.',
        gradient: 'from-emerald-500 to-green-500'
      },
      {
        icon: Clock,
        title: 'Prior Auth',
        description: 'Streamlined prior authorization workflows for healthcare providers and payers.',
        gradient: 'from-green-500 to-lime-500'
      }
    ]
  },
  {
    category: 'Claims & Risk',
    items: [
      {
        icon: Lock,
        title: 'Claims and Contacts',
        description: 'Integrated claims management and customer contact solutions.',
        gradient: 'from-lime-500 to-yellow-500'
      },
      {
        icon: AlertTriangle,
        title: 'Fraud Detection',
        description: 'Advanced AI-powered fraud detection and prevention systems.',
        gradient: 'from-yellow-500 to-orange-500'
      }
    ]
  }
];

export default function Products() {
  return (
    <section id="products" className="py-20 px-6 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Our Products
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Enterprise-grade solutions powered by AI and built for scale
          </p>
        </div>

        {products.map((category, idx) => (
          <div key={idx} className="mb-12 last:mb-0">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              {category.category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((product, index) => (
                <div
                  key={index}
                  className="group bg-slate-950/50 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 border border-slate-800 backdrop-blur-sm"
                >
                  <div className={`bg-gradient-to-br ${product.gradient} p-3 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
                    <product.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold mb-3 text-white">{product.title}</h4>
                  <p className="text-gray-400 leading-relaxed">{product.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
