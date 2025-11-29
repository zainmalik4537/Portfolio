// components/About.jsx
'use client'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-8">
            About Me
          </h2>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            {/* ADD YOUR BIO HERE - Example below */}
            I'm a passionate Computer Science and Engineering student with a strong foundation 
            in software development and problem-solving. I love exploring new technologies, 
            particularly in the fields of AI and machine learning. My curiosity drives me to 
            continuously learn and adapt to emerging trends in technology.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { title: 'Curiosity', desc: 'Always eager to learn new technologies and methodologies' },
              { title: 'Teamwork', desc: 'Collaborative approach to problem-solving and project development' },
              { title: 'Adaptability', desc: 'Quick to adapt to new environments and challenges' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="p-6 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-md"
              >
                <h3 className="text-xl font-semibold text-primary dark:text-blue-300 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <a
            href="/resume.pdf" // Same resume file
            download
            className="inline-block bg-primary hover:bg-secondary text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}