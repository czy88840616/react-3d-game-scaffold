import * as THREE from 'three'

/**
 * 3D场景配置接口
 */
export interface SceneConfig {
  camera: {
    position: [number, number, number]
    fov: number
    near: number
    far: number
  }
  lighting: {
    ambient: { color: string; intensity: number }
    directional: { color: string; intensity: number; position: [number, number, number] }
  }
  background: string | null
}

/**
 * 游戏对象接口
 */
export interface GameObject {
  id: string
  name: string
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  geometry: GeometryType
  material: MaterialConfig
  physics?: PhysicsConfig
}

/**
 * 几何体类型
 */
export type GeometryType = 'box' | 'sphere' | 'plane' | 'cylinder' | 'cone'

/**
 * 材质配置接口
 */
export interface MaterialConfig {
  type: 'basic' | 'standard' | 'physical'
  color: string
  metalness?: number
  roughness?: number
  texture?: string
}

/**
 * 物理配置接口
 */
export interface PhysicsConfig {
  type: 'static' | 'dynamic' | 'kinematic'
  mass: number
  friction: number
  restitution: number
}

/**
 * 游戏状态接口
 */
export interface GameState {
  isPlaying: boolean
  score: number
  level: number
  objects: GameObject[]
  scene: SceneConfig
}

/**
 * 项目设置接口
 */
export interface ProjectSettings {
  renderQuality: 'low' | 'medium' | 'high'
  enablePhysics: boolean
  enableAudio: boolean
  maxObjects: number
  targetFPS: number
}