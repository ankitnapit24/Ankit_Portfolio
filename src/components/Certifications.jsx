import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiEye, FiExternalLink, FiX } from 'react-icons/fi'
import FadeIn from './FadeIn'
import './Certifications.css'

const certs = [
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
    date: 'Issued May 2026',
    icon: '☕',
    category: 'Programming',
    badges: [
      { label: 'Gold Medal', tone: 'gold' },
      { label: 'Elite', tone: 'elite' },
      { label: '93% Score' },
      { label: 'Assignments: 25/25' },
      { label: 'Proctored Exam: 67.5/75' },
    ],
    credential: {
      id: 'NPTEL26CS36S752400227',
      pdfUrl: '/certificates/nptel-programming-in-java-certificate.pdf',
      pages: [
        {
          label: 'Certificate',
          src: '/certificates/nptel-programming-in-java-page-1.png',
          alt: 'NPTEL Online Certification in Programming in Java issued to Ankit Napit (Jan-Apr 2026, 93% consolidated score)',
        },
      ],
    },
  },
  {
    id: 'modern-dataops',
    title: 'Fueling Data Intelligence in Modern DataOps',
    issuer: 'FutureSkills Prime – IT-ITeS Sector Skills Council, NASSCOM',
    date: 'Issued 5 December 2026',
    icon: '🏅',
    category: 'DataOps',
    badges: [
      { label: 'Gold Category', tone: 'gold' },
      { label: '93.50% Score' },
    ],
    credential: {
      id: 'FSP/2026/12/10556542',
      pdfUrl: '/certificates/modern-dataops-certificate.pdf',
      pages: [
        {
          label: 'Certificate',
          src: '/certificates/modern-dataops-page-1.png',
          alt: 'Fueling Data Intelligence in Modern DataOps certificate issued to Ankit Napit (Gold Category, 5 December 2026)',
        },
        {
          label: 'Score Sheet',
          src: '/certificates/modern-dataops-page-2.png',
          alt: 'Assessment score sheet showing 93.50% total score for Fueling Data Intelligence in Modern DataOps',
        },
      ],
    },
  },
  {
    id: 'data-science',
    title: 'Introduction to Data Science',
    issuer: 'Cisco Networking Academy',
    date: 'Issued November 2025',
    icon: '📊',
    category: 'Data Science',
    credential: {
      pdfUrl: '/certificates/cisco-data-science-certificate.pdf',
      pages: [
        {
          label: 'Certificate',
          src: '/certificates/cisco-data-science-page-1.png',
          alt: 'Cisco Networking Academy Introduction to Data Science certificate issued to Ankit Napit on Nov 01, 2025',
        },
      ],
    },
  },
  {
    id: 'core-java',
    title: 'Core Java',
    issuer: 'Saksham Digital Technology',
    date: 'Issued Feb 2026',
    icon: '💻',
    category: 'Programming',
    credential: {
      id: 'SDT01824',
      pdfUrl: '/certificates/saksham-core-java-certificate.pdf',
      pages: [
        {
          label: 'Certificate',
          src: '/certificates/saksham-core-java-page-1.png',
          alt: 'Saksham Digital Technology Core Java Certificate of Achievement issued to Ankit Napit',
        },
      ],
    },
  },
]

