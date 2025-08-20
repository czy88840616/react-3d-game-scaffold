import React from 'react'
import { Link } from 'react-router-dom'
import { Play, Book, Wrench, Github } from 'lucide-react'

/**
 * 主页组件
 * 展示脚手架介绍和快速开始指南
 */
export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* 导航栏 */}
      <nav className="bg-black bg-opacity-20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-white text-xl font-bold">React 3D Game Scaffold</h1>
            </div>
            <div className="flex space-x-4">
              <Link
                to="/playground"
                className="text-white hover:text-orange-300 transition-colors"
              >
                游戏场景
              </Link>
              <Link
                to="/examples"
                className="text-white hover:text-orange-300 transition-colors"
              >
                示例
              </Link>
              <Link
                to="/docs"
                className="text-white hover:text-orange-300 transition-colors"
              >
                文档
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            React + 3D 游戏开发脚手架
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            快速启动你的3D游戏项目，集成React、Three.js、React Three Fiber等现代技术栈，
            提供完整的开发工具和示例代码。
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/playground"
              className="inline-flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
            >
              <Play className="mr-2" size={20} />
              开始体验
            </Link>
            <Link
              to="/docs"
              className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-medium rounded-lg transition-colors"
            >
              <Book className="mr-2" size={20} />
              查看文档
            </Link>
          </div>
        </div>

        {/* 特性介绍 */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-orange-400 mb-4">
              <Play size={48} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">快速开始</h3>
            <p className="text-gray-300">
              一键创建项目，自动配置开发环境，内置示例代码，让你快速上手3D游戏开发。
            </p>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-orange-400 mb-4">
              <Wrench size={48} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">现代技术栈</h3>
            <p className="text-gray-300">
              基于React 18、TypeScript、Three.js、React Three Fiber等最新技术，
              提供类型安全和优秀的开发体验。
            </p>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-orange-400 mb-4">
              <Github size={48} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">开源免费</h3>
            <p className="text-gray-300">
              完全开源，MIT许可证，可自由使用和修改。活跃的社区支持，持续更新维护。
            </p>
          </div>
        </div>

        {/* 技术栈展示 */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-white mb-8">技术栈</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'React 18', desc: '现代前端框架' },
              { name: 'TypeScript', desc: '类型安全' },
              { name: 'Three.js', desc: '3D渲染引擎' },
              { name: 'React Three Fiber', desc: 'React 3D库' },
              { name: 'Zustand', desc: '状态管理' },
              { name: 'Vite', desc: '构建工具' },
              { name: 'Tailwind CSS', desc: '样式框架' },
              { name: 'React Router', desc: '路由管理' }
            ].map((tech, index) => (
              <div key={index} className="bg-white bg-opacity-5 backdrop-blur-sm rounded-lg p-4">
                <h4 className="text-white font-semibold mb-1">{tech.name}</h4>
                <p className="text-gray-400 text-sm">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}