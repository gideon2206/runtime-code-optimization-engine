const express = require('express')
const auth = require('../middleware/auth')
const Report = require('../models/Report')

const router = express.Router()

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

const computeSuggestion = (code) => {
  if (/for\s*\(/.test(code) && /for\s*\(/.test(code.replace(/for\s*\([^\)]*\)[^\n]*\n[^\n]*for\s*\(/, ''))) {
    return 'Reduce nested loops or use memoization to improve runtime.'
  }
  if (/\bif\b.*\belse\b/.test(code) && /sort\(/.test(code)) {
    return 'Use early returns and optimized sort criteria.'
  }
  if (/\bmap\b|\bfilter\b|\breduce\b/.test(code)) {
    return 'Cache repeated results to reduce repeated work.'
  }
  return 'Focus on reducing repeated calculations and memory allocations.'
}

const detectLanguage = (code) => {
  if (/\b#include\b|\bstd::\b|\bcout\b|\bcin\b|\busing\s+namespace\s+std\b|\bint\s+main\s*\(/.test(code)) {
    return 'cpp'
  }
  if (/\bpublic\s+class\b|\bpublic\s+static\s+void\s+main\b|System\.out\.println|import\s+java\./.test(code)) {
    return 'java'
  }
  if (/console\.log\b|function\s*\(|=>|var\s+\w+|let\s+\w+|const\s+\w+/.test(code)) {
    return 'javascript'
  }
  if (/^\s*def\s+\w+\(|print\(|import\s+\w+/.test(code)) {
    return 'python'
  }
  return 'unknown'
}

router.post('/analyze', async (req, res) => {
  const { code = '', language = 'javascript' } = req.body
  const base = languageDefaults[language] || languageDefaults.javascript
  const complexity = Math.min(1.8, Math.max(0.6, Math.log(code.length + 50) / 4))
  const executionTime = Math.round(base.exec * complexity)
  const memoryUsage = Math.round((base.mem + code.length / 40) * (1 + (complexity - 0.7) * 0.2))
  const cpuUsage = Math.min(98, Math.round(base.cpu * complexity / 1.05))
  const optimizationScore = Math.max(50, Math.min(99, Math.round(base.score - (complexity - 1) * 10)))
  const suggestion = computeSuggestion(code)

  const response = {
    runtimeData: {
      executionTime: `${executionTime} ms`,
      memoryUsage: `${memoryUsage} MB`,
      cpuUsage: `${cpuUsage}%`,
      optimizationScore: `${optimizationScore}/100`,
      suggestion,
      cpuHistory: [
        Math.max(15, Math.round(cpuUsage * 0.45)),
        Math.max(25, Math.round(cpuUsage * 0.65)),
        cpuUsage,
        Math.max(20, Math.round(cpuUsage * 0.85)),
        Math.max(20, Math.round(cpuUsage * 0.72)),
        Math.max(18, Math.round(cpuUsage * 0.65)),
      ],
      memoryHistory: [
        Math.max(40, Math.round(memoryUsage * 0.6)),
        Math.max(50, Math.round(memoryUsage * 0.75)),
        memoryUsage,
        Math.max(55, Math.round(memoryUsage * 0.9)),
        Math.max(50, Math.round(memoryUsage * 0.85)),
        Math.max(45, Math.round(memoryUsage * 0.8)),
      ],
      suggestions: [
        suggestion,
        'Review loop depth and reduce repeated passes.',
        'Consider using caching for repeated work.',
      ],
    },
  }

  if (req.user) {
    const title = `${language === 'cpp' ? 'C++' : language.charAt(0).toUpperCase() + language.slice(1)} Performance Analysis`
    const report = new Report({
      user: req.user.id,
      title,
      language: language === 'cpp' ? 'C++' : language.charAt(0).toUpperCase() + language.slice(1),
      score: optimizationScore,
      improvement: `${Math.max(5, Math.min(20, 100 - optimizationScore))}%`,
      executionTime: response.runtimeData.executionTime,
      memoryUsage: response.runtimeData.memoryUsage,
      cpuUsage: response.runtimeData.cpuUsage,
      suggestion,
    })

    try {
      await report.save()
      response.report = report
    } catch (error) {
      console.error('Unable to save report:', error)
    }
  }

  return res.json(response)
})

module.exports = router
