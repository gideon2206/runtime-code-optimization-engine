import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Reports = ({ reports = [] }) => {
  const [selectedReport, setSelectedReport] = useState(null)
  const [exportMessage, setExportMessage] = useState('')
  const [sortBy, setSortBy] = useState('date')

  const sortedReports = [...reports].sort((a, b) => {
    if (sortBy === 'score') return b.score - a.score
    if (sortBy === 'date') return new Date(b.date) - new Date(a.date)
    return 0
  })

  const getScoreColor = (score) => {
    if (score >= 90) return 'from-green-400 to-green-500'
    if (score >= 80) return 'from-blue-400 to-blue-500'
    if (score >= 70) return 'from-yellow-400 to-yellow-500'
    return 'from-red-400 to-red-500'
  }

  const getLanguageColor = (language) => {
    switch (language) {
      case 'JavaScript': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
      case 'Python': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'C++': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
  }

  const handleView = (report) => {
    setSelectedReport(report)
    setExportMessage('')
  }

  const handleDownload = (report) => {
    const text = `Report: ${report.name}\nDate: ${report.date}\nLanguage: ${report.language}\nScore: ${report.score}/100\nImprovement: ${report.improvement}`
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `${report.name.replace(/\s+/g, '_').toLowerCase()}.txt`
    document.body.appendChild(link)
    link.click()
    link.remove()
    setExportMessage(`Downloaded report: ${report.name}`)
  }

  const handleExportAll = () => {
    const text = reports.map((report) => `Report: ${report.name}\nDate: ${report.date}\nLanguage: ${report.language}\nScore: ${report.score}/100\nImprovement: ${report.improvement}\n---`).join('\n')
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `runtime-optimizer-reports.txt`
    document.body.appendChild(link)
    link.click()
    link.remove()
    setExportMessage('Exported all reports successfully')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 p-4 overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-40 left-20 w-80 h-80 bg-green-300 dark:bg-green-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Profiling Reports
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Historical analysis and optimization tracking
          </p>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{reports.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Total Reports</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {reports.length ? (reports.reduce((sum, r) => sum + r.score, 0) / reports.length).toFixed(0) : '0'}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Avg Score</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {reports.filter(r => r.score >= 80).length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">High Performers</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              +{reports.length ? Math.round(reports.reduce((sum, r) => sum + parseInt(r.improvement), 0) / reports.length) : 0}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Avg Improvement</div>
          </div>
        </motion.div>

        {/* Reports Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Analysis Reports</h2>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              <option value="date">Sort by Date</option>
              <option value="score">Sort by Score</option>
            </select>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reports.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-dashed border-slate-300/50 bg-white/80 dark:bg-gray-800/80 p-12 text-center text-slate-600 dark:text-slate-300">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              No reports yet. Run the analyzer to see reports appear instantly.
            </div>
          ) : sortedReports.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 hover:shadow-2xl transition-all duration-300 hover:border-white/40"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {report.name}
                  </h3>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLanguageColor(report.language)}`}>
                      {report.language}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{report.date}</span>
                  </div>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${getScoreColor(report.score)} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <span className="text-white font-bold text-sm">{report.score}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Performance Score</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{report.score}/100</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`bg-gradient-to-r ${getScoreColor(report.score)} h-2 rounded-full transition-all duration-1000`}
                    style={{ width: `${report.score}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Improvement</span>
                  <span className="text-sm font-semibold text-green-600">{report.improvement}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleView(report)}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-2 px-4 rounded-2xl transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  View
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleDownload(report)}
                  className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-2xl transition-all duration-200 flex items-center justify-center shadow-sm hover:shadow-md"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {exportMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-400/30 text-green-900 dark:text-green-200 dark:bg-green-500/15 p-4 mb-8 flex items-center"
          >
            <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>{exportMessage}</span>
          </motion.div>
        )}

        {/* Export All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExportAll}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center mx-auto"
          >
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export All Reports
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {selectedReport && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReport(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-700 p-8"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedReport.name}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{selectedReport.language} · {selectedReport.date}</p>
                  </div>
                  <button
                    onClick={() => setSelectedReport(null)}
                    className="text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-full p-2"
                    aria-label="Close report preview"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4 text-slate-700 dark:text-slate-300">
                  <p><span className="font-semibold">Performance Score:</span> {selectedReport.score}/100</p>
                  <p><span className="font-semibold">Improvement:</span> {selectedReport.improvement}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">This preview shows the report summary for quick review before downloading or sharing.</p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      handleDownload(selectedReport)
                      setSelectedReport(null)
                    }}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-2xl transition-colors duration-200"
                  >
                    Download Report
                  </button>
                  <button
                    onClick={() => setSelectedReport(null)}
                    className="w-full sm:w-auto bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 font-semibold py-3 px-6 rounded-2xl transition-colors duration-200"
                  >
                    Close Preview
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Reports