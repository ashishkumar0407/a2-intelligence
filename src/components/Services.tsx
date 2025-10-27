import { Bot, Sparkles, Cog, BarChart3, Code } from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'Agent AI',
    description: 'Build intelligent autonomous agents that can reason, plan, and execute complex tasks with minimal human intervention.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Sparkles,
    title: 'Gen AI',
    description: 'Harness the power of generative AI to create content, code, and solutions that push the boundaries of innovation.',
    gradient: 'from-cyan-500 to-teal-500'
  },
  {
    icon: Cog,
    title: 'MLOps',
    description: 'Streamline machine learning operations with robust pipelines, monitoring, and deployment infrastructure.',
    gradient: 'from-teal-500 to-emerald-500'
  },
  {
    icon: BarChart3,
    title: 'Data Science',
    description: 'Transform raw data into actionable insights with advanced analytics, modeling, and visualization techniques.',
    gradient: 'from-emerald-500 to-green-500'
  },
  {
    icon: Code,
    title: 'Software Engineering',
    description: 'Build scalable, robust applications with modern engineering practices and cutting-edge technologies.',
    gradient: 'from-green-500 to-blue-500'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive AI and technology solutions tailored to drive your business forward
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm"
            >
              <div className={`bg-gradient-to-br ${service.gradient} p-3 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
