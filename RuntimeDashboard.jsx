import React from 'react'
import { motion } from 'framer-motion'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const RuntimeDashboard = ({ runtimeData }) => {
  const data = runtimeData || {
    executionTime: '1250 ms',
    memoryUsage: '82 MB',
    cpuUsage: '68%',
    optimizationScore: '78/100',
    suggestion: 'Reduce nested loops for better performance',
    cpuHistory: [20, 45, 68, 55, 30, 25],
    memoryHistory: [50, 60, 82, 75, 70, 65],
  }

  const cpuData = {
    labels: ['0s', '1s', '2s', '3s', '4s', '5s'],
    datasets: [
      {
        label: 'CPU Usage (%)',
        data: data.cpuHistory,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  }

  const memoryData = {
    labels: ['0s', '1s', '2s', '3s', '4s', '5s'],
    datasets: [
      {
        label: 'Memory Usage (MB)',
        data: data.memoryHistory,
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(16, 185, 129)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.08)',
        borderWidth: 1,
        cornerRadius: 12,
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#cbd5e1',
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.08)',
          borderDash: [5, 5],
        },
        ticks: {
          color: '#cbd5e1',
        },
      },
    },
    elements: {
      point: {
        hoverBorderWidth: 3,
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-4 text-slate-100 overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-40 left-20 w-80 h-80 bg-blue-500 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Runtime Dashboard</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Real-time performance analytics and optimization insights powered by your analyzer run.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
            whileHover={{ boxShadow: '0 25px 50px -12px rgba(59, 130, 246, 0.4)' }}
            className="bg-slate-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-6 transition-all duration-300 hover:border-white/20"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">CPU Usage</h3>
                  <p className="text-sm text-slate-400">Processor utilization over time</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-300">{data.cpuUsage}</div>
                <div className="text-sm text-slate-400">Current</div>
              </div>
            </div>
            <div className="h-64">
              <Line data={cpuData} options={options} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
            whileHover={{ boxShadow: '0 25px 50px -12px rgba(16, 185, 129, 0.4)' }}
            className="bg-slate-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-6 transition-all duration-300 hover:border-white/20"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Memory Usage</h3>
                  <p className="text-sm text-slate-400">RAM consumption over time</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-emerald-300">{data.memoryUsage}</div>
                <div className="text-sm text-slate-400">Current</div>
              </div>
            </div>
            <div className="h-64">
              <Line data={memoryData} options={options} />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ delay: 0.6, duration: 0.7, ease: 'easeOut' }}
          className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 hover:border-white/20 transition-all duration-300 hover:shadow-3xl"
        >
          <div className="text-center">
            <div className="flex flex-col items-center justify-center gap-4 lg:flex-row lg:justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Performance Score</h3>
                  <p className="text-slate-400">Overall optimization rating from your latest run</p>
                </div>
              </div>
              <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                {data.optimizationScore}
              </div>
            </div>

            <div className="w-full bg-slate-800 rounded-full h-4 mb-6 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: data.optimizationScore ? data.optimizationScore.replace('/100', '') + '%' : '78%' }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="h-4 bg-gradient-to-r from-purple-500 to-pink-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 hover:bg-slate-950/90 transition-colors duration-200"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Execution Time</p>
                <p className="mt-3 text-2xl font-semibold text-white">{data.executionTime}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 hover:bg-slate-950/90 transition-colors duration-200"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">CPU Usage</p>
                <p className="mt-3 text-2xl font-semibold text-blue-300">{data.cpuUsage}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 hover:bg-slate-950/90 transition-colors duration-200"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Memory Usage</p>
                <p className="mt-3 text-2xl font-semibold text-emerald-300">{data.memoryUsage}</p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 hover:bg-slate-950/90 transition-colors duration-200"
            >
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Latest Suggestion</p>
                  <p className="mt-3 text-base text-slate-300">{data.suggestion}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default RuntimeDashboard