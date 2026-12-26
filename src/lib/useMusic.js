import { useCallback, useEffect, useRef, useState } from 'react'

const SONGS = {
  1: { bpm: 72, type: 'triangle', duration: 1.6, volume: 0.5, pattern: [0, 1, 2, 3, 2, 1, 2, 1] },
  2: { bpm: 48, type: 'sine', duration: 3.2, volume: 0.45, pattern: [0, -1, 2, -1, 3, -1, 1, -1] },
  3: { bpm: 96, type: 'triangle', duration: 0.7, volume: 0.55, pattern: [0, -1, 1, 2, -1, 3, 2, -1] },
}

const CHORDS = [
  [0, 4, 7, 12],
  [-3, 0, 4, 9],
  [-7, -3, 0, 5],
  [-5, -1, 2, 7],
]

// Petites mélodies synthétisées par la page : aucun fichier audio, aucun droit d'auteur.
export function useMusic() {
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  const timer = useRef(null)

  const stop = useCallback(() => {
    window.clearInterval(timer.current)
    timer.current = null
    setPlaying(false)
  }, [])

  const start = useCallback((track) => {
    window.clearInterval(timer.current)
    const song = SONGS[track]
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!song || !AudioContextClass) {
      setPlaying(false)
      return
    }
    if (!audio.current) {
      const context = new AudioContextClass()
      const output = context.createGain()
      output.gain.value = 0.22
      output.connect(context.destination)
      audio.current = { context, output }
    }
    const { context, output } = audio.current
    void context.resume()

    const playTone = (note, duration, type, volume) => {
      const time = context.currentTime + 0.05
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = type
      oscillator.frequency.value = 261.63 * 2 ** (note / 12)
      gain.gain.setValueAtTime(0.0001, time)
      gain.gain.exponentialRampToValueAtTime(volume, time + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration)
      oscillator.connect(gain)
      gain.connect(output)
      oscillator.start(time)
      oscillator.stop(time + duration + 0.05)
    }

    let position = 0
    timer.current = window.setInterval(() => {
      const chord = CHORDS[Math.floor(position / song.pattern.length) % CHORDS.length]
      const index = position % song.pattern.length
      if (index === 0) playTone(chord[0] - 12, song.duration * 2, 'sine', 0.5)
      if (song.pattern[index] >= 0) playTone(chord[song.pattern[index]], song.duration, song.type, song.volume * 0.6)
      position += 1
    }, 30000 / song.bpm)
    setPlaying(true)
  }, [])

  useEffect(
    () => () => {
      window.clearInterval(timer.current)
      audio.current?.context.close()
      audio.current = null
    },
    [],
  )

  return { playing, start, stop }
}
