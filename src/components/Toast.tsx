'use client'

import { useEffect } from 'react'
import { CheckCircle, XCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <div className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg',
        type === 'success' 
          ? 'bg-bg-raised border-color-success/50 text-color-success' 
          : 'bg-bg-raised border-color-error/50 text-color-error'
      )}>
        {type === 'success' ? <CheckCircle size={16} /> : <XCircle size={16} />}
        <span className="text-sm font-medium">{message}</span>
        <button 
          onClick={onClose}
          className="ml-2 hover:opacity-70 transition-opacity"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}