import React from 'react'
import { Scene } from '@/components/Scene/Scene'
import { GameControls } from '@/components/UI/GameControls'
import { ScenePanel } from '@/components/UI/ScenePanel'

/**
 * 游戏场景页面
 * 3D场景编辑器，实时预览和调试3D场景
 */
export const Playground: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-gray-900">
      {/* 3D场景 */}
      <Scene />
      
      {/* 游戏控制面板 */}
      <GameControls />
      
      {/* 场景管理面板 */}
      <ScenePanel />
      
      {/* 底部信息栏 */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 backdrop-blur-sm rounded-lg px-4 py-2">
        <p className="text-white text-sm">
          使用鼠标拖拽旋转视角，滚轮缩放，右键平移 | 
          <span className="text-orange-300">WASD</span> 移动相机
        </p>
      </div>
    </div>
  )
}