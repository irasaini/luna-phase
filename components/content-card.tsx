'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'
import { RefreshCw, Utensils, Dumbbell } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

interface ContentCardProps {
  type: 'meal' | 'workout'
  phase: string
  content: string
  isLoading: boolean
  onRegenerate: () => void
}

export function ContentCard({ type, phase, content, isLoading, onRegenerate }: ContentCardProps) {
  const isMeal = type === 'meal'
  
  return (
    <Card className="h-full flex flex-col bg-card/80 backdrop-blur-sm border-border/50 shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-lg ${isMeal ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
              {isMeal ? <Utensils className="w-5 h-5" /> : <Dumbbell className="w-5 h-5" />}
            </div>
            <div>
              <CardTitle className="text-lg font-serif">{isMeal ? 'Meal Recipe' : 'Workout Plan'}</CardTitle>
              <p className="text-xs text-muted-foreground capitalize">Optimized for {phase} phase</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onRegenerate}
            disabled={isLoading}
            className="gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Regenerate</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        {isLoading && !content ? (
          <div className="flex flex-col items-center justify-center h-48 gap-3">
            <Spinner className="w-8 h-8 text-primary" />
            <p className="text-sm text-muted-foreground">Generating your personalized {isMeal ? 'recipe' : 'workout'}...</p>
          </div>
        ) : content ? (
          <div className="prose prose-sm max-w-none prose-headings:font-serif prose-headings:text-foreground prose-p:text-foreground/80 prose-li:text-foreground/80 prose-strong:text-foreground">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
            <div className={`p-4 rounded-full ${isMeal ? 'bg-amber-50' : 'bg-emerald-50'} mb-3`}>
              {isMeal ? <Utensils className="w-8 h-8 text-amber-300" /> : <Dumbbell className="w-8 h-8 text-emerald-300" />}
            </div>
            <p className="text-sm">Select a phase above to generate</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
