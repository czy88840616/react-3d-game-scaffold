import React from 'react'
import { Play, Pause, RotateCcw, Settings } from 'lucide-react'
import { useGameState } from '@/hooks/useGameState'

/**
 * 游戏控制面板组件
 */
export const GameControls: React.FC = () => {
  const { isPlaying, score, level, startGame, pauseGame, resetGame, toggleGameState } = useGameState()

  return (
    <div className="absolute top-4 left-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
      {/* 游戏状态信息 */}
      <div className="mb-4 space-y-2">
        <div className="text-sm font-medium text-gray-700">
          分数: <span className="text-blue-600 font-bold">{score}</span>
        </div>
        <div className="text-sm font-medium text-gray-700">
          等级: <span className="text-green-600 font-bold">{level}</span>
        </div>
        <div className="text-sm font-medium text-gray-700">
          状态: <span className={`font-bold ${
            isPlaying ? 'text-green-600' : 'text-red-600'
          }`}>
            {isPlaying ? '运行中' : '已暂停'}
          </span>
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex space-x-2">
        {/* 播放/暂停按钮 */}
        <button
          onClick={toggleGameState}
          className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
            isPlaying
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
          title={isPlaying ? '暂停游戏' : '开始游戏'}
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        {/* 重置按钮 */}
        <button
          onClick={resetGame}
          className="flex items-center justify-center w-10 h-10 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
          title="重置游戏"
        >
          <RotateCcw size={20} />
        </button>

        {/* 设置按钮 */}
        <button
          className="flex items-center justify-center w-10 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          title="游戏设置"
        >
          <Settings size={20} />
        </button>
      </div>
    </div>
  )
}