import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import FadeIn from './FadeIn'
import { ACHIEVEMENT_CATEGORIES, achievementsData } from '../data/achievements'
import './Achievements.css'

const AchievementCard = ({ item, delay }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      className="achievement-card glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ borderColor: 'rgba(255,255,255,0.1)', y: -3 }}
    >
      <div className="ach-header">
        <div className="ach-icon" aria-hidden="true">{item.icon}</div>
        {item.stat && (
          <div className="ach-stat">{item.stat}</div>
        )}
      </div>
      <div className="ach-body">
        <h4 className="ach-title">{item.title}</h4>
        <p className="ach-subtitle">{item.subtitle}</p>
        <p className="ach-desc">{item.desc}</p>
      </div>
    </motion.div>
  )
}

const Achievements = () => {
  const groupedCategories = ACHIEVEMENT_CATEGORIES.map((category) => ({
    ...category,
    items: achievementsData.filter((item) => item.category === category.id),
  })).filter((category) => category.items.length > 0)

  return (
    <section id="achievements" className="achievements-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <span className="section-label">04 / Achievements</span>
            <h2 className="section-title">What I&apos;ve <span>Accomplished</span></h2>
          </div>
        </FadeIn>

        <div className="achievement-categories">
          {groupedCategories.map((category) => (
            <div key={category.id} className="ach-category-group">
              <FadeIn delay={0.04}>
                <h3 className="ach-category-heading">{category.title}</h3>
              </FadeIn>

              {category.highlight && (
                <FadeIn delay={0.06}>
                  <div className="achievement-highlight glass-card">
                    <span className="ach-highlight-badge">{category.highlight.badge}</span>
                    <span className="ach-highlight-sep" aria-hidden="true">|</span>
                    <span className="ach-highlight-note">{category.highlight.note}</span>
                  </div>
                </FadeIn>
              )}

              <div className="achievements-grid">
                {category.items.map((item, i) => (
                  <AchievementCard key={item.id} item={item} delay={i * 0.08} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
