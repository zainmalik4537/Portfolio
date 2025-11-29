// components/Skills.jsx
'use client'
import { motion } from 'framer-motion'

const skills = [
  { name: "Problem Solving", percent: 90 },
  { name: "HTML, CSS, JavaScript", percent: 80 },
  { name: "Java", percent: 75 },
  { name: "React.js", percent: 65 },
  { name: "Node.js", percent: 60 },
  { name: "AngularJS", percent: 50 },
  { name: "SQL, MySQL", percent: 70 },
  { name: "MongoDB", percent: 55 },
  { name: "Exploring AI & ML", percent: 45 }
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-12 text-center">
            Skills & Expertise
          </h2>

          <div className="space-y-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-lg font-semibold text-gray-800 dark:text-white">
                    {skill.name}
                  </span>
                  <span className="text-primary dark:text-blue-300 font-bold">
                    {skill.percent}%
                  </span>
                </div>
                
                <div className="skill-bar">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percent}%` }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="skill-progress"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}