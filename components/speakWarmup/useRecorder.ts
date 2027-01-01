'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

/* Records the person's own answer so they can hear it back. Kept in memory only, gone when they
   move on or close the page. Played through Web Audio, not an <audio> tag: the site's security
   policy (media-src in next.config.js) does not allow blob: addresses. */

const MAX_MS = 240_000

export type RecorderState = 'idle' | 'starting' | 'recording'

export function useRecorder() {
  const [supported, setSupported] = useState(false)
  const [state, setState] = useState<RecorderState>('idle')
  const [clip, setClip] = useState<Blob | null>(null)
  const [playing, setPlaying] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const media = useRef<{ rec?: MediaRecorder; stream?: MediaStream; timer?: number; run: number }>({
    run: 0,
  })
  const audio = useRef<{ ctx: AudioContext; node: AudioBufferSourceNode } | null>(null)

  useEffect(() => {
    setSupported(
      typeof MediaRecorder !== 'undefined' &&
        Boolean(navigator.mediaDevices?.getUserMedia) &&
        'AudioContext' in window
    )
  }, [])

  const release = useCallback(() => {
    window.clearTimeout(media.current.timer)
    media.current.stream?.getTracks().forEach((t) => t.stop())
    media.current.stream = undefined
    media.current.rec = undefined
  }, [])

  const stopPlaying = useCallback(() => {
    const a = audio.current
    audio.current = null
    setPlaying(false)
    if (!a) return
    a.node.onended = null
    a.ctx.close().catch(() => undefined)
  }, [])

  const stop = useCallback(() => {
    media.current.run++ // a permission answer that comes later is ignored
    const r = media.current.rec
    if (r && r.state !== 'inactive') r.stop()
    else release()
    setState('idle')
  }, [release])

  const start = useCallback(async () => {
    stopPlaying()
    setClip(null)
    setProblem(null)
    setState('starting')
    const run = ++media.current.run
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (run !== media.current.run) {
        stream.getTracks().forEach((t) => t.stop())
        return
      }
      const parts: Blob[] = []
      const rec = new MediaRecorder(stream)
      media.current.stream = stream
      media.current.rec = rec
      rec.ondataavailable = (e) => {
        if (e.data.size) parts.push(e.data)
      }
      rec.onstop = () => {
        release()
        setState('idle')
        if (parts.length) setClip(new Blob(parts, { type: rec.mimeType }))
      }
      rec.start()
      media.current.timer = window.setTimeout(() => stop(), MAX_MS)
      setState('recording')
    } catch {
      if (run !== media.current.run) return
      release()
      setState('idle')
      setProblem('Recording did not start. Your browser may be blocking the microphone.')
    }
  }, [release, stop, stopPlaying])

  const play = useCallback(async () => {
    if (!clip) return
    if (audio.current) return stopPlaying()
    setProblem(null)
    try {
      const ctx = new AudioContext()
      const node = ctx.createBufferSource()
      audio.current = { ctx, node }
      setPlaying(true)
      const data = await ctx.decodeAudioData(await clip.arrayBuffer())
      if (audio.current?.node !== node) return
      node.buffer = data
      node.connect(ctx.destination)
      node.onended = stopPlaying
      await ctx.resume()
      node.start()
    } catch {
      stopPlaying()
      setProblem('This browser could not play the recording.')
    }
  }, [clip, stopPlaying])

  /** Throw the recording away */
  const clear = useCallback(() => {
    media.current.run++
    const r = media.current.rec
    if (r && r.state !== 'inactive') {
      r.ondataavailable = null
      r.onstop = null
      r.stop()
    }
    release()
    stopPlaying()
    setState('idle')
    setClip(null)
    setProblem(null)
  }, [release, stopPlaying])

  useEffect(() => clear, [clear])

  return { supported, state, clip, playing, problem, start, stop, play, clear }
}
