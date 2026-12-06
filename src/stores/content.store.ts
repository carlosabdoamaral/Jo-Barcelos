import { reactive, readonly } from 'vue'
import site from '../../content/site.json'
import type { SiteContent } from '../types/content'

// Importação estática: o texto entra no HTML pré-renderizado.
const state = reactive<{ site: SiteContent }>({ site: site as SiteContent })

export const contentStore = {
  state: readonly(state),
  get site(): SiteContent {
    return state.site as SiteContent
  },
}
