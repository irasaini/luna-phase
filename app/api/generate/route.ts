import { streamText } from 'ai'
import { createGroq } from '@ai-sdk/groq'

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(req: Request) {
  const { phase, type } = await req.json()

  const phaseInfo: Record<string, { description: string; focus: string }> = {
    menstrual: {
      description: 'During menstruation, energy is typically lower and the body benefits from rest and gentle movement.',
      focus: 'Iron-rich foods, warming meals, anti-inflammatory ingredients, gentle restorative exercises'
    },
    follicular: {
      description: 'The follicular phase brings rising energy and estrogen. The body is primed for new activities and fresh foods.',
      focus: 'Light, fresh foods, fermented foods, lean proteins, high-intensity workouts and trying new activities'
    },
    ovulatory: {
      description: 'Peak energy and social time. The body can handle more intense activities and raw foods.',
      focus: 'Raw vegetables, light grains, anti-inflammatory foods, high-intensity group workouts'
    },
    luteal: {
      description: 'Energy begins to decrease. The body craves comfort and stability, with increased appetite.',
      focus: 'Complex carbs, magnesium-rich foods, fiber, moderate steady-state cardio and strength training'
    }
  }

  const info = phaseInfo[phase] || phaseInfo.luteal

  const systemPrompt = type === 'meal' 
    ? `You are a nutrition expert specializing in cycle-syncing. Generate a detailed, delicious meal recipe optimized for the ${phase} phase of the menstrual cycle.

${info.description}

Focus on: ${info.focus}

Provide:
1. A creative recipe name
2. Brief explanation of why this meal is perfect for this phase (2-3 sentences)
3. Ingredients list with measurements
4. Step-by-step cooking instructions
5. Nutrition highlights relevant to this cycle phase

Keep the recipe practical and achievable in 30-45 minutes. Make it flavorful and satisfying.`
    : `You are a fitness expert specializing in cycle-syncing workouts. Generate a detailed workout routine optimized for the ${phase} phase of the menstrual cycle.

${info.description}

Focus on: ${info.focus}

Provide:
1. A motivating workout name
2. Brief explanation of why this workout style suits this phase (2-3 sentences)
3. Duration and intensity level
4. Warm-up (5 minutes)
5. Main workout with exercises, sets, reps, and rest periods
6. Cool-down (5 minutes)
7. Modifications for different fitness levels

Keep it realistic for a home or gym setting.`

  const result = streamText({
    model: groq('llama-3.3-70b-versatile'),
    system: systemPrompt,
    prompt: `Generate a ${type === 'meal' ? 'meal recipe' : 'workout'} for the ${phase} phase.`,
  })

  return result.toTextStreamResponse()
}
