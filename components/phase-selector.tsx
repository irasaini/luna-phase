'use client'

import { cn } from '@/lib/utils'

const phases = [
  {
    id: 'menstrual',
    name: 'Menstrual',
    days: 'Days 1-5',
    description: 'Rest & restore',
    color: 'bg-rose-100 border-rose-300 text-rose-900',
    activeColor: 'bg-rose-500 border-rose-600 text-white',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
  },
  {
    id: 'follicular',
    name: 'Follicular',
    days: 'Days 6-14',
    description: 'Rising energy',
    color: 'bg-emerald-100 border-emerald-300 text-emerald-900',
    activeColor: 'bg-emerald-500 border-emerald-600 text-white',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    id: 'ovulatory',
    name: 'Ovulatory',
    days: 'Days 15-17',
    description: 'Peak energy',
    color: 'bg-amber-100 border-amber-300 text-amber-900',
    activeColor: 'bg-amber-500 border-amber-600 text-white',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    id: 'luteal',
    name: 'Luteal',
    days: 'Days 18-28',
    description: 'Winding down',
    color: 'bg-indigo-100 border-indigo-300 text-indigo-900',
    activeColor: 'bg-indigo-500 border-indigo-600 text-white',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
  },
]

interface PhaseSelectorProps {
  selectedPhase: string | null
  onSelectPhase: (phase: string) => void
}

export function PhaseSelector({ selectedPhase, onSelectPhase }: PhaseSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {phases.map((phase) => (
        <button
          key={phase.id}
          onClick={() => onSelectPhase(phase.id)}
          className={cn(
            'relative p-4 md:p-5 rounded-xl border-2 transition-all duration-300',
            'hover:scale-[1.02] hover:shadow-lg',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
            selectedPhase === phase.id ? phase.activeColor : phase.color
          )}
        >
          <div className="flex flex-col items-center gap-2 text-center">
            {phase.icon}
            <div>
              <p className="font-semibold text-sm md:text-base">{phase.name}</p>
              <p className="text-xs opacity-80">{phase.days}</p>
              <p className="text-xs mt-1 opacity-70">{phase.description}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
