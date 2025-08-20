import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'

/**
 * 示例页面
 * 展示不同类型的3D游戏模板
 */
export const Examples: React.FC = () => {
  const examples = [
    {
      id: 1,
      title: '基础3D场景',
      description: '包含基本的几何体、光照和相机控制的简单3D场景',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=simple%203d%20scene%20with%20geometric%20shapes%20cubes%20spheres%20cylinders%20on%20a%20grid%20floor%20with%20soft%20lighting&image_size=landscape_4_3',
      tags: ['基础', '几何体', '光照'],
      link: '/playground'
    },
    {
      id: 2,
      title: '物理引擎演示',
      description: '展示物理碰撞、重力和刚体动力学的交互场景',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=physics%20simulation%20with%20falling%20objects%20bouncing%20balls%20and%20collision%20detection%20in%203d%20space&image_size=landscape_4_3',
      tags: ['物理', '碰撞', '动力学'],
      link: '/playground'
    },
    {
      id: 3,
      title: '粒子系统',
      description: '火焰、烟雾、爆炸等粒子效果的实现示例',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=particle%20effects%20fire%20smoke%20explosion%20magical%20sparkles%20in%203d%20environment&image_size=landscape_4_3',
      tags: ['粒子', '特效', '动画'],
      link: '/playground'
    },
    {
      id: 4,
      title: '第一人称控制',
      description: '第一人称视角的移动控制和交互系统',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=first%20person%20view%20in%203d%20game%20environment%20with%20hands%20and%20crosshair%20ui&image_size=landscape_4_3',
      tags: ['FPS', '控制', '交互'],
      link: '/playground'
    },
    {
      id: 5,
      title: '地形生成',
      description: '程序化地形生成和纹理混合技术',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=procedural%20terrain%20generation%20with%20mountains%20valleys%20and%20texture%20blending&image_size=landscape_4_3',
      tags: ['地形', '程序化', '纹理'],
      link: '/playground'
    },
    {
      id: 6,
      title: '模型加载',
      description: 'GLTF/GLB模型加载、动画播放和材质处理',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=3d%20character%20model%20with%20animations%20and%20materials%20in%20game%20environment&image_size=landscape_4_3',
      tags: ['模型', '动画', '材质'],
      link: '/playground'
    }
  ]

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
            <h1 className="text-white text-xl font-bold">示例展示</h1>
            <div></div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            3D游戏开发示例
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            探索各种3D游戏开发技术和效果的实现示例，从基础场景到高级特效，
            为你的项目提供灵感和参考。
          </p>
        </div>

        {/* 示例网格 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {examples.map((example) => (
            <div
              key={example.id}
              className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg overflow-hidden hover:bg-opacity-20 transition-all duration-300 group"
            >
              {/* 示例图片 */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={example.image}
                  alt={example.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>

              {/* 示例信息 */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {example.title}
                </h3>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {example.description}
                </p>

                {/* 标签 */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {example.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-orange-500 bg-opacity-20 text-orange-300 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* 查看按钮 */}
                <Link
                  to={example.link}
                  className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors"
                >
                  查看示例
                  <ExternalLink className="ml-1" size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* 底部说明 */}
        <div className="text-center mt-16">
          <div className="bg-white bg-opacity-5 backdrop-blur-sm rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              开始你的3D游戏开发之旅
            </h3>
            <p className="text-gray-300 mb-6">
              这些示例展示了React + Three.js生态系统的强大功能。
              你可以基于这些示例快速构建自己的3D游戏项目。
            </p>
            <Link
              to="/playground"
              className="inline-flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
            >
              开始创建
              <ExternalLink className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}