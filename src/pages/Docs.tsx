import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Book, Code, Zap, Settings } from 'lucide-react'

/**
 * 文档页面
 * API文档和开发指南
 */
export const Docs: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* 导航栏 */}
      <nav className="bg-black bg-opacity-20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center text-white hover:text-orange-300 transition-colors"
            >
              <ArrowLeft className="mr-2" size={20} />
              返回首页
            </Link>
            <h1 className="text-white text-xl font-bold">开发文档</h1>
            <div></div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            开发文档
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            完整的API文档和开发指南，帮助你快速掌握React + 3D游戏开发技术。
          </p>
        </div>

        {/* 文档导航 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all cursor-pointer">
            <div className="text-orange-400 mb-4">
              <Book size={48} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">快速开始</h3>
            <p className="text-gray-300 text-sm">
              项目初始化、环境配置和第一个3D场景
            </p>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all cursor-pointer">
            <div className="text-orange-400 mb-4">
              <Code size={48} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">API参考</h3>
            <p className="text-gray-300 text-sm">
              完整的API文档和类型定义
            </p>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all cursor-pointer">
            <div className="text-orange-400 mb-4">
              <Zap size={48} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">最佳实践</h3>
            <p className="text-gray-300 text-sm">
              性能优化和开发技巧
            </p>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all cursor-pointer">
            <div className="text-orange-400 mb-4">
              <Settings size={48} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">配置指南</h3>
            <p className="text-gray-300 text-sm">
              构建配置和部署设置
            </p>
          </div>
        </div>

        {/* 主要文档内容 */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 侧边栏导航 */}
          <div className="lg:col-span-1">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-white mb-4">目录</h3>
              <nav className="space-y-2">
                {[
                  { title: '快速开始', href: '#quick-start' },
                  { title: '项目结构', href: '#project-structure' },
                  { title: '核心概念', href: '#core-concepts' },
                  { title: 'Hooks API', href: '#hooks-api' },
                  { title: '组件库', href: '#components' },
                  { title: '状态管理', href: '#state-management' },
                  { title: '3D场景', href: '#3d-scene' },
                  { title: '资源加载', href: '#asset-loading' },
                  { title: '性能优化', href: '#performance' },
                  { title: '部署发布', href: '#deployment' }
                ].map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="block text-gray-300 hover:text-orange-300 transition-colors py-1"
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* 文档内容 */}
          <div className="lg:col-span-2">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-8">
              <section id="quick-start" className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-4">快速开始</h2>
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 mb-4">
                    React 3D Game Scaffold 是一个现代化的3D游戏开发脚手架，
                    基于React、TypeScript和Three.js构建。
                  </p>
                  
                  <h3 className="text-xl font-semibold text-white mb-3">安装依赖</h3>
                  <div className="bg-black bg-opacity-50 rounded p-4 mb-4">
                    <code className="text-green-400">
                      pnpm install
                    </code>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-3">启动开发服务器</h3>
                  <div className="bg-black bg-opacity-50 rounded p-4 mb-4">
                    <code className="text-green-400">
                      pnpm dev
                    </code>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-3">构建生产版本</h3>
                  <div className="bg-black bg-opacity-50 rounded p-4 mb-6">
                    <code className="text-green-400">
                      pnpm build
                    </code>
                  </div>
                </div>
              </section>

              <section id="project-structure" className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-4">项目结构</h2>
                <div className="bg-black bg-opacity-50 rounded p-4 mb-4">
                  <pre className="text-green-400 text-sm">
{`src/
├── components/          # React组件
│   ├── Scene/          # 3D场景组件
│   ├── UI/             # 用户界面组件
│   └── Game/           # 游戏逻辑组件
├── hooks/              # 自定义Hooks
├── pages/              # 页面组件
├── store/              # 状态管理
├── types/              # TypeScript类型
└── utils/              # 工具函数`}
                  </pre>
                </div>
              </section>

              <section id="core-concepts" className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-4">核心概念</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">GameObject</h3>
                    <p className="text-gray-300">
                      游戏对象是3D场景中的基本单元，包含位置、旋转、缩放、几何体和材质等属性。
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Scene</h3>
                    <p className="text-gray-300">
                      场景管理器负责管理所有游戏对象、相机设置和光照配置。
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">GameState</h3>
                    <p className="text-gray-300">
                      游戏状态包含游戏的运行状态、分数、等级等信息。
                    </p>
                  </div>
                </div>
              </section>

              <section id="hooks-api">
                <h2 className="text-2xl font-bold text-white mb-4">Hooks API</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">useScene()</h3>
                    <p className="text-gray-300 mb-2">场景管理Hook，提供场景对象的增删改查功能。</p>
                    <div className="bg-black bg-opacity-50 rounded p-4">
                      <code className="text-green-400 text-sm">
{`const {
  objects,
  addObject,
  removeObject,
  updateObject
} = useScene()`}
                      </code>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">useGameState()</h3>
                    <p className="text-gray-300 mb-2">游戏状态管理Hook，控制游戏的运行状态。</p>
                    <div className="bg-black bg-opacity-50 rounded p-4">
                      <code className="text-green-400 text-sm">
{`const {
  isPlaying,
  score,
  startGame,
  pauseGame
} = useGameState()`}
                      </code>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">useAssets()</h3>
                    <p className="text-gray-300 mb-2">资源加载Hook，处理3D模型、纹理和音频的加载。</p>
                    <div className="bg-black bg-opacity-50 rounded p-4">
                      <code className="text-green-400 text-sm">
{`const {
  loadModel,
  loadTexture,
  loadingState
} = useAssets()`}
                      </code>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}