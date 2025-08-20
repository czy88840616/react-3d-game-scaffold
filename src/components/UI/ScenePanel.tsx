import React, { useState } from 'react'
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react'
import { useScene } from '@/hooks/useScene'
import { GameObject, GeometryType } from '@/types'

/**
 * 场景管理面板组件
 */
export const ScenePanel: React.FC = () => {
  const { objects, addObject, removeObject } = useScene()
  const [isVisible, setIsVisible] = useState(true)

  /**
   * 添加新对象
   */
  const handleAddObject = (geometry: GeometryType) => {
    const newObject: GameObject = {
      id: `object_${Date.now()}`,
      name: `新${geometry}`,
      position: [Math.random() * 4 - 2, 1, Math.random() * 4 - 2],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      geometry,
      material: {
        type: 'standard',
        color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
        roughness: 0.5,
        metalness: 0.3
      }
    }
    addObject(newObject)
  }

  /**
   * 删除对象
   */
  const handleRemoveObject = (id: string) => {
    removeObject(id)
  }

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-2 shadow-lg hover:bg-opacity-100 transition-all"
        title="显示场景面板"
      >
        <Eye size={20} className="text-gray-700" />
      </button>
    )
  }

  return (
    <div className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-4 shadow-lg w-80">
      {/* 面板标题 */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">场景管理</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-500 hover:text-gray-700 transition-colors"
          title="隐藏场景面板"
        >
          <EyeOff size={20} />
        </button>
      </div>

      {/* 添加对象按钮 */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">添加对象</h4>
        <div className="grid grid-cols-3 gap-2">
          {(['box', 'sphere', 'cylinder', 'cone', 'plane'] as GeometryType[]).map((geometry) => (
            <button
              key={geometry}
              onClick={() => handleAddObject(geometry)}
              className="flex items-center justify-center p-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs transition-colors"
              title={`添加${geometry}`}
            >
              <Plus size={14} className="mr-1" />
              {geometry}
            </button>
          ))}
        </div>
      </div>

      {/* 对象列表 */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          场景对象 ({objects.length})
        </h4>
        <div className="max-h-60 overflow-y-auto space-y-2">
          {objects.map((object) => (
            <div
              key={object.id}
              className="flex items-center justify-between p-2 bg-gray-50 rounded border"
            >
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800">
                  {object.name}
                </div>
                <div className="text-xs text-gray-500">
                  {object.geometry} | {object.material.color}
                </div>
              </div>
              <button
                onClick={() => handleRemoveObject(object.id)}
                className="text-red-500 hover:text-red-700 transition-colors ml-2"
                title="删除对象"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          {objects.length === 0 && (
            <div className="text-center text-gray-500 text-sm py-4">
              暂无对象
            </div>
          )}
        </div>
      </div>
    </div>
  )
}