import FadeIn from './FadeIn'
import ExperienceCard from './ExperienceCard'
import { experiencesData } from '../data/experience'
import './Experience.css'

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <span className="section-label">Experience</span>
            <h2 className="section-title">
              Professional <span>Experience</span>
            </h2>
          </div>
        </FadeIn>

        <div className="experience-list">
          {experiencesData.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              delay={0.08 + index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
