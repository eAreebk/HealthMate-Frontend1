import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Brain, 
  Download, 
  Share2, 
  Calendar, 
  Tag,
  AlertTriangle,
  CheckCircle,
  Globe,
  MessageCircle,
  Heart,
  ArrowLeft,
  Lightbulb,
  Apple
} from 'lucide-react'

const ViewReport = () => {
  const { id } = useParams()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [language, setLanguage] = useState('english')

  useEffect(() => {
    // Simulate API call to fetch report
    const fetchReport = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock report data
      setReport({
        id: id,
        name: 'Complete Blood Count (CBC)',
        date: '2024-01-15',
        type: 'Blood Test',
        fileUrl: '/sample-report.pdf',
        aiAnalysis: {
          summary: {
            english: 'Your Complete Blood Count shows several concerning values that require immediate attention. Your hemoglobin is significantly low indicating anemia, white blood cell count is elevated suggesting possible infection, and platelet count is below normal range.',
            urdu: 'Your Complete Blood Count shows several concerning values that require immediate attention. Your hemoglobin is significantly low indicating anemia, white blood cell count is elevated suggesting possible infection, and platelet count is below normal range.'
          },
          abnormalValues: [
            {
              parameter: 'Hemoglobin (Hb)',
              value: '8.5 g/dL',
              normalRange: '12.0-15.5 g/dL (Female), 13.5-17.5 g/dL (Male)',
              status: 'critically low',
              explanation: {
                english: 'Severely low hemoglobin indicates moderate to severe anemia. This can cause fatigue, weakness, and shortness of breath. Requires immediate medical attention.',
                urdu: 'Severely low hemoglobin indicates moderate to severe anemia. This can cause fatigue, weakness, and shortness of breath. Requires immediate medical attention.'
              }
            },
            {
              parameter: 'White Blood Cells (WBC)',
              value: '15,200/μL',
              normalRange: '4,000-11,000/μL',
              status: 'high',
              explanation: {
                english: 'Elevated WBC count may indicate infection, inflammation, or immune system response. Further investigation needed.',
                urdu: 'Elevated WBC count may indicate infection, inflammation, or immune system response. Further investigation needed.'
              }
            },
            {
              parameter: 'Platelets',
              value: '95,000/μL',
              normalRange: '150,000-450,000/μL',
              status: 'low',
              explanation: {
                english: 'Low platelet count (thrombocytopenia) increases bleeding risk. Monitor for bruising or unusual bleeding.',
                urdu: 'Low platelet count (thrombocytopenia) increases bleeding risk. Monitor for bruising or unusual bleeding.'
              }
            }
          ],
          normalValues: [
            { parameter: 'WBC Count', value: '7,200/μL', normalRange: '4,000-11,000/μL' },
            { parameter: 'Platelets', value: '285,000/μL', normalRange: '150,000-450,000/μL' },
            { parameter: 'Blood Sugar', value: '95 mg/dL', normalRange: '70-140 mg/dL' }
          ],
          doctorQuestions: {
            english: [
              'What could be causing my severe anemia?',
              'Do I need iron infusion or just oral supplements?',
              'Should I be concerned about the high white blood cell count?',
              'What tests do you recommend to find the cause of low platelets?',
              'How soon should I repeat these blood tests?',
              'Are there any activities I should avoid due to low platelets?'
            ],
            urdu: [
              'What could be causing my severe anemia?',
              'Do I need iron infusion or just oral supplements?',
              'Should I be concerned about the high white blood cell count?',
              'What tests do you recommend to find the cause of low platelets?',
              'How soon should I repeat these blood tests?',
              'Are there any activities I should avoid due to low platelets?'
            ]
          },
          recommendations: {
            foods: {
              avoid: ['Tea/coffee with meals (blocks iron absorption)', 'Processed foods', 'Alcohol', 'Foods high in calcium during iron-rich meals'],
              include: ['Iron-rich foods (red meat, spinach, lentils)', 'Vitamin C foods (citrus, bell peppers)', 'Folate-rich foods (leafy greens)', 'B12 sources (fish, eggs)']
            },
            lifestyle: [
              'Avoid strenuous activities until hemoglobin improves',
              'Take iron supplements on empty stomach with vitamin C',
              'Monitor for signs of bleeding due to low platelets',
              'Get adequate rest and avoid overexertion'
            ],
            homeRemedies: [
              'Cook in iron cookware to increase iron intake',
              'Eat iron-rich foods with citrus fruits',
              'Include beetroot and pomegranate juice',
              'Ensure adequate sleep for blood cell production'
            ]
          }
        }
      })
      setLoading(false)
    }

    fetchReport()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white/70">Loading report...</p>
        </div>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-orange-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Report Not Found</h2>
          <p className="text-white/70 mb-6">Report not found or has been deleted</p>
          <Link to="/dashboard" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-4 mb-6">
            <Link to="/dashboard" className="p-2 bg-white/20 rounded-xl hover:bg-white/30 transition-colors">
              <ArrowLeft className="h-6 w-6 text-white" />
            </Link>
            <div>
              <h1 className="text-4xl font-bold text-white">{report.name}</h1>
              <div className="flex items-center space-x-4 mt-2 text-white/70">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{report.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Tag className="h-4 w-4" />
                  <span>{report.type}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="btn-secondary flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Share2 className="h-4 w-4" />
              <span>Share Report</span>
            </button>
            <div className="flex items-center space-x-2 bg-white/20 rounded-xl px-4 py-2">
              <Globe className="h-4 w-4 text-white" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-white text-sm focus:outline-none"
              >
                <option value="english" className="bg-gray-800">English</option>
                <option value="urdu" className="bg-gray-800">Roman Urdu</option>
              </select>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* AI Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-6"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Brain className="h-6 w-6 text-primary-400" />
                <h2 className="text-2xl font-bold text-white">AI Analysis Summary</h2>
              </div>
              
              <div className="bg-gradient-to-r from-primary-500/20 to-health-500/20 rounded-xl p-6 border border-primary-500/30">
                <p className="text-white/90 leading-relaxed">
                  {report.aiAnalysis.summary[language]}
                </p>
              </div>
            </motion.div>

            {/* Abnormal Values */}
            {report.aiAnalysis.abnormalValues.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="glass-card p-6"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <AlertTriangle className="h-6 w-6 text-orange-400" />
                  <h2 className="text-2xl font-bold text-white">Values Needing Attention</h2>
                </div>
                
                <div className="space-y-4">
                  {report.aiAnalysis.abnormalValues.map((item, index) => (
                    <div key={index} className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold">{item.parameter}</h3>
                        <span className="text-orange-400 text-sm font-medium uppercase">{item.status}</span>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4 mb-3">
                        <div>
                          <span className="text-white/60 text-sm">Your Value:</span>
                          <div className="text-white font-semibold">{item.value}</div>
                        </div>
                        <div>
                          <span className="text-white/60 text-sm">Normal Range:</span>
                          <div className="text-white font-semibold">{item.normalRange}</div>
                        </div>
                      </div>
                      <p className="text-white/80 text-sm">
                        {item.explanation[language]}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Normal Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass-card p-6"
            >
              <div className="flex items-center space-x-3 mb-6">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <h2 className="text-2xl font-bold text-white">Normal Values</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {report.aiAnalysis.normalValues.map((item, index) => (
                  <div key={index} className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                    <h3 className="text-white font-semibold mb-2">{item.parameter}</h3>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80">{item.value}</span>
                      <span className="text-green-400">Normal</span>
                    </div>
                    <div className="text-white/60 text-xs mt-1">Range: {item.normalRange}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Doctor Questions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="glass-card p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <MessageCircle className="h-5 w-5 text-blue-400" />
                <h3 className="text-xl font-bold text-white">Doctor Questions</h3>
              </div>
              
              <div className="space-y-3">
                {report.aiAnalysis.doctorQuestions[language].map((question, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-3">
                    <p className="text-white/80 text-sm">{question}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Food Recommendations */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="glass-card p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <Apple className="h-5 w-5 text-green-400" />
                <h3 className="text-xl font-bold text-white">Food Recommendations</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-white font-semibold mb-2 text-sm">Include:</h4>
                  <div className="space-y-1">
                    {report.aiAnalysis.recommendations.foods.include.map((food, index) => (
                      <div key={index} className="text-green-400 text-sm flex items-center space-x-2">
                        <CheckCircle className="h-3 w-3" />
                        <span>{food}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-white font-semibold mb-2 text-sm">Avoid:</h4>
                  <div className="space-y-1">
                    {report.aiAnalysis.recommendations.foods.avoid.map((food, index) => (
                      <div key={index} className="text-red-400 text-sm flex items-center space-x-2">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{food}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Home Remedies */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="glass-card p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <Lightbulb className="h-5 w-5 text-yellow-400" />
                <h3 className="text-xl font-bold text-white">Home Remedies</h3>
              </div>
              
              <div className="space-y-2">
                {report.aiAnalysis.recommendations.homeRemedies.map((remedy, index) => (
                  <div key={index} className="text-white/80 text-sm flex items-start space-x-2">
                    <Heart className="h-3 w-3 text-yellow-400 mt-1 flex-shrink-0" />
                    <span>{remedy}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Disclaimer */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="glass-card p-4"
            >
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-orange-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/70 text-xs leading-relaxed">
                    <strong>Disclaimer:</strong> AI analysis is for understanding only. 
                    Consult your doctor before making any medical decisions.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewReport