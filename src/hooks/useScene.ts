import { useCallback } from 'react'
import { useGameStore } from '@/store'
import { GameObject, SceneConfig } from '@/types'

/**
 * 场景管理Hook
 * 提供场景对象的增删改查功能
 */
export const useScene = () => {
  const {
    objects,
    scene,
    addObject,
    removeObject,
    updateObject,
    getObject,
    updateScene
  } = useGameStore()

  /**
   * 添加游戏对象到场景
   */
  const handleAddObject = useCallback((object: GameObject) => {
    addObject(object)
  }, [addObject])

  /**
   * 从场景中移除游戏对象
   */
  const handleRemoveObject = useCallback((id: string) => {
    removeObject(id)
  }, [removeObject])

  /**
   * 更新游戏对象属性
   */
  const handleUpdateObject = useCallback((id: string, updates: Partial<GameObject>) => {
    updateObject(id, updates)
  }, [updateObject])

  /**
   * 获取指定ID的游戏对象
   */
  const handleGetObject = useCallback((id: string) => {
    return getObject(id)
  }, [getObject])

  /**
   * 更新场景配置
   */
  const handleUpdateScene = useCallback((sceneUpdates: Partial<SceneConfig>) => {
    updateScene(sceneUpdates)
  }, [updateScene])

  /**
   * 清空场景中的所有对象
   */
  const clearScene = useCallback(() => {
    objects.forEach(obj => removeObject(obj.id))
  }, [objects, removeObject])

  /**
   * 获取场景中指定类型的对象
   */
  const getObjectsByType = useCallback((geometry: string) => {
    return objects.filter(obj => obj.geometry === geometry)
  }, [objects])

  return {
    objects,
    scene,
    addObject: handleAddObject,
    removeObject: handleRemoveObject,
    updateObject: handleUpdateObject,
    getObject: handleGetObject,
    updateScene: handleUpdateScene,
    clearScene,
    getObjectsByType
  }
}