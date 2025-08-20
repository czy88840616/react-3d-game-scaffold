import React, { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '@/store'

/**
 * 场景相机组件
 * 管理3D场景的相机设置
 */
export const SceneCamera: React.FC = () => {
  const { scene } = useGameStore()
  const { camera } = useThree()
  const cameraRef = useRef<THREE.PerspectiveCamera>()

  /**
   * 更新相机参数
   */
  useFrame(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      // 更新相机FOV
      if (camera.fov !== scene.camera.fov) {
        camera.fov = scene.camera.fov
        camera.updateProjectionMatrix()
      }
      
      // 更新近远裁剪面
      if (camera.near !== scene.camera.near || camera.far !== scene.camera.far) {
        camera.near = scene.camera.near
        camera.far = scene.camera.far
        camera.updateProjectionMatrix()
      }
    }
  })

  return null
}