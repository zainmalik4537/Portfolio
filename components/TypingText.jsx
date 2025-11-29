// components/TypingText.jsx
'use client'
import { useState, useEffect } from 'react'

export default function TypingText({ items, speed = 100, loop = true }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentItem = items[currentIndex]
      
      if (!isDeleting) {
        // Typing
        if (currentText.length < currentItem.length) {
          setCurrentText(currentItem.substring(0, currentText.length + 1))
        } else {
          // Start deleting after pause
          setTimeout(() => setIsDeleting(true), 1000)
        }
      } else {
        // Deleting
        if (currentText.length > 0) {
          setCurrentText(currentItem.substring(0, currentText.length - 1))
        } else {
          setIsDeleting(false)
          // Move to next item or loop
          if (loop || currentIndex < items.length - 1) {
            setCurrentIndex((currentIndex + 1) % items.length)
          }
        }
      }
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentIndex, items, speed, loop])

  return (
    <span>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}