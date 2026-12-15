import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { FiExternalLink, FiGithub, FiArrowUpRight, FiSlash } from 'react-icons/fi'
import FadeIn from './FadeIn'
import ProjectDetailsModal from './ProjectDetailsModal'
import { PROJECT_FILTERS, projectsData } from '../data/projects'
import './Projects.css'

const ProjectCard = ({ project, onOpenDetails }) => {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 110, damping: 26 })
  const springY = useSpring(mouseY, { stiffness: 110, damping: 26 })
  const rotateX = useTransform(springY, [-140, 140], [3.5, -3.5])
  const rotateY = useTransform(springX, [-140, 140], [-3.5, 3.5])

  const handleMouseMove = useCallback(
    (e) => {
      if (window.matchMedia('(pointer: coarse)').matches) return
      const rect = e.currentTarget.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left - rect.width / 2)
      mouseY.set(e.clientY - rect.top - rect.height / 2)
    },
    [mouseX, mouseY]
  )

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0)
    mouseY.set(0)
  }, [mouseX, mouseY])

  return (
    <motion.article
      layout
      className="project-card glass-card"
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        '--card-accent': project.accent,
        '--card-accent-border': project.accentBorder,
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -4, boxShadow: '0 22px 64px rgba(0, 0, 0, 0.45)' }}
    >
      <div className="project-card-inner">
        <div className="project-top">
          <span className="project-num">{project.num}</span>
        </div>

        <div className="project-title-block">
          <h3 className="project-name">{project.name}</h3>
          <p className="project-tagline">{project.tagline}</p>
        </div>

        <p className="project-description">{project.shortDescription}</p>

        <div className="project-tech">
          {project.tech.map((t) => (
            <span key={t} className="tech-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="project-links">
          <button
            type="button"
            className="project-link project-link--details"
            onClick={(e) => onOpenDetails(project, e.currentTarget)}
            aria-haspopup="dialog"
          >
            More Details <FiArrowUpRight aria-hidden="true" />
          </button>

          <div className="project-external-links">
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
        </div>
      </div>
    </motion.article>
  )
}

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const triggerRef = useRef(null)

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.filters.includes(activeFilter))

  const handleOpenDetails = useCallback((project, triggerEl) => {
    triggerRef.current = triggerEl
    setSelectedProject(project)
  }, [])

  const handleCloseDetails = useCallback(() => {
    setSelectedProject(null)
    requestAnimationFrame(() => {
      triggerRef.current?.focus()
    })
  }, [])

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <span className="section-label">02 / Projects</span>
            <h2 className="section-title">
              Things I&apos;ve <span>Built</span>
            </h2>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="projects-toolbar">
            <div className="projects-filters" role="group" aria-label="Filter projects by category">
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    className={`filter-btn ${isActive ? 'filter-btn--active' : ''}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        className="filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className="filter-btn-label">{filter}</span>
                  </button>
                )
              })}
            </div>

            <span className="projects-count" aria-live="polite">
              {String(filteredProjects.length).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
            </span>
          </div>
        </FadeIn>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenDetails={handleOpenDetails}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailsModal project={selectedProject} onClose={handleCloseDetails} />
    </section>
  )
}

export default Projects
