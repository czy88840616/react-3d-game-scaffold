import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from '@/pages/Home'
import { Playground } from '@/pages/Playground'
import { Examples } from '@/pages/Examples'
import { Docs } from '@/pages/Docs'
import './index.css'

/**
 * 主应用组件
 * 配置路由和全局布局
 */
function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/examples" element={<Examples />} />
          <Route path="/docs" element={<Docs />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App