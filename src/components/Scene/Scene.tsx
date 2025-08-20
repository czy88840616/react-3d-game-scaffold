import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Grid } from '@react-three/drei'
import { useGameStore } from '@/store'
import { GameObject3D } from './GameObject3D'
import { SceneCamera } from './SceneCamera'
import { SceneLighting } from './SceneLighting'
import { LoadingSpinner } from '../UI/LoadingSpinner'

/**
 * 3D场景组件
 * 渲染整个3D游戏场景
 */
export const Scene: React.FC = () => {
  const { objects, scene } = useGameStore()

  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{
          position: scene.camera.position,
          fov: scene.camera.fov,
          near: scene.camera.near,
          far: scene.camera.far
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        {/* 场景背景 */}
        {scene.background && (
          <color attach="background" args={[scene.background]} />
        )}
        
        {/* 相机控制 */}
        <SceneCamera />
        
        {/* 轨道控制器 */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          dampingFactor={0.05}
          enableDamping
        />
        
        {/* 场景光照 */}
        <SceneLighting />
        
        {/* 环境贴图 */}
        <Environment preset="sunset" />
        
        {/* 网格辅助线 */}
        <Grid
          args={[20, 20]}
          position={[0, -1, 0]}
          cellSize={1}
          cellThickness={0.5}
          cellColor="#6f6f6f"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#9d4b4b"
          fadeDistance={30}
          fadeStrength={1}
        />
        
        {/* 游戏对象 */}
        <Suspense fallback={null}>
          {objects.map((object) => (
            <GameObject3D key={object.id} gameObject={object} />
          ))}
        </Suspense>
      </Canvas>
      
      {/* 加载状态 */}
      <Suspense fallback={<LoadingSpinner />}>
        <div />
      </Suspense>
    </div>
  )
}