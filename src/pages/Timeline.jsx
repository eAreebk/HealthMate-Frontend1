import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  FileText, 
  Activity, 
  Filter,
  Search,
  Eye,
  TrendingUp,
  TrendingDown,
  Minus,
  Heart,
  Droplets,
  Weight,
  Thermometer,
  Clock
} from 'lucide-react'

const Timeline = () => {
  const [timelineData, setTimelineData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    const fetchTimelineData = async () => {
      try {
        const { apiCall } = await import('../utils/api.js')
        
        // Fetch vitals
        const vitalsResult = await apiCall('/api/vitals')
        const vitalsData = vitalsResult.status ? vitalsResult.data.map(vital => ({
          id: vital._id,
          type: 'vitals',
          title: 'Health Vitals',
          date: new Date(vital.date).toLocaleDateString(),
          data: {
            bp: vital.bloodPressure,
            heartRate: `${vital.heartRate} bpm`,
            weight: vital.weight ? `${vital.weight} kg` : 'N/A',
            temperature: vital.temperature ? `${vital.temperature}°F` : 'N/A'
          }
        })) : []
        
        // Fetch reports
        const reportsResult = await apiCall('/api/reports')
        const reportsData = reportsResult.status ? reportsResult.data.map(report => ({
          id: report._id,
          type: 'report',
          title: report.name,
          date: new Date(report.date).toLocaleDateString(),
          reportType: report.type,
          summary: report.notes || 'No notes available',
          status: report.status
        })) : []
        
        const allData = [...vitalsData, ...reportsData].sort((a, b) => new Date(b.date) - new Date(a.date))
        
        setTimelineData(allData)
        setFilteredData(allData)
      } catch (error) {
        console.error('Error fetching timeline data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTimelineData()
  }, [])

  useEffect(() => {
    let filtered = timelineData

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(item => item.type === filterType)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.summary && item.summary.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.notes && item.notes.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    setFilteredData(filtered)
  }, [timelineData, filterType, searchTerm])

  const getVitalTrend = (current, previous, type) => {
    if (!previous) return null
    
    let currentVal, prevVal
    
    switch (type) {
      case 'bp':
        currentVal = parseInt(current.split('/')[0])
        prevVal = parseInt(previous.split('/')[0])
        break
      case 'heartRate':
        currentVal = parseInt(current)
        prevVal = parseInt(previous)
        break
      case 'weight':
        currentVal = parseFloat(current.replace('kg', ''))
        prevVal = parseFloat(previous.replace('kg', ''))
        break
      case 'bloodSugar':
        currentVal = parseInt(current)
        prevVal = parseInt(previous)
        break
      default:
        return null
    }
    
    if (currentVal > prevVal) return 'up'
    if (currentVal < prevVal) return 'down'
    return 'same'
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3 text-red-400" />
      case 'down':
        return <TrendingDown className="h-3 w-3 text-green-400" />
      case 'same':
        return <Minus className="h-3 w-3 text-gray-400" />
      default:
        return null
    }
  }

  const getVitalIcon = (type) => {
    switch (type) {
      case 'bp':
        return <Heart className="h-4 w-4 text-red-400" />
      case 'heartRate':
        return <Activity className="h-4 w-4 text-pink-400" />
      case 'weight':
        return <Weight className="h-4 w-4 text-blue-400" />
      case 'bloodSugar':
        return <Droplets className="h-4 w-4 text-green-400" />
      case 'temperature':
        return <Thermometer className="h-4 w-4 text-orange-400" />
      default:
        return <Activity className="h-4 w-4 text-gray-400" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white/70">Loading timeline...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl">
              <Calendar className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Health Timeline</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            View your complete health journey - timeline view of reports and vitals
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/50" />
              <input
                type="text"
                placeholder="Search reports, vitals, notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12"
              />
            </div>

            {/* Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/50" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="input-field pl-12 pr-8"
              >
                <option value="all" className="bg-gray-800">All Items</option>
                <option value="report" className="bg-gray-800">Reports Only</option>
                <option value="vitals" className="bg-gray-800">Vitals Only</option>
              </select>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {timelineData.filter(item => item.type === 'report').length}
              </div>
              <div className="text-white/60 text-sm">Reports</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {timelineData.filter(item => item.type === 'vitals').length}
              </div>
              <div className="text-white/60 text-sm">Vitals</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {timelineData.length}
              </div>
              <div className="text-white/60 text-sm">Total</div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-health-500"></div>

          <div className="space-y-8">
            {filteredData.map((item, index) => {
              const prevVitals = index < filteredData.length - 1 && 
                filteredData[index + 1].type === 'vitals' ? 
                filteredData[index + 1].data : null

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-6 w-4 h-4 rounded-full border-2 border-white ${
                    item.type === 'report' ? 'bg-blue-500' : 'bg-green-500'
                  }`}></div>

                  {/* Content */}
                  <div className="ml-16">
                    <div className="glass-card p-6 card-hover">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          {item.type === 'report' ? (
                            <FileText className="h-6 w-6 text-blue-400" />
                          ) : (
                            <Activity className="h-6 w-6 text-green-400" />
                          )}
                          <div>
                            <h3 className="text-xl font-bold text-white">{item.title}</h3>
                            <div className="flex items-center space-x-2 text-white/60 text-sm">
                              <Clock className="h-4 w-4" />
                              <span>{item.date}</span>
                              {item.reportType && (
                                <>
                                  <span>•</span>
                                  <span>{item.reportType}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {item.type === 'report' && (
                          <Link
                            to={`/report/${item.id}`}
                            className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                          >
                            <Eye className="h-5 w-5 text-white" />
                          </Link>
                        )}
                      </div>

                      {/* Content */}
                      {item.type === 'report' ? (
                        <div>
                          <p className="text-white/80 mb-3">{item.summary}</p>
                          <div className="flex items-center space-x-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              item.status === 'analyzed' 
                                ? 'bg-green-500/20 text-green-400' 
                                : 'bg-orange-500/20 text-orange-400'
                            }`}>
                              {item.status}
                            </span>
                            {item.abnormalCount > 0 && (
                              <span className="text-orange-400 text-sm">
                                {item.abnormalCount} values need attention
                              </span>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            {Object.entries(item.data).map(([key, value]) => (
                              <div key={key} className="bg-white/5 rounded-lg p-3">
                                <div className="flex items-center justify-between mb-1">
                                  <div className="flex items-center space-x-2">
                                    {getVitalIcon(key)}
                                    <span className="text-white/60 text-xs capitalize">
                                      {key === 'bp' ? 'BP' : key.replace(/([A-Z])/g, ' $1')}
                                    </span>
                                  </div>
                                  {prevVitals && prevVitals[key] && (
                                    <div className="flex items-center">
                                      {getTrendIcon(getVitalTrend(value, prevVitals[key], key))}
                                    </div>
                                  )}
                                </div>
                                <div className="text-white font-semibold">{value}</div>
                              </div>
                            ))}
                          </div>
                          {item.notes && (
                            <p className="text-white/70 text-sm italic">{item.notes}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <Calendar className="h-16 w-16 text-white/30 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No Data Found</h3>
            <p className="text-white/70 mb-6">
              {searchTerm || filterType !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Start by uploading reports or adding vitals'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/upload" className="btn-primary">
                Upload Report
              </Link>
              <Link to="/vitals" className="btn-secondary">
                Add Vitals
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Timeline