import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)
app.directive('focus', {
  mounted(el, binding) {
    if (binding.value) {
      el.focus()
    }
  },
  updated(el, binding) {
    if (binding.value) {
      el.focus()
    }
  },
})
// app.directive('focus',{
//   mounted(el){
//     el.focus()
//   }
// })
app.directive('loading', {
  mounted(el, binding) {
    if (binding.value) {
      createLoading(el, binding.value)
    }
  },
  updated(el, binding) {
    if (binding.value !== binding.oldValue) {
      createLoading(el, binding.value)
    }
  },
})
function createLoading(el, state) {
  let mask = el.querySelector('.v-loading-mask')

  if (state) {
    if (!mask) {
      mask = document.createElement('div')
      mask.className = 'v-loading-mask'
      mask.innerHTML = '<span class="spinner">⏳</span>'
      el.appendChild(mask)
    }
    el.style.position = 'relative'
    mask.style.display = 'flex'
  } else {
    if (mask) {
      mask.style.display = 'none'
    }
  }
}
app.directive('click-outside', {
  mounted(el, binding) {
    el._handler = (e) => {
      if (!el.contains(e.target)) {
        binding.value(e)
      }
    }
    document.addEventListener('click', el._handler)
  },
  unmounted(el) {
    document.removeEventListener('click', el._handler)
  },
})
app.use(createPinia())
app.use(router)

app.mount('#app')
