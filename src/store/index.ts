import { create } from 'zustand'
import { GameState, GameObject, SceneConfig } from '@/types'

/**
 * 游戏状态管理Store
 */
interface GameStore extends GameState {
  // 游戏控制方法
  startGame: () => void
  pauseGame: () => void
  resetGame: () => void
  updateScore: (score: number) => void
  
  // 场景管理方法
  addObject: (object: GameObject) => void
  removeObject: (id: string) => void
  updateObject: (id: string, updates: Partial<GameObject>) => void
  getObject: (id: string) => GameObject | undefined
  updateScene: (scene: Partial<SceneConfig>) => void
}

/**
 * 默认场景配置
 */
const defaultScene: SceneConfig = {
  camera: {
    position: [0, 5, 10],
    fov: 75,
    near: 0.1,
    far: 1000
  },
  lighting: {
    ambient: { color: '#404040', intensity: 0.4 },
    directional: { color: '#ffffff', intensity: 0.8, position: [5, 5, 5] }
  },
  background: '#87CEEB'
}

/**
 * 示例游戏对象
 */
const exampleObjects: GameObject[] = [
  {
    id: 'ground',
    name: '地面',
    position: [0, -1, 0],
    rotation: [0, 0, 0],
    scale: [10, 0.1, 10],
    geometry: 'box',
    material: {
      type: 'standard',
      color: '#8B4513',
      roughness: 0.8,
      metalness: 0.1
    },
    physics: {
      type: 'static',
      mass: 0,
      friction: 0.7,
      restitution: 0.3
    }
  },
  {
    id: 'player',
    name: '玩家',
    position: [0, 1, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    geometry: 'sphere',
    material: {
      type: 'standard',
      color: '#FF6B35',
      roughness: 0.3,
      metalness: 0.7
    },
    physics: {
      type: 'dynamic',
      mass: 1,
      friction: 0.5,
      restitution: 0.8
    }
  }
]

/**
 * 创建游戏状态管理Store
 */
export const useGameStore = create<GameStore>((set, get) => ({
  // 初始状态
  isPlaying: false,
  score: 0,
  level: 1,
  objects: exampleObjects,
  scene: defaultScene,

  // 游戏控制方法
  startGame: () => set({ isPlaying: true }),
  pauseGame: () => set({ isPlaying: false }),
  resetGame: () => set({ 
    isPlaying: false, 
    score: 0, 
    level: 1, 
    objects: exampleObjects 
  }),
  updateScore: (score: number) => set({ score }),

  // 场景管理方法
  addObject: (object: GameObject) => set((state) => ({
    objects: [...state.objects, object]
  })),
  
  removeObject: (id: string) => set((state) => ({
    objects: state.objects.filter(obj => obj.id !== id)
  })),
  
  updateObject: (id: string, updates: Partial<GameObject>) => set((state) => ({
    objects: state.objects.map(obj => 
      obj.id === id ? { ...obj, ...updates } : obj
    )
  })),
  
  getObject: (id: string) => {
    const state = get()
    return state.objects.find(obj => obj.id === id)
  },
  
  updateScene: (sceneUpdates: Partial<SceneConfig>) => set((state) => ({
    scene: { ...state.scene, ...sceneUpdates }
  }))
}))