import { useEffect, useRef } from 'react'

function useScrollReveal() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const getRevealElements = (root) => {
      const elements = []
      if (root.matches?.('[data-reveal]')) elements.push(root)
      elements.push(...(root.querySelectorAll?.('[data-reveal]') ?? []))
      return elements
    }

    if (!('IntersectionObserver' in window)) {
      getRevealElements(section).forEach((element) => element.setAttribute('data-visible', 'true'))
      return undefined
    }

    const observedElements = new WeakSet()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18, rootMargin: '0px 0px -35px 0px' },
    )

    const observeElements = (root) => {
      getRevealElements(root).forEach((element) => {
        if (observedElements.has(element)) return
        observedElements.add(element)
        observer.observe(element)
      })
    }

    observeElements(section)
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach(({ addedNodes }) => {
        addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) observeElements(node)
        })
      })
    })
    mutationObserver.observe(section, { childList: true, subtree: true })

    return () => {
      mutationObserver.disconnect()
      observer.disconnect()
    }
  }, [])

  return sectionRef
}

export default useScrollReveal
