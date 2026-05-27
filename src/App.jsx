import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CodeAnalyzer from './pages/CodeAnalyzer'
import RuntimeDashboard from './pages/RuntimeDashboard'
import Reports from './pages/Reports'
import Navbar from './components/Navbar'
import './App.css'

const defaultRuntime = {
  executionTime: '1250 ms',
  memoryUsage: '82 MB',
  cpuUsage: '68%',
  optimizationScore: '78/100',
  suggestion: 'Reduce nested loops for better performance',
  cpuHistory: [20, 45, 68, 55, 30, 25],
  memoryHistory: [50, 60, 82, 75, 70, 65],
}

const defaultReports = [
  { id: 1, name: 'JavaScript Performance Analysis', date: '2024-05-01', score: 78, language: 'JavaScript', improvement: '+12%' },
  { id: 2, name: 'Python Code Optimization', date: '2024-05-02', score: 85, language: 'Python', improvement: '+8%' },
  { id: 3, name: 'C++ Runtime Profiling', date: '2024-05-03', score: 92, language: 'C++', improvement: '+15%' },
  { id: 4, name: 'Algorithm Efficiency Review', date: '2024-05-04', score: 76, language: 'JavaScript', improvement: '+5%' },
  { id: 5, name: 'Memory Leak Detection', date: '2024-05-05', score: 88, language: 'Python', improvement: '+18%' },
  { id: 6, name: 'Loop Optimization Study', date: '2024-05-06', score: 81, language: 'C++', improvement: '+9%' },
]

function App() {
  const [runtimeData, setRuntimeData] = useState(defaultRuntime)
  const [reports, setReports] = useState(defaultReports)

  const addReport = (report) => {
    setReports((prevReports) => [report, ...prevReports])
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
        <Navbar />
        <main className="relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyzer" element={<CodeAnalyzer runtimeData={runtimeData} setRuntimeData={setRuntimeData} addReport={addReport} />} />
            <Route path="/dashboard" element={<RuntimeDashboard runtimeData={runtimeData} />} />
            <Route path="/reports" element={<Reports reports={reports} />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App