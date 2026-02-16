'use client'

import { useState, useEffect } from 'react'
import { Mic, Square } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RecordingButtonProps {
  onRecordingComplete: (duration: number) => void
  onTranscriptionReady: (text: string) => void
  isAnalyzing: boolean
}

export function RecordingButton({ 
  onRecordingComplete, 
  onTranscriptionReady,
  isAnalyzing 
}: RecordingButtonProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [time, setTime] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording) {
      interval = setInterval(() => {
        setTime(prev => {
          if (prev >= 60) {
            stopRecording()
            return 60
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording])

  const startRecording = () => {
    setIsRecording(true)
    setTime(0)
  }

  const stopRecording = () => {
    setIsRecording(false)
    onRecordingComplete(time)
    setTimeout(() => {
      onTranscriptionReady(`Yesterday I worked on refactoring the authentication service and fixed three critical bugs in the payment processing module. Today I'm planning to implement the new caching layer for the API endpoints. I'm currently blocked by the missing AWS credentials for the staging environment.`)
    }, 1500)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isAnalyzing}
        className={cn(
          'relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-150',
          isRecording 
            ? 'bg-color-error hover:bg-red-600 animate-pulse' 
            : 'bg-accent hover:bg-accent-hover',
          isAnalyzing && 'opacity-50 cursor-not-allowed'
        )}
      >
        {isRecording ? (
          <Square size={24} className="text-white" fill="currentColor" />
        ) : (
          <Mic size={24} className="text-bg-base" />
        )}
      </button>
      
      <div className="text-center">
        {isRecording ? (
          <span className="text-color-error font-mono font-bold">
            {String(Math.floor(time / 60)).padStart(2, '0')}:{String(time % 60).padStart(2, '0')} / 1:00
          </span>
        ) : isAnalyzing ? (
          <span className="text-text-secondary text-sm">Analyzing...</span>
        ) : (
          <span className="text-text-secondary text-sm">Click to record (60s max)</span>
        )}
      </div>
    </div>
  )
}