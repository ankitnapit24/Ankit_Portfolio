import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import FadeIn from './FadeIn'
import { skillCategories } from '../data/skills'
import './Skills.css'

const SkillCategoryCard = ({ group, delay }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const CategoryIcon = group.icon

  return (
    <motion.div
      ref={ref}
      className="skill-category-card glass-card"
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, boxShadow: '0 16px 48px rgba(0, 0, 0, 0.35)' }}
    >
      <div className="skill-card-header">
        <div className="skill-card-title-wrap">
          <span className="skill-cat-icon" aria-hidden="true">
            <CategoryIcon />
          </span>
          <h3 className="skill-category">{group.category}</h3>
        </div>
        <span className="skill-cat-count">
          {String(group.skills.length).padStart(2, '0')}
        </span>
      </div>

      <ul className="skill-list">
        {group.skills.map((skill) => {
          const SkillIcon = skill.icon
          return (
            <li
              key={skill.name}
              className="skill-item"
              title={skill.fullName}
              aria-label={skill.fullName}
            >
              <span className="skill-icon" aria-hidden="true">
                <SkillIcon />
              </span>
              <span className="skill-name">{skill.name}</span>
            </li>
          )
        })}
      </ul>
    </motion.div>
  )
}

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <span className="section-label">03 / Skills</span>
            <h2 className="section-title">
              My <span>Tech Stack</span>
            </h2>
          </div>
        </FadeIn>

        <div className="skill-categories-grid">
          {skillCategories.map((group, index) => (
            <SkillCategoryCard
              key={group.id}
              group={group}
              delay={index * 0.06}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
