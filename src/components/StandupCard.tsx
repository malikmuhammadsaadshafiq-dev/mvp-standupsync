'use client'

import { useState } from 'react'
import { Trash2, AlertCircle, CheckCircle2, Clock, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StandupCardProps {
  id: string
  userName: string
  userRole: string
  date: string
  transcription: string
  actionItems: string[]
  blockers: string[]
  status: 'completed' | 'pending' | 'escalated'
  duration: number
  onDelete: (id: string) => void
}

export function StandupCard({
  id,
  userName,
  userRole,
  date,
  transcription,
  actionItems,
  blockers,
  status,
  duration,
  onDelete
}: StandupCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => onDelete(id), 150)
  }

  return (
    <div 
      className={cn(
        'bg-bg-raised border border-border-default rounded-lg p-4 transition-all duration-150',
        isDeleting ? 'opacity-0 scale-95' : 'opacity-100 scale-100',
        status === 'escalated' && 'border-l-4 border-l-color-error'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xs">
            {userName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary leading-tight">
              {userName}
            </h3>
            <p className="text-xs text-text-tertiary">{userRole}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn(
            'text-xs px-2 py-1 rounded-full font-medium',
            status === 'completed' && 'bg-color-success/10 text-color-success',
            status === 'escalated' && 'bg-color-error/10 text-color-error',
            status === 'pending' && 'bg-color-warning/10 text-color-warning'
          )}>
            {status}
          </span>
          <button
            onClick={handleDelete}
            className="p-1.5 hover:bg-color-error/10 text-text-tertiary hover:text-color-error rounded transition-colors"
            title="Delete entry"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="mb-3">
        <p className="text-sm text-text-secondary leading-relaxed line-clamp-4">
          {transcription}
        </p>
      </div>

      <div className="flex items-center gap-4 text-xs text-text-tertiary mb-3">
        <div className="flex items-center gap-1">
          <Clock size={12} />
          <span>{duration}s</span>
        </div>
        <div className="flex items-center gap-1">
          <User size={12} />
          <span>{date}</span>
        </div>
      </div>

      {actionItems.length > 0 && (
        <div className="mb-2">
          <h4 className="text-xs font-semibold text-text-secondary mb-1 flex items-center gap-1">
            <CheckCircle2 size={12} className="text-color-success" />
            Action Items ({actionItems.length})
          </h4>
          <ul className="space-y-1">
            {actionItems.map((item, idx) => (
              <li key={idx} className="text-xs text-text-tertiary pl-4 relative before:content-['•'] before:absolute before:left-1 before:text-accent">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {blockers.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border-default">
          <h4 className="text-xs font-semibold text-color-error mb-1 flex items-center gap-1">
            <AlertCircle size={12} />
            Blockers ({blockers.length})
          </h4>
          <ul className="space-y-1">
            {blockers.map((blocker, idx) => (
              <li key={idx} className="text-xs text-color-error/80 pl-4 relative before:content-['!'] before:absolute before:left-1">
                {blocker}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}