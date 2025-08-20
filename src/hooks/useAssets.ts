import { useCallback, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'

/**
 * 资源加载状态接口
 */
interface LoadingState {
  isLoading: boolean
  progress: number
  error: string | null
}

/**
 * 资源加载Hook
 * 提供3D模型、纹理、音频等资源的加载功能
 */
export const useAssets = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: false,
    progress: 0,
    error: null
  })

  /**
   * 加载GLTF/GLB模型
   */
  const loadModel = useCallback(async (url: string): Promise<THREE.Group> => {
    setLoadingState({ isLoading: true, progress: 0, error: null })
    
    try {
      const loader = new GLTFLoader()
      
      return new Promise((resolve, reject) => {
        loader.load(
          url,
          (gltf) => {
            setLoadingState({ isLoading: false, progress: 100, error: null })
            resolve(gltf.scene)
          },
          (progress) => {
            const percent = (progress.loaded / progress.total) * 100
            setLoadingState(prev => ({ ...prev, progress: percent }))
          },
          (error) => {
            setLoadingState({ isLoading: false, progress: 0, error: error.message })
            reject(error)
          }
        )
      })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setLoadingState({ isLoading: false, progress: 0, error: errorMessage })
      throw error
    }
  }, [])

  /**
   * 加载FBX模型
   */
  const loadFBXModel = useCallback(async (url: string): Promise<THREE.Group> => {
    setLoadingState({ isLoading: true, progress: 0, error: null })
    
    try {
      const loader = new FBXLoader()
      
      return new Promise((resolve, reject) => {
        loader.load(
          url,
          (fbx) => {
            setLoadingState({ isLoading: false, progress: 100, error: null })
            resolve(fbx)
          },
          (progress) => {
            const percent = (progress.loaded / progress.total) * 100
            setLoadingState(prev => ({ ...prev, progress: percent }))
          },
          (error) => {
            setLoadingState({ isLoading: false, progress: 0, error: error.message })
            reject(error)
          }
        )
      })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setLoadingState({ isLoading: false, progress: 0, error: errorMessage })
      throw error
    }
  }, [])

  /**
   * 加载OBJ模型
   */
  const loadOBJModel = useCallback(async (url: string): Promise<THREE.Group> => {
    setLoadingState({ isLoading: true, progress: 0, error: null })
    
    try {
      const loader = new OBJLoader()
      
      return new Promise((resolve, reject) => {
        loader.load(
          url,
          (obj) => {
            setLoadingState({ isLoading: false, progress: 100, error: null })
            resolve(obj)
          },
          (progress) => {
            const percent = (progress.loaded / progress.total) * 100
            setLoadingState(prev => ({ ...prev, progress: percent }))
          },
          (error) => {
            setLoadingState({ isLoading: false, progress: 0, error: error.message })
            reject(error)
          }
        )
      })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setLoadingState({ isLoading: false, progress: 0, error: errorMessage })
      throw error
    }
  }, [])

  /**
   * 加载纹理
   */
  const loadTexture = useCallback(async (url: string): Promise<THREE.Texture> => {
    setLoadingState({ isLoading: true, progress: 0, error: null })
    
    try {
      const loader = new THREE.TextureLoader()
      
      return new Promise((resolve, reject) => {
        loader.load(
          url,
          (texture) => {
            setLoadingState({ isLoading: false, progress: 100, error: null })
            resolve(texture)
          },
          (progress) => {
            const percent = (progress.loaded / progress.total) * 100
            setLoadingState(prev => ({ ...prev, progress: percent }))
          },
          (error) => {
            setLoadingState({ isLoading: false, progress: 0, error: error.message })
            reject(error)
          }
        )
      })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setLoadingState({ isLoading: false, progress: 0, error: errorMessage })
      throw error
    }
  }, [])

  /**
   * 加载音频文件
   */
  const loadAudio = useCallback(async (url: string): Promise<HTMLAudioElement> => {
    setLoadingState({ isLoading: true, progress: 0, error: null })
    
    try {
      return new Promise((resolve, reject) => {
        const audio = new Audio(url)
        
        audio.addEventListener('canplaythrough', () => {
          setLoadingState({ isLoading: false, progress: 100, error: null })
          resolve(audio)
        })
        
        audio.addEventListener('error', (error) => {
          setLoadingState({ isLoading: false, progress: 0, error: 'Failed to load audio' })
          reject(error)
        })
        
        audio.addEventListener('progress', () => {
          if (audio.buffered.length > 0) {
            const percent = (audio.buffered.end(0) / audio.duration) * 100
            setLoadingState(prev => ({ ...prev, progress: percent }))
          }
        })
        
        audio.load()
      })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setLoadingState({ isLoading: false, progress: 0, error: errorMessage })
      throw error
    }
  }, [])

  /**
   * 预加载多个资源
   */
  const preloadAssets = useCallback(async (urls: string[]): Promise<void> => {
    setLoadingState({ isLoading: true, progress: 0, error: null })
    
    try {
      const promises = urls.map(async (url, index) => {
        const extension = url.split('.').pop()?.toLowerCase()
        
        switch (extension) {
          case 'gltf':
          case 'glb':
            return loadModel(url)
          case 'fbx':
            return loadFBXModel(url)
          case 'obj':
            return loadOBJModel(url)
          case 'jpg':
          case 'jpeg':
          case 'png':
          case 'webp':
            return loadTexture(url)
          case 'mp3':
          case 'wav':
          case 'ogg':
            return loadAudio(url)
          default:
            throw new Error(`Unsupported file type: ${extension}`)
        }
      })
      
      await Promise.all(promises)
      setLoadingState({ isLoading: false, progress: 100, error: null })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setLoadingState({ isLoading: false, progress: 0, error: errorMessage })
      throw error
    }
  }, [loadModel, loadFBXModel, loadOBJModel, loadTexture, loadAudio])

  return {
    loadingState,
    loadModel,
    loadFBXModel,
    loadOBJModel,
    loadTexture,
    loadAudio,
    preloadAssets
  }
}