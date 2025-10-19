import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { 
  Upload, 
  FileText, 
  Image, 
  X, 
  CheckCircle, 
  AlertCircle,
  Calendar,
  Tag,
  Brain,
  Loader
} from 'lucide-react'
import toast from 'react-hot-toast'

const UploadReport = () => {
  const [files, setFiles] = useState([])
  const [reportData, setReportData] = useState({
    date: '',
    type: '',
    notes: ''
  })
  const [uploading, setUploading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)

  const reportTypes = [
    'Blood Test',
    'X-Ray',
    'MRI Scan',
    'CT Scan',
    'Ultrasound',
    'ECG',
    'Prescription',
    'Other'
  ]

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null
    }))
    setFiles(prev => [...prev, ...newFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'application/pdf': ['.pdf']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: true
  })

  const removeFile = (id) => {
    setFiles(files.filter(f => f.id !== id))
  }

  const handleInputChange = (e) => {
    setReportData({
      ...reportData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (files.length === 0) {
      toast.error('Please upload a file first!')
      return
    }

    if (!reportData.date || !reportData.type) {
      toast.error('Date and type are required!')
      return
    }

    setUploading(true)
    
    try {
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setAnalyzing(true)
      toast.success('File uploaded! AI analysis starting...')
      
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      toast.success('Report analyzed successfully! 🎉')
      
      // Reset form
      setFiles([])
      setReportData({ date: '', type: '', notes: '' })
      
    } catch (error) {
      toast.error('Upload failed. Please try again.')
    } finally {
      setUploading(false)
      setAnalyzing(false)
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
            <div className="p-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl">
              <Upload className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Upload Medical Report</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Upload your medical reports and understand them with AI. PDF, images, lab reports - everything is supported!
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* File Upload Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Upload Files</h2>
            
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
                isDragActive 
                  ? 'border-primary-400 bg-primary-500/10' 
                  : 'border-white/30 hover:border-white/50 hover:bg-white/5'
              }`}
            >
              <input {...getInputProps()} />
              <div className="flex justify-center mb-4">
                <Upload className="h-16 w-16 text-white/60" />
              </div>
              {isDragActive ? (
                <p className="text-white text-lg">Drop files here...</p>
              ) : (
                <div>
                  <p className="text-white text-lg mb-2">
                    Click or drag & drop files
                  </p>
                  <p className="text-white/60">
                    PDF, JPG, PNG supported hai (Max 10MB per file)
                  </p>
                </div>
              )}
            </div>

            {/* Uploaded Files */}
            {files.length > 0 && (
              <div className="mt-6 space-y-3">
                <h3 className="text-white font-semibold">Uploaded Files:</h3>
                {files.map((fileObj) => (
                  <div key={fileObj.id} className="flex items-center justify-between bg-white/10 rounded-xl p-4">
                    <div className="flex items-center space-x-3">
                      {fileObj.preview ? (
                        <img src={fileObj.preview} alt="Preview" className="w-12 h-12 object-cover rounded-lg" />
                      ) : (
                        <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                          <FileText className="h-6 w-6 text-red-400" />
                        </div>
                      )}
                      <div>
                        <p className="text-white font-medium">{fileObj.file.name}</p>
                        <p className="text-white/60 text-sm">
                          {(fileObj.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(fileObj.id)}
                      className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Report Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Report Details</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Date */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Report Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/50" />
                  <input
                    type="date"
                    name="date"
                    value={reportData.date}
                    onChange={handleInputChange}
                    className="input-field pl-12"
                    required
                  />
                </div>
              </div>

              {/* Type */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Report Type
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/50" />
                  <select
                    name="type"
                    value={reportData.type}
                    onChange={handleInputChange}
                    className="input-field pl-12"
                    required
                  >
                    <option value="">Select type</option>
                    {reportTypes.map(type => (
                      <option key={type} value={type} className="bg-gray-800 text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="mt-6">
              <label className="block text-white/80 text-sm font-medium mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={reportData.notes}
                onChange={handleInputChange}
                rows={4}
                className="input-field resize-none"
                placeholder="Any additional information or doctor's comments..."
              />
            </div>
          </motion.div>

          {/* AI Analysis Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-card p-6"
          >
            <div className="flex items-center space-x-3 mb-4">
              <Brain className="h-6 w-6 text-primary-400" />
              <h3 className="text-xl font-bold text-white">AI Analysis</h3>
            </div>
            <div className="bg-gradient-to-r from-primary-500/20 to-health-500/20 rounded-xl p-4 border border-primary-500/30">
              <p className="text-white/90 mb-2">
                <strong>Gemini AI</strong> will analyze your report and explain in simple words:
              </p>
              <ul className="text-white/70 text-sm space-y-1 ml-4">
                <li>• Highlight abnormal values</li>
                <li>• Provide clear summary</li>
                <li>• Suggest questions to ask your doctor</li>
                <li>• Give diet and lifestyle tips</li>
              </ul>
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <button
              type="submit"
              disabled={uploading || analyzing || files.length === 0}
              className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-3 mx-auto"
            >
              {uploading ? (
                <>
                  <Loader className="h-5 w-5 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : analyzing ? (
                <>
                  <Brain className="h-5 w-5 animate-pulse" />
                  <span>AI Analysis Running...</span>
                </>
              ) : (
                <>
                  <Upload className="h-5 w-5" />
                  <span>Upload & Analyze</span>
                </>
              )}
            </button>
            
            {files.length === 0 && (
              <p className="text-white/60 text-sm mt-3">
                Upload a file first to enable the button
              </p>
            )}
          </motion.div>
        </form>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-8 glass-card p-6"
        >
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-6 w-6 text-orange-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-white font-semibold mb-2">Important Disclaimer</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                AI analysis is for understanding only, not medical advice. 
                Always consult your doctor before making any medical decisions.
                <br />
                <span className="text-orange-400">
                  This AI is for understanding only, not for treatment.
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default UploadReport