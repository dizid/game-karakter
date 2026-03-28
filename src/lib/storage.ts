import type { LevelProgress, SaveData, Settings } from '../types/game'

const STORAGE_KEY = 'neon-grid-save'

function getDefaultSettings(): Settings {
  return {
    animationSpeed: 'normal',
    reducedMotion: false,
    soundEnabled: true,
  }
}

function getDefaultSaveData(): SaveData {
  return {
    version: 1,
    levelProgress: {},
    settings: getDefaultSettings(),
  }
}

export function loadSaveData(): SaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultSaveData()
    const data = JSON.parse(raw) as SaveData
    if (!data || data.version !== 1) return getDefaultSaveData()
    return data
  } catch {
    return getDefaultSaveData()
  }
}

function save(data: SaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // localStorage full or unavailable
  }
}

export function saveLevelProgress(levelId: number, progress: LevelProgress): void {
  const data = loadSaveData()
  const existing = data.levelProgress[levelId]
  // Keep best scores
  if (existing) {
    data.levelProgress[levelId] = {
      completed: true,
      bestStars: Math.max(existing.bestStars, progress.bestStars),
      bestMoves: existing.bestMoves > 0 ? Math.min(existing.bestMoves, progress.bestMoves) : progress.bestMoves,
    }
  } else {
    data.levelProgress[levelId] = progress
  }
  save(data)
}

export function loadSettings(): Settings {
  return loadSaveData().settings
}

export function saveSettings(settings: Settings): void {
  const data = loadSaveData()
  data.settings = settings
  save(data)
}
