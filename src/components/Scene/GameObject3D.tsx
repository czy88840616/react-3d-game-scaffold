import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { GameObject, GeometryType } from '@/types'

interface GameObject3DProps {
  gameObject: GameObject
}

/**
 * 3D游戏对象组件
 * 根据GameObject配置渲染3D对象
 */
export const GameObject3D: React.FC<GameObject3DProps> = ({ gameObject }) => {
  const meshRef = useRef<THREE.Mesh>(null)
  
  const { position, rotation, scale, geometry, material } = gameObject

  /**
   * 创建几何体
   */
  const geometryComponent = useMemo(() => {
    switch (geometry) {
      case 'box':
        return <boxGeometry args={[1, 1, 1]} />
      case 'sphere':
        return <sphereGeometry args={[0.5, 32, 32]} />
      case 'plane':
        return <planeGeometry args={[1, 1]} />
      case 'cylinder':
        return <cylinderGeometry args={[0.5, 0.5, 1, 32]} />
      case 'cone':
        return <coneGeometry args={[0.5, 1, 32]} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  }, [geometry])

  /**
   * 创建材质
   */
  const materialComponent = useMemo(() => {
    const materialProps = {
      color: material.color,
      ...(material.metalness !== undefined && { metalness: material.metalness }),
      ...(material.roughness !== undefined && { roughness: material.roughness })
    }

    switch (material.type) {
      case 'basic':
        return <meshBasicMaterial {...materialProps} />
      case 'standard':
        return <meshStandardMaterial {...materialProps} />
      case 'physical':
        return <meshPhysicalMaterial {...materialProps} />
      default:
        return <meshStandardMaterial {...materialProps} />
    }
  }, [material])

  /**
   * 动画循环
   */
  useFrame((state, delta) => {
    if (meshRef.current && gameObject.id === 'player') {
      // 为玩家对象添加简单的浮动动画
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale}
      castShadow
      receiveShadow
    >
      {geometryComponent}
      {materialComponent}
    </mesh>
  )
}