const CredentialModal = ({ cert, activePage, onSelectPage, onClose }) => {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!cert) return undefined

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
  }, [cert, onClose])

  if (typeof document === 'undefined') return null

  const pages = cert?.credential?.pages || []
  const currentPage = pages[activePage] || pages[0]
  const badges = cert?.badges || []
  const hasToolbarMeta = Boolean(
    badges.length > 0 || cert?.credential?.id || pages.length > 1
  )

  return createPortal(
    <AnimatePresence>
      {cert?.credential && (
        <motion.div
          className="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="cert-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-header">
              <div className="cert-modal-heading">
                <span className="cert-category">{cert.category}</span>
                <h3 id="cert-modal-title" className="cert-modal-title">
                  {cert.title}
                </h3>
                <p className="cert-modal-issuer">{cert.issuer}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="cert-modal-close"
                onClick={onClose}
                aria-label="Close credential preview"
              >
                <FiX />
              </button>
            </div>

            {hasToolbarMeta && (
              <div className="cert-modal-toolbar">
                <div className="cert-modal-highlights">
                  {badges.map((badge) => (
                    <span
                      key={badge.label}
                      className={`cert-badge ${badge.tone ? `cert-badge--${badge.tone}` : ''}`}
                    >
                      {badge.label}
                    </span>
                  ))}
                  {cert.credential.id && (
                    <span className="cert-credential-id">ID: {cert.credential.id}</span>
                  )}
                </div>

                {pages.length > 1 && (
                  <div className="cert-page-tabs" role="group" aria-label="Certificate pages">
                    {pages.map((page, index) => (
                      <button
                        key={page.label}
                        type="button"
                        aria-pressed={activePage === index}
                        className={`cert-page-tab ${activePage === index ? 'cert-page-tab--active' : ''}`}
                        onClick={() => onSelectPage(index)}
                      >
                        {page.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {currentPage && (
              <div className="cert-modal-viewer">
                <img
                  src={currentPage.src}
                  alt={currentPage.alt}
                  className="cert-preview-image"
                />
              </div>
            )}

            <div className="cert-modal-footer">
              <span className="cert-date">{cert.date}</span>
              <a
                href={cert.credential.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-pdf-link"
              >
                <FiExternalLink aria-hidden="true" /> Open Full PDF
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

const CertCard = ({ cert, delay, onViewCredential }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      className="cert-card glass-card"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ borderColor: 'rgba(255,255,255,0.1)', y: -2 }}
    >
      <div className="cert-icon" aria-hidden="true">{cert.icon}</div>
      <div className="cert-body">
        <span className="cert-category">{cert.category}</span>
        <h3 className="cert-title">{cert.title}</h3>
        <p className="cert-issuer">{cert.issuer}</p>
        {cert.badges?.length > 0 && (
          <div className="cert-highlights">
            {cert.badges.map((badge) => (
              <span
                key={badge.label}
                className={`cert-badge ${badge.tone ? `cert-badge--${badge.tone}` : ''}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="cert-meta">
        <div className="cert-date">{cert.date}</div>
        {cert.credential ? (
          <button
            type="button"
            className="cert-view-btn"
            onClick={(e) => onViewCredential(cert, e.currentTarget)}
            aria-haspopup="dialog"
          >
            <FiEye aria-hidden="true" /> View Credential
          </button>
        ) : (
          <button
            type="button"
            className="cert-view-btn cert-view-btn--pending"
            disabled
          >
            Credential Pending
          </button>
        )}
      </div>
    </motion.div>
  )
}

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null)
  const [activePage, setActivePage] = useState(0)
  const triggerRef = useRef(null)

  const handleOpenCredential = useCallback((cert, triggerEl) => {
    triggerRef.current = triggerEl
    setActivePage(0)
    setSelectedCert(cert)
  }, [])

  const handleCloseCredential = useCallback(() => {
    setSelectedCert(null)
    requestAnimationFrame(() => {
      triggerRef.current?.focus()
    })
  }, [])

  return (
    <section id="certifications" className="certs-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <span className="section-label">05 / Certifications</span>
            <h2 className="section-title">Verified <span>Learning</span></h2>
          </div>
        </FadeIn>

        <div className="certs-list">
          {certs.map((cert, i) => (
            <CertCard
              key={cert.id}
              cert={cert}
              delay={i * 0.1}
              onViewCredential={handleOpenCredential}
            />
          ))}
        </div>
      </div>

      <CredentialModal
        cert={selectedCert}
        activePage={activePage}
        onSelectPage={setActivePage}
        onClose={handleCloseCredential}
      />
    </section>
  )
}

export default Certifications
