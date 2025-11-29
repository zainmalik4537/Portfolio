// components/ProjectCard.jsx
'use client'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-600 transition-all duration-300"
    >
      {/* Project Image - Auto-adjusts to card width, maintains aspect ratio */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image || "/projects/default.jpg"} // Fallback image
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          // Image will auto-fit the container, maintain aspect ratio
          // Make sure your images are landscape for best results
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
          {project.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {project.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-3 py-1 bg-primary bg-opacity-10 text-primary dark:text-blue-300 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-300 transition-colors"
            >
              <FiExternalLink size={18} />
              <span>Live Demo</span>
            </a>
          )}
          
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-300 transition-colors"
          >
            <FiGithub size={18} />
            <span>Code</span>
          </a>
        </div>
      </div>
    </motion.div>
  )
}