import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub, FiX, FiCheck, FiSlash } from 'react-icons/fi'

const ProjectDetailsModal = ({ project, onClose }) => {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus()
    }, 30)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="project-modal glass-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-desc"
            style={{
              '--card-accent': project.accent,
              '--card-accent-border': project.accentBorder,
            }}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal-header">
              <div className="project-modal-meta">
                <span className="project-num">{project.num}</span>
                <span className="project-type">{project.category}</span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="project-modal-close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <FiX />
              </button>
            </div>

            <div className="project-modal-body">
              <h3 id="project-modal-title" className="project-modal-title">
                {project.title}
              </h3>

              <p id="project-modal-desc" className="project-modal-description">
                {project.fullDescription}
              </p>

              <div className="project-modal-section">
                <h4 className="project-modal-label">Key Features &amp; Modules</h4>
                <ul className="project-modal-features">
                  {project.features.map((feature) => (
                    <li key={feature} className="project-modal-feature">
                      <FiCheck className="feature-check" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-modal-section">
                <h4 className="project-modal-label">Technology Stack</h4>
                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="project-modal-footer">
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-link--primary"
                >
                  <FiExternalLink aria-hidden="true" /> Live Demo
                </a>
              ) : (
                <span className="project-link project-link--unavailable" aria-disabled="true">
                  <FiSlash aria-hidden="true" /> Demo Unavailable
                </span>
              )}

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link project-link--outline"
              >
                <FiGithub aria-hidden="true" /> GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default ProjectDetailsModal
