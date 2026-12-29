import type { CaseStudy } from './types'
import { gareRedesign } from './gare-redesign'
import { upwardMobility } from './upward-mobility'
import { alliesForBusiness} from './allies'

// The key is the page's web address
export const caseStudies: Record<string, CaseStudy> = {
  'gare-redesign': gareRedesign,
  'data-dashboard-for-upward-mobility': upwardMobility,
  'allies-for-community-business': alliesForBusiness,
}
