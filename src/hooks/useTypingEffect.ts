'use client'

import { useState, useEffect } from 'react'

export function useTypingEffect(
  phrases: string[],
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseMs = 2200
) {
  const [displayed, setDisplayed] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[phraseIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayed.length < current.length) {
            setDisplayed(current.slice(0, displayed.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), pauseMs)
          }
        } else {
          if (displayed.length > 0) {
            setDisplayed(current.slice(0, displayed.length - 1))
          } else {
            setIsDeleting(false)
            setPhraseIndex((i) => (i + 1) % phrases.length)
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs])

  return displayed
}
