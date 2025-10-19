import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Heart, 
  FileText, 
  Brain, 
  Shield, 
  Clock, 
  Users,
  ArrowRight,
  CheckCircle,
  Smartphone,
  Globe
} from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Smart Report Analysis",
      description: "Upload and understand with AI - PDFs, images, lab reports everything",
      urdu: "Complete Report Analysis"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI-Powered Insights",
      description: "Gemini AI provides intelligent explanations in simple language",
      urdu: "Smart Analysis"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Secure & Private",
      description: "Your data is safe - encrypted storage and privacy protection",
      urdu: "Secure Data"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Health Timeline",
      description: "Complete history in one place - reports and vitals timeline",
      urdu: "Health History"
    }
  ]

  const stats = [
    { number: "100%", label: "Secure", urdu: "Safe" },
    { number: "24/7", label: "Available", urdu: "Always" },
    { number: "AI", label: "Powered", urdu: "Smart" },
    { number: "Free", label: "To Use", urdu: "Free" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-health-500 to-primary-500 rounded-3xl animate-pulse-slow">
                <Heart className="h-16 w-16 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                HealthMate
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-white/90 mb-4 font-medium">
              Your Smart Health Companion
            </p>
            
            <p className="text-lg md:text-xl text-white/70 mb-8 max-w-3xl mx-auto leading-relaxed">
              Understand your medical reports with AI assistance. Upload, analyze, and view your complete 
              health timeline with intelligent insights!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/register" className="btn-primary text-lg px-8 py-4 flex items-center space-x-2">
                <span>Get Started Free</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/login" className="btn-secondary text-lg px-8 py-4">
                Login Now
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <div className="w-4 h-4 bg-health-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-40 right-20 animate-bounce delay-300">
          <div className="w-6 h-6 bg-primary-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-20 left-20 animate-bounce delay-700">
          <div className="w-3 h-3 bg-white rounded-full opacity-60"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 text-center card-hover"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-white/80 font-medium">{stat.label}</div>
                <div className="text-white/60 text-sm">{stat.urdu}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What Can You Do?
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Managing your health with HealthMate has become even easier
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8 text-center card-hover group"
              >
                <div className="inline-flex p-4 bg-gradient-to-r from-health-500 to-primary-500 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/70 mb-3 leading-relaxed">{feature.description}</p>
                <p className="text-white/50 text-sm">{feature.urdu}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How Does It Work?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Upload Report",
                description: "Upload PDF or image - lab report, X-ray, anything",
                urdu: "Upload Report"
              },
              {
                step: "02", 
                title: "AI Analysis",
                description: "Gemini AI reads and explains the report in simple words",
                urdu: "Smart Analysis"
              },
              {
                step: "03",
                title: "Get Insights",
                description: "Get summary, doctor questions, and health tips",
                urdu: "Get Results"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass-card p-8 text-center card-hover"
              >
                <div className="text-6xl font-bold bg-gradient-to-r from-health-500 to-primary-500 bg-clip-text text-transparent mb-6">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-white/70 mb-3 leading-relaxed">{item.description}</p>
                <p className="text-white/50 text-sm">{item.urdu}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="glass-card p-12 text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-health-500 to-primary-500 rounded-3xl">
                <Smartphone className="h-12 w-12 text-white" />
              </div>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Health Journey?
            </h2>
            
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Join now and manage your health with AI assistance. 
              Completely free and takes only 2 minutes to setup!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary text-lg px-8 py-4 flex items-center justify-center space-x-2">
                <span>Start Free Today</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <div className="flex items-center justify-center space-x-2 text-white/60">
                <CheckCircle className="h-5 w-5" />
                <span>No Credit Card Required</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home