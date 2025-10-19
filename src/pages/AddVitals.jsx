import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Weight, 
  Droplets,
  Calendar,
  Clock,
  Save,
  Plus,
  TrendingUp,
  AlertCircle
} from 'lucide-react'
import toast from 'react-hot-toast'

const AddVitals = () => {
  const [vitalsData, setVitalsData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    bloodPressureSystolic: '',
    bloodPressureDiastolic: '',
    heartRate: '',
    temperature: '',
    weight: '',
    bloodSugar: '',
    oxygenSaturation: '',
    notes: ''
  })
  
  const [saving, setSaving] = useState(false)

  const vitalFields = [
    {
      key: 'bloodPressure',
      title: 'Blood Pressure',
      urdu: 'Blood Pressure',
      icon: <Heart className="h-6 w-6" />,
      color: 'from-red-500 to-red-600',
      unit: 'mmHg',
      normal: '120/80',
      type: 'dual',
      systolicKey: 'bloodPressureSystolic',
      diastolicKey: 'bloodPressureDiastolic'
    },
    {
      key: 'heartRate',
      title: 'Heart Rate',
      urdu: 'Heart Rate',
      icon: <Activity className="h-6 w-6" />,
      color: 'from-pink-500 to-pink-600',
      unit: 'bpm',
      normal: '60-100',
      type: 'single'
    },
    {
      key: 'temperature',
      title: 'Body Temperature',
      urdu: 'Body Temperature',
      icon: <Thermometer className="h-6 w-6" />,
      color: 'from-orange-500 to-orange-600',
      unit: '°F',
      normal: '98.6',
      type: 'single'
    },
    {
      key: 'weight',
      title: 'Weight',
      urdu: 'Weight',
      icon: <Weight className="h-6 w-6" />,
      color: 'from-blue-500 to-blue-600',
      unit: 'kg',
      normal: 'varies',
      type: 'single'
    },
    {
      key: 'bloodSugar',
      title: 'Blood Sugar',
      urdu: 'Blood Sugar',
      icon: <Droplets className="h-6 w-6" />,
      color: 'from-green-500 to-green-600',
      unit: 'mg/dL',
      normal: '70-140',
      type: 'single'
    },
    {
      key: 'oxygenSaturation',
      title: 'Oxygen Saturation',
      urdu: 'Oxygen Level',
      icon: <TrendingUp className="h-6 w-6" />,
      color: 'from-purple-500 to-purple-600',
      unit: '%',
      normal: '95-100',
      type: 'single'
    }
  ]

  const handleInputChange = (e) => {
    setVitalsData({
      ...vitalsData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      const { apiCall } = await import('../utils/api.js')
      
      const result = await apiCall('/api/vitals', 'POST', {
        bloodPressure: `${vitalsData.bloodPressureSystolic}/${vitalsData.bloodPressureDiastolic}`,
        heartRate: parseInt(vitalsData.heartRate),
        temperature: vitalsData.temperature ? parseFloat(vitalsData.temperature) : null,
        weight: vitalsData.weight ? parseFloat(vitalsData.weight) : null,
        date: vitalsData.date,
        time: vitalsData.time
      })
      
      if (result.status) {
        toast.success('Vitals saved successfully! 🎉')
        
        // Reset form but keep date and time
        setVitalsData({
          ...vitalsData,
          bloodPressureSystolic: '',
          bloodPressureDiastolic: '',
          heartRate: '',
          temperature: '',
          weight: '',
          bloodSugar: '',
          oxygenSaturation: '',
          notes: ''
        })
      } else {
        toast.error(result.message || 'Failed to save vitals')
      }
      
    } catch (error) {
      toast.error(error.message || 'Failed to save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const getVitalStatus = (field, value) => {
    if (!value) return null
    
    const numValue = parseFloat(value)
    
    switch (field.key) {
      case 'heartRate':
        if (numValue < 60) return { status: 'low', color: 'text-blue-400' }
        if (numValue > 100) return { status: 'high', color: 'text-red-400' }
        return { status: 'normal', color: 'text-green-400' }
      
      case 'temperature':
        if (numValue < 97) return { status: 'low', color: 'text-blue-400' }
        if (numValue > 99.5) return { status: 'high', color: 'text-red-400' }
        return { status: 'normal', color: 'text-green-400' }
      
      case 'bloodSugar':
        if (numValue < 70) return { status: 'low', color: 'text-blue-400' }
        if (numValue > 140) return { status: 'high', color: 'text-red-400' }
        return { status: 'normal', color: 'text-green-400' }
      
      case 'oxygenSaturation':
        if (numValue < 95) return { status: 'low', color: 'text-red-400' }
        return { status: 'normal', color: 'text-green-400' }
      
      default:
        return { status: 'normal', color: 'text-green-400' }
    }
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
            <div className="p-4 bg-gradient-to-r from-green-500 to-green-600 rounded-3xl">
              <Activity className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Add Vitals</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Add your daily vitals - BP, Sugar, Weight and other measurements. 
            Regular tracking helps you monitor your health better!
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Date & Time */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Date & Time</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/50" />
                  <input
                    type="date"
                    name="date"
                    value={vitalsData.date}
                    onChange={handleInputChange}
                    className="input-field pl-12"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/50" />
                  <input
                    type="time"
                    name="time"
                    value={vitalsData.time}
                    onChange={handleInputChange}
                    className="input-field pl-12"
                    required
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Vitals Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {vitalFields.map((field, index) => (
              <motion.div
                key={field.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`p-3 bg-gradient-to-r ${field.color} rounded-xl`}>
                    {field.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{field.title}</h3>
                    <p className="text-white/60 text-sm">{field.urdu}</p>
                  </div>
                </div>

                {field.type === 'dual' ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Systolic
                        </label>
                        <input
                          type="number"
                          name={field.systolicKey}
                          value={vitalsData[field.systolicKey]}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="120"
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">
                          Diastolic
                        </label>
                        <input
                          type="number"
                          name={field.diastolicKey}
                          value={vitalsData[field.diastolicKey]}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="80"
                        />
                      </div>
                    </div>
                    {vitalsData[field.systolicKey] && vitalsData[field.diastolicKey] && (
                      <div className="text-center">
                        <span className="text-white font-semibold text-lg">
                          {vitalsData[field.systolicKey]}/{vitalsData[field.diastolicKey]} {field.unit}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="number"
                      step="0.1"
                      name={field.key}
                      value={vitalsData[field.key]}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder={`Enter ${field.title.toLowerCase()}`}
                    />
                    {vitalsData[field.key] && (
                      <div className="flex items-center justify-between">
                        <span className="text-white font-semibold">
                          {vitalsData[field.key]} {field.unit}
                        </span>
                        {(() => {
                          const status = getVitalStatus(field, vitalsData[field.key])
                          return status && (
                            <span className={`text-sm ${status.color} capitalize`}>
                              {status.status}
                            </span>
                          )
                        })()}
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-3 text-xs text-white/60">
                  Normal range: {field.normal} {field.unit}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="glass-card p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Additional Notes</h2>
            <textarea
              name="notes"
              value={vitalsData.notes}
              onChange={handleInputChange}
              rows={4}
              className="input-field resize-none"
              placeholder="Any additional information, symptoms, or observations..."
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="text-center"
          >
            <button
              type="submit"
              disabled={saving}
              className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-3 mx-auto"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  <span>Save Vitals</span>
                </>
              )}
            </button>
          </motion.div>
        </form>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 glass-card p-6"
        >
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-6 w-6 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-white font-semibold mb-2">Vitals Tracking Tips</h3>
              <ul className="text-white/70 text-sm space-y-1">
                <li>• Rest for 5 minutes before measuring BP</li>
                <li>• Always check weight at the same time (morning is best)</li>
                <li>• Track both fasting and post-meal blood sugar</li>
                <li>• Regular tracking helps understand patterns</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AddVitals