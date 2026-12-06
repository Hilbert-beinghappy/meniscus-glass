import '../css/glass.css'

// What the package does to a page: nothing on import; its filters once something is made glass.
const filters = () => document.querySelectorAll('filter').length
const imported = filters()
const { attachGlass } = await import('../src/index.js')
const element = document.getElementById('glass')!
const glass = attachGlass(element, { lens: 'pane' })
const attached = filters()
while (element.dataset.refracting !== 'true') await new Promise(requestAnimationFrame)
glass.dispose()
Object.assign(window, {
  counts: {
    imported,
    attached,
    disposed: filters(),
    refractAfterDispose: element.style.getPropertyValue('--refract'),
  },
})
document.documentElement.dataset.ready = 'true'
