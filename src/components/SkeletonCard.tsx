'use client'

export function SkeletonCard() {
  return (
    <div className="bg-bg-raised border border-border-default rounded-lg p-4 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-bg-hover skeleton" />
        <div className="flex-1">
          <div className="h-4 w-24 bg-bg-hover rounded skeleton mb-1" />
          <div className="h-3 w-16 bg-bg-hover rounded skeleton" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full bg-bg-hover rounded skeleton" />
        <div className="h-3 w-3/4 bg-bg-hover rounded skeleton" />
        <div className="h-3 w-1/2 bg-bg-hover rounded skeleton" />
      </div>
      <div className="mt-4 flex gap-2">
        <div className="h-6 w-16 bg-bg-hover rounded-full skeleton" />
        <div className="h-6 w-20 bg-bg-hover rounded-full skeleton" />
      </div>
    </div>
  )
}