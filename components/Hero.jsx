// components/Hero.jsx
'use client'
import { motion } from 'framer-motion'
import TypingText from './TypingText'

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6 py-20 text-center">
        {/* Profile Image - Circular, auto-adjusts */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="mb-8"
        >
          <img
            src="/profile.jpg" // ADD YOUR IMAGE AS public/profile.jpg
            alt="Mohammed Ashraf - Profile Photo"
            className="w-48 h-48 rounded-full mx-auto border-4 border-white dark:border-gray-700 shadow-lg object-cover float-animation"
            // Image will automatically be circular due to rounded-full
            // Make sure your image is square for perfect circle, or it will auto-crop to center
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="heading-1 text-shadow mb-4"
        >
          Mohammed Ashraf
        </motion.h1>

        {/* Animated Profession Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 h-8"
        >
          <TypingText 
            items={['CSE Student', 'Aspiring Software Developer', 'AI Explorer','JAVA Enthusiast']}
            speed={100}
            loop={true}
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="/resume.pdf" // ADD YOUR RESUME AS public/resume.pdf
            download
            className="btn-primary pulse-cta"
          >
            Download Resume
          </a>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline"
          >
            Contact Me
          </button>
        </motion.div>
      </div>
    </section>
  )
}