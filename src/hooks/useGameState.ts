import { useCallback } from 'react'
import { useGameStore } from '@/store'

/**
 * 游戏状态管理Hook
 * 提供游戏状态控制功能
 */
export const useGameState = () => {
  const {
    isPlaying,
    score,
    level,
    startGame,
    pauseGame,
    resetGame,
    updateScore
  } = useGameStore()

  /**
   * 开始游戏
   */
  const handleStartGame = useCallback(() => {
    startGame()
  }, [startGame])

  /**
   * 暂停游戏
   */
  const handlePauseGame = useCallback(() => {
    pauseGame()
  }, [pauseGame])

  /**
   * 重置游戏
   */
  const handleResetGame = useCallback(() => {
    resetGame()
  }, [resetGame])

  /**
   * 更新分数
   */
  const handleUpdateScore = useCallback((newScore: number) => {
    updateScore(newScore)
  }, [updateScore])

  /**
   * 增加分数
   */
  const addScore = useCallback((points: number) => {
    updateScore(score + points)
  }, [score, updateScore])

  /**
   * 切换游戏状态（播放/暂停）
   */
  const toggleGameState = useCallback(() => {
    if (isPlaying) {
      pauseGame()
    } else {
      startGame()
    }
  }, [isPlaying, startGame, pauseGame])

  return {
    // 状态
    isPlaying,
    score,
    level,
    
    // 方法
    startGame: handleStartGame,
    pauseGame: handlePauseGame,
    resetGame: handleResetGame,
    updateScore: handleUpdateScore,
    addScore,
    toggleGameState
  }
}