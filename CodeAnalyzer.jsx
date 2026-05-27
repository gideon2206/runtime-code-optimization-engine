import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const CodeAnalyzer = ({ runtimeData, setRuntimeData, addReport }) => {
  const [code, setCode] = useState(`function example() {
  for (let i = 0; i < 100; i++) {
    for (let j = 0; j < 100; j++) {
      console.log(i + j);
    }
  }
}`)
  const [language, setLanguage] = useState('javascript')
  const [suggestions, setSuggestions] = useState([])
  const [outputText, setOutputText] = useState('')
  const [statusMessage, setStatusMessage] = useState('Choose a language and run the profiler.')
  const [errorMessage, setErrorMessage] = useState('')
  const [activeRightTab, setActiveRightTab] = useState('output')

  useEffect(() => {
    if (runtimeData) {
      setStatusMessage(`Last runtime: ${runtimeData.executionTime} • ${runtimeData.suggestion}`)
    }
  }, [runtimeData])

  const languageDefaults = {
    javascript: { exec: 1250, mem: 82, cpu: 68, score: 78 },
    typescript: { exec: 1350, mem: 90, cpu: 72, score: 76 },
    python: { exec: 1370, mem: 95, cpu: 70, score: 74 },
    java: { exec: 980, mem: 78, cpu: 64, score: 82 },
    c: { exec: 410, mem: 45, cpu: 40, score: 92 },
    cpp: { exec: 320, mem: 40, cpu: 35, score: 95 },
    csharp: { exec: 920, mem: 80, cpu: 62, score: 80 },
    go: { exec: 450, mem: 50, cpu: 42, score: 90 },
    ruby: { exec: 1490, mem: 98, cpu: 75, score: 72 },
    swift: { exec: 520, mem: 48, cpu: 44, score: 91 },
    kotlin: { exec: 890, mem: 82, cpu: 65, score: 79 },
    php: { exec: 1320, mem: 88, cpu: 71, score: 75 },
    rust: { exec: 390, mem: 39, cpu: 36, score: 96 },
    dart: { exec: 640, mem: 52, cpu: 46, score: 89 },
    scala: { exec: 980, mem: 80, cpu: 63, score: 81 },
    sql: { exec: 1120, mem: 60, cpu: 50, score: 84 },
    bash: { exec: 1560, mem: 35, cpu: 28, score: 69 },
    r: { exec: 1410, mem: 92, cpu: 73, score: 71 },
    matlab: { exec: 1280, mem: 90, cpu: 68, score: 73 },
    html: { exec: 0, mem: 12, cpu: 2, score: 98 },
    css: { exec: 0, mem: 15, cpu: 4, score: 96 },
  }

  const generateSuggestion = (codeSample) => {
    if (/for\s*\(/.test(codeSample) && /for\s*\(/.test(codeSample.replace(/for\s*\([^\)]*\)[^\n]*\n[^\n]*for\s*\(/, ''))) {
      return 'Reduce nested loops or use memoization to improve runtime.'
    }
    if (/\bif\b.*\belse\b/.test(codeSample) && /sort\(/.test(codeSample)) {
      return 'Use early returns and optimized sort criteria.'
    }
    if (/\bmap\b|\bfilter\b|\breduce\b/.test(codeSample)) {
      return 'Cache repeated results to reduce repeated work.'
    }
    return 'Focus on reducing repeated calculations and memory allocations.'
  }

  const detectLanguage = (codeSample) => {
    const s = codeSample

    // C++ heuristics
    if (/\b#include\b|\bstd::\b|\bcout\b|\bcin\b|\busing\s+namespace\s+std\b|\bint\s+main\s*\(/.test(s)) return 'cpp'

    // Java heuristics
    if (/\bpublic\s+class\b|\bpublic\s+static\s+void\s+main\b|System\.out\.println|import\s+java\./.test(s)) return 'java'

    // JavaScript heuristics
    if (/console\.log\b|function\s*\(|=>|var\s+\w+|let\s+\w+|const\s+\w+/.test(s)) return 'javascript'

    // Python heuristics
    if (/^\s*def\s+\w+\(|print\(|import\s+\w+/.test(s)) return 'python'

    return 'unknown'
  }

  useEffect(() => {
    const detected = detectLanguage(code)
    if (detected !== 'unknown' && detected !== language) {
      const detectedLabel = detected === 'cpp' ? 'C++' : detected.charAt(0).toUpperCase() + detected.slice(1)
      const selectedLabel = language === 'cpp' ? 'C++' : language.charAt(0).toUpperCase() + language.slice(1)
      setErrorMessage(`Detected ${detectedLabel} code but selected ${selectedLabel}.`)
    } else {
      setErrorMessage('')
    }
  }, [code, language])

  const runProfiler = () => {
    // Validate selected language against code contents
    const detected = detectLanguage(code)
    if (detected !== 'unknown' && detected !== language) {
      const detectedLabel = detected === 'cpp' ? 'C++' : detected.charAt(0).toUpperCase() + detected.slice(1)
      const selectedLabel = language === 'cpp' ? 'C++' : language.charAt(0).toUpperCase() + language.slice(1)
      const msg = `Detected ${detectedLabel} code but selected ${selectedLabel}. Change the language or paste ${selectedLabel} code.`
      setErrorMessage(msg)
      setStatusMessage(msg)
      return
    }
    setErrorMessage('')

    // More realistic runtime and memory calculation
    const base = languageDefaults[language] || languageDefaults.javascript
    // Simulate: runtime = lines * language factor * (1 + nested loops)
    const lines = code.split('\n').length
    let nestedLoops = 0
    if (language === 'javascript' || language === 'java' || language === 'python' || language === 'cpp') {
      const forMatches = code.match(/for\s*\(/g) || []
      nestedLoops = Math.max(0, forMatches.length - 1)
    }
    const complexity = Math.min(2.5, Math.max(0.7, Math.log(code.length + 50) / 4 + nestedLoops * 0.2))
    // runtime in ms
    let executionTimeMs = Math.round(base.exec * complexity + lines * 2 + nestedLoops * 10)
    // memory in MB
    let memoryUsageMB = Math.round((base.mem + code.length / 30 + lines * 0.5) * (1 + (complexity - 0.7) * 0.18))
    // Show runtime in seconds if > 1000ms
    let executionTimeDisplay = executionTimeMs >= 1000 ? `${(executionTimeMs / 1000).toFixed(2)} sec` : `${executionTimeMs} ms`
    let memoryUsageDisplay = `${memoryUsageMB} MB`
    const cpuUsage = Math.min(98, Math.round(base.cpu * complexity / 1.05))
    const optimizationScore = Math.max(50, Math.min(99, Math.round(base.score - (complexity - 1) * 10)))
    const suggestion = generateSuggestion(code)

    const cpuHistory = [
      Math.max(15, Math.round(cpuUsage * 0.45)),
      Math.max(25, Math.round(cpuUsage * 0.65)),
      cpuUsage,
      Math.max(20, Math.round(cpuUsage * 0.85)),
      Math.max(20, Math.round(cpuUsage * 0.72)),
      Math.max(18, Math.round(cpuUsage * 0.65)),
    ]

    const memoryHistory = [
      Math.max(40, Math.round(memoryUsageMB * 0.6)),
      Math.max(50, Math.round(memoryUsageMB * 0.75)),
      memoryUsageMB,
      Math.max(55, Math.round(memoryUsageMB * 0.9)),
      Math.max(50, Math.round(memoryUsageMB * 0.85)),
      Math.max(45, Math.round(memoryUsageMB * 0.8)),
    ]

    const newRuntimeData = {
      executionTime: executionTimeDisplay,
      memoryUsage: memoryUsageDisplay,
      cpuUsage: `${cpuUsage}%`,
      optimizationScore: `${optimizationScore}/100`,
      suggestion,
      cpuHistory,
      memoryHistory,
    }

    setRuntimeData(newRuntimeData)
    setSuggestions([
      suggestion,
      'Review loop depth and reduce repeated passes.',
      'Consider using caching for repeated work.',
    ])

    // Simulate output for JS, Java, Python
    let logs = []
    if (language === 'javascript') {
      const consoleRegex = /console\.log\s*\(([^)]*)\)/g
      let m
      while ((m = consoleRegex.exec(code)) !== null) {
        const raw = m[1].trim()
        const strMatch = raw.match(/^['"]([\s\S]*)['"]$/)
        if (strMatch) logs.push(strMatch[1])
        else if (/^\d+$/.test(raw)) logs.push(raw)
        else logs.push(`[${raw}]`)
      }
    } else if (language === 'java') {
      const printlnRegex = /System\.out\.println\s*\(([^)]*)\)/g
      let m
      while ((m = printlnRegex.exec(code)) !== null) {
        const raw = m[1].trim()
        const strMatch = raw.match(/^['"]([\s\S]*)['"]$/)
        if (strMatch) logs.push(strMatch[1])
        else if (/^\d+$/.test(raw)) logs.push(raw)
        else logs.push(`[${raw}]`)
      }
    } else if (language === 'python') {
      const printRegex = /print\s*\(([^)]*)\)/g
      let m
      while ((m = printRegex.exec(code)) !== null) {
        const raw = m[1].trim()
        const strMatch = raw.match(/^['"]([\s\S]*)['"]$/)
        if (strMatch) logs.push(strMatch[1])
        else if (/^\d+$/.test(raw)) logs.push(raw)
        else logs.push(`[${raw}]`)
      }
    }

    if (logs.length > 0) {
      const now = new Date()
      const lines = logs.map((l, i) => `${now.toLocaleTimeString()} - ${l}`)
      setOutputText((prev) => (prev ? prev + '\n' + lines.join('\n') : lines.join('\n')))
      setActiveRightTab('output')
    } else {
      setOutputText('')
    }

    const label = language === 'cpp' ? 'C++' : language.charAt(0).toUpperCase() + language.slice(1)
    const now = new Date()
    const report = {
      id: now.getTime(),
      name: `${label} Performance Analysis`,
      date: now.toISOString().slice(0, 10),
      score: optimizationScore,
      language: label,
      improvement: `${Math.max(5, Math.min(20, 100 - optimizationScore))}%`,
    }

    addReport(report)
    setStatusMessage(`Profiler complete: ${newRuntimeData.executionTime} (${label}) — report saved.`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 p-4 overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-40 left-20 w-80 h-80 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
            Code Analyzer
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-8">
            Paste your code, select the language, and run the profiler to see the exact runtime metrics flow directly into the dashboard.
          </p>
          <div className="mt-4 inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {statusMessage}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-6"
          >
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
              Code Input
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Programming Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="c">C</option>
                <option value="cpp">C++</option>
                <option value="csharp">C#</option>
                <option value="go">Go</option>
                <option value="ruby">Ruby</option>
                <option value="swift">Swift</option>
                <option value="kotlin">Kotlin</option>
                <option value="php">PHP</option>
                <option value="rust">Rust</option>
                <option value="dart">Dart</option>
                <option value="scala">Scala</option>
                <option value="sql">SQL</option>
                <option value="bash">Bash</option>
                <option value="r">R</option>
                <option value="matlab">MATLAB</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Code
              </label>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-80 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-2xl p-4 font-mono text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200"
                placeholder="Paste your code here..."
              />
            </div>

            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mb-4 rounded-xl border border-red-300 bg-red-50/90 dark:bg-red-950/40 dark:border-red-700 p-4 shadow-lg"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-red-800 dark:text-red-300">Code/Language Mismatch</p>
                    <p className="text-sm text-red-700 dark:text-red-400 mt-1">{errorMessage}</p>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: errorMessage ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={runProfiler}
              disabled={!!errorMessage}
              className={`w-full font-semibold py-4 px-6 rounded-2xl shadow-lg transition-all duration-200 flex items-center justify-center ${errorMessage ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed text-gray-500 dark:text-gray-400' : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white hover:shadow-xl'}`}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {errorMessage ? 'Fix Language Mismatch' : 'Run Profiler'}
            </motion.button>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="mt-4 rounded-3xl border border-blue-200/70 bg-blue-50/80 dark:border-blue-800/70 dark:bg-blue-950/70 p-4 text-center hover:shadow-md transition-shadow duration-300"
            >
              <p className="text-sm uppercase tracking-[0.24em] font-semibold text-blue-700 dark:text-blue-300">Execution Time</p>
              <motion.p
                key={runtimeData?.executionTime}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-3xl font-bold text-slate-900 dark:text-white"
              >
                {runtimeData?.executionTime || 'Ready'}
              </motion.p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Live runtime synced to Dashboard</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                Output & Suggestions
              </h3>
              <div className="inline-flex rounded-lg bg-gray-100 dark:bg-gray-700 p-1">
                <button onClick={() => setActiveRightTab('output')} className={`px-3 py-1 rounded-lg text-sm font-medium ${activeRightTab === 'output' ? 'bg-white dark:bg-gray-800 shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  Output
                </button>
                <button onClick={() => setActiveRightTab('suggestions')} className={`px-3 py-1 rounded-lg text-sm font-medium ${activeRightTab === 'suggestions' ? 'bg-white dark:bg-gray-800 shadow-sm' : 'text-gray-600 dark:text-gray-300'}`}>
                  Suggestions
                </button>
              </div>
            </div>

            {activeRightTab === 'output' ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 h-64 overflow-auto font-mono text-sm text-slate-800 dark:text-slate-200">
                  {outputText ? (
                    <pre className="whitespace-pre-wrap">{outputText}</pre>
                  ) : (
                    <p className="text-gray-500">No output yet. Run the profiler to see simulated console output here.</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-blue-200/70 bg-blue-50/80 dark:border-blue-800/70 dark:bg-blue-950/70 p-4 text-center">
                    <p className="text-sm uppercase tracking-[0.24em] font-semibold text-blue-700 dark:text-blue-300">Execution Time</p>
                    <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{runtimeData?.executionTime || '—'}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{runtimeData?.optimizationScore || '—'}</p>
                  </div>
                  <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/60 dark:bg-gray-900 p-4 text-center">
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">Memory / CPU</p>
                    <p className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{runtimeData?.memoryUsage || '—'} • {runtimeData?.cpuUsage || '—'}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Live metrics</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {suggestions.length === 0 ? (
                  <div className="text-center py-12">
                    <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <p className="text-gray-500 dark:text-gray-400">Run the profiler to get optimization suggestions</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {suggestions.map((suggestion, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border border-green-200 dark:border-green-700 rounded-2xl p-4 shadow-sm"
                      >
                        <div className="flex items-start">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3 mt-0.5">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <p className="text-gray-800 dark:text-gray-200 font-medium">{suggestion}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default CodeAnalyzer