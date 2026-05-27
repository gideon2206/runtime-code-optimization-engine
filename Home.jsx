import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Home = () => {
  const features = [
    { title: 'Instant Profiling', description: 'Capture real runtime metrics in one click.', icon: '⚡' },
    { title: 'Intelligent Suggestions', description: 'AI-powered recommendations for better performance.', icon: '🤖' },
    { title: 'Heatmap Insight', description: 'Visualize hotspots and nested loop pressure zones.', icon: '🌡️' },
    { title: 'Performance Score', description: 'See actionable scores and improvement potential.', icon: '🎯' },
  ]

  const steps = [
    { title: 'Paste your code', description: 'Add your source and choose your language.', icon: '📋' },
    { title: 'Run profiler', description: 'Analyze execution time, memory, and CPU usage.', icon: '▶️' },
    { title: 'Review results', description: 'Receive suggestions, scores and optimization paths.', icon: '💡' },
  ]

  const extras = [
    { title: 'Adaptive Optimization', description: 'Auto-prioritize fixes based on runtime impact.', icon: '🧠' },
    { title: 'Before / After Compare', description: 'Review changes in performance instantly.', icon: '🔁' },
    { title: 'Developer Leaderboard', description: 'Track top improvements and team progress.', icon: '🏆' },
    { title: 'Exportable Reports', description: 'Download neat reports for sharing and review.', icon: '📄' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" />
        <div className="absolute -bottom-20 right-10 w-96 h-96 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <motion.section
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/50 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl shadow-2xl p-8 md:p-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_28%)] pointer-events-none" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center gap-3 rounded-full border border-slate-200/80 bg-slate-100/90 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/90 dark:text-slate-200"
              >
                <span className="text-blue-500">•</span>
                Next-gen runtime profiling for modern developers
              </motion.div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                Build faster code with{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">live runtime</span> intelligence.
              </h1>

              <p className="max-w-3xl text-base md:text-lg leading-8 text-slate-600 dark:text-slate-300">
                This platform profiles your source code instantly, detects hotspots, nested loops, memory and CPU bottlenecks, then suggests the best optimization path so your app runs smoother and smarter.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/analyzer"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Start Profiling
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/90 px-7 py-4 text-base font-semibold text-slate-900 shadow-sm hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 hover:shadow-md active:scale-[0.98] transition-all duration-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  View Dashboard
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="grid gap-4 rounded-[2rem] bg-slate-950/95 p-6 shadow-2xl ring-1 ring-white/10"
            >
              {features.map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="rounded-3xl border border-white/10 bg-slate-900/90 p-5 shadow-xl shadow-slate-900/10 hover:border-white/20 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl shadow-lg">
                    {feature.icon}
                  </div>
                  <h2 className="text-xl font-semibold text-white">{feature.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mt-16 grid gap-8 lg:grid-cols-3"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            whileHover={{ y: -5 }}
            className="rounded-[2rem] border border-white/20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:border-white/40"
          >
            <span className="inline-flex items-center justify-center rounded-full bg-blue-500/10 px-4 py-3 text-blue-600 text-xl font-bold">01</span>
            <h2 className="mt-6 text-2xl font-semibold">Why this site works perfectly</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-7">
              It combines lightweight runtime profiling, instant visualization, and automated AI guidance so every optimization is easy to understand and fast to implement.
            </p>
          </motion.div>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="rounded-[2rem] border border-white/20 bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-white/40"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg shadow-lg">
                  {step.icon}
                </div>
                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300 leading-7">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            whileHover={{ y: -5 }}
            className="rounded-[2rem] border border-white/20 bg-gradient-to-br from-blue-600 to-violet-600 p-8 text-white shadow-2xl hover:shadow-3xl transition-all duration-300"
          >
            <h2 className="text-2xl font-semibold">Perfect flow</h2>
            <p className="mt-4 text-slate-100 leading-7">
              Scroll through a smooth experience where each section fades and scales into view while preserving clear information hierarchy and interactive polish.
            </p>
            <div className="mt-8 space-y-4">
              <motion.div
                whileHover={{ x: 5 }}
                className="rounded-3xl bg-white/10 p-4 hover:bg-white/15 transition-colors duration-200"
              >
                <p className="font-semibold">Smooth transitions</p>
                <p className="mt-1 text-sm text-slate-200/90">Motion appears as you scroll, with soft fade and zoom effects.</p>
              </motion.div>
              <motion.div
                whileHover={{ x: 5 }}
                className="rounded-3xl bg-white/10 p-4 hover:bg-white/15 transition-colors duration-200"
              >
                <p className="font-semibold">Modern spacing</p>
                <p className="mt-1 text-sm text-slate-200/90">Every element fits naturally for a polished page layout.</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mt-20"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Extra capabilities</p>
              <h2 className="mt-3 text-3xl font-semibold">Advanced features built for a perfect experience</h2>
            </div>
            <div className="text-slate-600 dark:text-slate-300">Designed to help teams move faster with more confidence.</div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-4">
            {extras.map((item, idx) => (
              <motion.div
                key={item.title}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="rounded-[2rem] border border-white/20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-white/40"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl shadow-lg">{item.icon}</div>
                <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300 leading-7">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default Home