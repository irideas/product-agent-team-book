import DefaultTheme from 'vitepress/theme-without-fonts'
import BookLayout from './BookLayout.vue'
import './reading.css'
import './desktop.css'
import './skill-files.css'

export default { extends: DefaultTheme, Layout: BookLayout }
