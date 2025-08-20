import React from 'react'
import { useGameStore } from '@/store'

/**
 * 场景光照组件
 * 管理3D场景的光照设置
 */
export const SceneLighting: React.FC = () => {
  const { scene } = useGameStore()
  const { lighting } = scene

  return (
    <>
      {/* 环境光 */}
      <ambientLight
        color={lighting.ambient.color}
        intensity={lighting.ambient.intensity}
      />
      
      {/* 方向光 */}
      <directionalLight
        color={lighting.directional.color}
        intensity={lighting.directional.intensity}
        position={lighting.directional.position}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* 点光源 */}
      <pointLight
        position={[10, 10, 10]}
        intensity={0.3}
        color="#ffffff"
        castShadow
      />
      
      {/* 聚光灯 */}
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        castShadow
        color="#ffa500"
      />
    </>
  )
}