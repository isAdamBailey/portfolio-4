import { h } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import RotatingHero from '../../components/RotatingHero.vue'
import AppsPanel from '../../components/AppsPanel.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: {
    setup() {
      const { frontmatter } = useData()

      return () => {
        const hero = frontmatter.value.hero
        const apps = frontmatter.value.apps
        const slots = {}

        if (hero?.phrases?.length) {
          slots['home-hero-info'] = () => h(RotatingHero, { name: hero.name, phrases: hero.phrases })
        }

        // The apps panel sits in the hero's image spot, to the right of the name
        if (apps?.length) {
          slots['home-hero-image'] = () => h(AppsPanel, { apps })
        }

        return h(DefaultTheme.Layout, null, slots)
      }
    }
  }
}
