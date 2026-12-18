import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiArrowUpRight, FiExternalLink } from 'react-icons/fi'

const ExperienceCard = ({ experience, delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 })

  return (
    <motion.article
      ref={ref}
      className="experience-card glass-card"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ borderColor: 'rgba(255, 255, 255, 0.12)', y: -2 }}
    >
      <div className="exp-header">
        <div className="exp-identity">
          <div className="exp-logo-wrap">
            <img
              src={experience.logo}
              alt={`${experience.company} logo`}
              className="exp-logo"
              loading="lazy"
            />
          </div>

          <div className="exp-title-group">
            <h3 className="exp-role">{experience.role}</h3>
            <div className="exp-company-row">
              <a
                href={experience.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="exp-company-link"
              >
                <span>{experience.company}</span>
                <FiArrowUpRight className="exp-link-icon" aria-hidden="true" />
              </a>
              <span className="exp-sep" aria-hidden="true">·</span>
              <span className="exp-type">{experience.employmentType}</span>
            </div>
          </div>
        </div>

        <div className="exp-meta">
          <span className="exp-duration">{experience.duration}</span>
        </div>
      </div>

      <ul className="exp-contributions">
        {experience.contributions.map((point) => (
          <li key={point} className="exp-contribution-item">
            {point}
          </li>
        ))}
      </ul>

      <div className="exp-footer">
        <div className="exp-tech" aria-label="Technologies used">
          {experience.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        {experience.offerLetterUrl && (
          <a
            href={experience.offerLetterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="exp-offer-btn"
          >
            <FiExternalLink aria-hidden="true" /> View Offer Letter
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default ExperienceCard
