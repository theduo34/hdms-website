import {
  partnershipPillars,
  ptaFacts,
  involvementWays,
  servicePhilosophyQuote,
  communityInitiatives,
  culturalEvents,
} from '@/features/community/community'

export function useParents() {
  return {
    pillars: partnershipPillars,
    pta: ptaFacts,
    involvement: involvementWays,
  }
}

export function useService() {
  return {
    quote: servicePhilosophyQuote,
    initiatives: communityInitiatives,
    cultural: culturalEvents,
  }
}
