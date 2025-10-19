import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Plus, 
  FileText, 
  Activity, 
  Calendar, 
  TrendingUp, 
  Heart,
  Upload,
  Eye,
  Clock,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalReports: 0,
    vitalsEntries: 0,
    lastCheckup: 'No data',
    healthScore: 0
  })

  const [recentReports, setRecentReports] = useState([])

  const [recentVitals, setRecentVitals] = useState([])

  useEffect(() => {
    const fetchVitals = async () => {
      try {
        const { apiCall } = await import('../utils/api.js')
        const result = await apiCall('/api/vitals')
        
        if (result.data) {
          const vitals = result.data.slice(0, 3).map(vital => ({
            date: new Date(vital.date).toLocaleDateString(),
            bp: vital.bloodPressure,
            sugar: 'N/A',
            weight: vital.weight ? `${vital.weight}kg` : 'N/A'
          }))
          setRecentVitals(vitals)
          setStats(prev => ({ ...prev, vitalsEntries: result.data.length }))
        }
      } catch (error) {
        console.log('Error:', error)
      }
    }
    
    fetchVitals()
  }, [])

  const quickActions = [
    {
      title: 'Upload Report',
      description: 'Upload new medical report',
      icon: <Upload className="h-6 w-6" />,
      link: '/upload',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Add Vitals',
      description: 'Add BP, Sugar, Weight readings',
      icon: <Activity className="h-6 w-6" />,
      link: '/vitals',
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'View Timeline',
      description: 'View your health history',
      icon: <Calendar className="h-6 w-6" />,
      link: '/timeline',
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-white/70 text-lg">
            How's your day? Check your health status
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: 'Total Reports',
              value: stats.totalReports,
              subtitle: 'Uploaded reports',
              icon: <FileText className="h-8 w-8" />,
              color: 'from-blue-500 to-blue-600',
              urdu: 'Total Reports'
            },
            {
              title: 'Vitals Entries',
              value: stats.vitalsEntries,
              subtitle: 'Health measurements',
              icon: <Activity className="h-8 w-8" />,
              color: 'from-green-500 to-green-600',
              urdu: 'Health Readings'
            },
            {
              title: 'Last Checkup',
              value: stats.lastCheckup,
              subtitle: 'Days ago',
              icon: <Clock className="h-8 w-8" />,
              color: 'from-orange-500 to-orange-600',
              urdu: 'Last Checkup'
            },
            {
              title: 'Health Score',
              value: `${stats.healthScore}%`,
              subtitle: 'Overall health',
              icon: <Heart className="h-8 w-8" />,
              color: 'from-red-500 to-red-600',
              urdu: 'Health Score'
            }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-gradient-to-r ${stat.color} rounded-xl`}>
                  {stat.icon}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-white/60 text-xs">{stat.urdu}</div>
                </div>
              </div>
              <h3 className="text-white font-semibold mb-1">{stat.title}</h3>
              <p className="text-white/70 text-sm">{stat.subtitle}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="glass-card p-6 card-hover group"
              >
                <div className={`inline-flex p-4 bg-gradient-to-r ${action.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {action.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{action.title}</h3>
                <p className="text-white/70">{action.description}</p>
              </Link>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Reports */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Recent Reports</h2>
              <Link to="/timeline" className="text-primary-400 hover:text-primary-300 text-sm transition-colors">
                View All
              </Link>
            </div>

            <div className="space-y-4">
              {recentReports.map((report) => (
                <div key={report.id} className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold">{report.name}</h3>
                    <div className="flex items-center space-x-2">
                      {report.status === 'analyzed' ? (
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-orange-400" />
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        report.status === 'analyzed' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-orange-500/20 text-orange-400'
                      }`}>
                        {report.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">{report.type} • {report.date}</span>
                    <Link to={`/report/${report.id}`} className="text-primary-400 hover:text-primary-300 transition-colors">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </div>
                  <p className="text-white/70 text-sm mt-2">{report.summary}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Vitals */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Recent Vitals</h2>
              <Link to="/vitals" className="text-primary-400 hover:text-primary-300 text-sm transition-colors">
                Add New
              </Link>
            </div>

            <div className="space-y-4">
              {recentVitals.map((vital, index) => (
                <div key={index} className="bg-white/5 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/60 text-sm">{vital.date}</span>
                    <TrendingUp className="h-4 w-4 text-green-400" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-white font-semibold">{vital.bp}</div>
                      <div className="text-white/60 text-xs">BP</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white font-semibold">{vital.sugar}</div>
                      <div className="text-white/60 text-xs">Sugar</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white font-semibold">{vital.weight}</div>
                      <div className="text-white/60 text-xs">Weight</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Health Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-8 glass-card p-6"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Today's Health Tip 💡</h2>
          <div className="bg-gradient-to-r from-health-500/20 to-primary-500/20 rounded-xl p-4 border border-health-500/30">
            <p className="text-white/90 mb-2">
              <strong>Drink more water!</strong> It's essential to drink at least 8-10 glasses of water daily.
            </p>
            <p className="text-white/70 text-sm">
              Hydration is very important for your kidney, skin and overall health.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard