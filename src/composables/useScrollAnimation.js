import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollAnimation() {
  const observer = ref(null)

  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll')

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    observer.value = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, observerOptions)

    elements.forEach(element => {
      observer.value.observe(element)
    })
  }

  const cleanup = () => {
    if (observer.value) {
      observer.value.disconnect()
    }
  }

  onMounted(() => {
    // Small delay to ensure DOM is ready
    setTimeout(animateOnScroll, 100)
  })

  onUnmounted(cleanup)

  return {
    animateOnScroll,
    cleanup
  }
}
