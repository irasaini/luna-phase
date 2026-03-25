'use client'

import { useState, useCallback } from 'react'
import { PhaseSelector } from '@/components/phase-selector'
import { ContentCard } from '@/components/content-card'
import { Button } from '@/components/ui/button'
import { Sparkles } from 'lucide-react'

export default function Home() {
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null)
  const [mealContent, setMealContent] = useState('')
  const [workoutContent, setWorkoutContent] = useState('')
  const [mealLoading, setMealLoading] = useState(false)
  const [workoutLoading, setWorkoutLoading] = useState(false)

  const generateContent = useCallback(async (phase: string, type: 'meal' | 'workout') => {
    const setContent = type === 'meal' ? setMealContent : setWorkoutContent
    const setLoading = type === 'meal' ? setMealLoading : setWorkoutLoading

    setLoading(true)
    setContent('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phase, type }),
      })

      if (!response.ok) throw new Error('Failed to generate content')

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader available')

      const decoder = new TextDecoder()
      let result = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        result += decoder.decode(value, { stream: true })
        setContent(result)
      }
    } catch (error) {
      console.error('Error generating content:', error)
      setContent('Failed to generate content. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const handlePhaseSelect = (phase: string) => {
    setSelectedPhase(phase)
    setMealContent('')
    setWorkoutContent('')
  }

  const handleGenerate = () => {
    if (!selectedPhase) return
    generateContent(selectedPhase, 'meal')
    generateContent(selectedPhase, 'workout')
  }

  const handleRegenerateMeal = () => {
    if (!selectedPhase) return
    generateContent(selectedPhase, 'meal')
  }

  const handleRegenerateWorkout = () => {
    if (!selectedPhase) return
    generateContent(selectedPhase, 'workout')
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-amber-400 flex items-center justify-center">
                <span className="text-white text-sm font-bold">CS</span>
              </div>
              <h1 className="text-xl font-serif font-semibold text-foreground">Cycle Sync</h1>
            </div>
            <p className="text-sm text-muted-foreground hidden sm:block">Wellness for every phase</p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-10 md:py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-4 text-balance">
            Nourish Your Body Through Every Phase
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto text-pretty">
            Get personalized meal recipes and workout plans tailored to your menstrual cycle. 
            Work with your body, not against it.
          </p>
        </div>
      </section>

      {/* Phase Selector Section */}
      <section className="px-4 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-1">Select Your Current Phase</h3>
            <p className="text-sm text-muted-foreground">Choose where you are in your cycle</p>
          </div>
          
          <PhaseSelector 
            selectedPhase={selectedPhase} 
            onSelectPhase={handlePhaseSelect} 
          />

          {selectedPhase && (
            <div className="flex justify-center mt-6">
              <Button
                onClick={handleGenerate}
                size="lg"
                className="gap-2 px-8"
                disabled={mealLoading || workoutLoading}
              >
                <Sparkles className="w-5 h-5" />
                Generate My Plan
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Results Section */}
      {selectedPhase && (
        <section className="px-4 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <ContentCard
                type="meal"
                phase={selectedPhase}
                content={mealContent}
                isLoading={mealLoading}
                onRegenerate={handleRegenerateMeal}
              />
              <ContentCard
                type="workout"
                phase={selectedPhase}
                content={workoutContent}
                isLoading={workoutLoading}
                onRegenerate={handleRegenerateWorkout}
              />
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border/50 py-6 px-4 mt-auto">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            Cycle Sync helps you align your nutrition and fitness with your natural rhythm.
          </p>
        </div>
      </footer>
    </main>
  )
}
