import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'

export default function Contact({ data }) {
  const { personal, copy } = data

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(formData.get('subject'))
    const body = encodeURIComponent(`${formData.get('message')}\n\nFrom: ${formData.get('name')} (${formData.get('email')})`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow contact-glow--one" aria-hidden="true" />
      <div className="contact-glow contact-glow--two" aria-hidden="true" />
      <div className="section-inner contact-inner">
        <motion.div className="contact-heading" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.6 }}>
          <SectionHeading eyebrow={copy.contactEyebrow} title={copy.contactTitle} description={copy.contactDescription} light />
          <span className="contact-label">{copy.contactDetailsLabel}</span>
          <a className="contact-email" href={`mailto:${personal.email}`}>{copy.emailLabel}: {personal.email} <ArrowUpRight size={17} /></a>
          <a className="contact-phone" href={`tel:${personal.phone.replace(/[^\d+]/g, '')}`}>{copy.phoneLabel}: {personal.phone}</a>
          <span className="contact-label">{copy.contactSocialsLabel}</span>
          <div className="contact-socials">
            <motion.a href={personal.github} aria-label="GitHub" target="_blank" rel="noreferrer" whileHover={{ y: -3 }} whileTap={{ scale: 0.94 }}><Github size={18} /></motion.a>
            <motion.a href={personal.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" whileHover={{ y: -3 }} whileTap={{ scale: 0.94 }}><Linkedin size={18} /></motion.a>
            <motion.a href={`mailto:${personal.email}`} aria-label={personal.email} whileHover={{ y: -3 }} whileTap={{ scale: 0.94 }}><Mail size={18} /></motion.a>
          </div>
        </motion.div>
        <motion.form className="contact-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.12 }}>
          <p className="contact-form-note">{copy.emailActionHint}</p>
          <label htmlFor="contact-name">{copy.formName}</label>
          <motion.input id="contact-name" name="name" type="text" placeholder={copy.formNamePlaceholder} autoComplete="name" required whileFocus={{ borderColor: '#C5A46D' }} />
          <label htmlFor="contact-email">{copy.formEmail}</label>
          <motion.input id="contact-email" name="email" type="email" placeholder={copy.formEmailPlaceholder} autoComplete="email" required whileFocus={{ borderColor: '#C5A46D' }} />
          <label htmlFor="contact-subject">{copy.formSubject}</label>
          <motion.input id="contact-subject" name="subject" type="text" placeholder={copy.formSubjectPlaceholder} required whileFocus={{ borderColor: '#C5A46D' }} />
          <label htmlFor="contact-message">{copy.formMessage}</label>
          <motion.textarea id="contact-message" name="message" rows="3" placeholder={copy.formMessagePlaceholder} required whileFocus={{ borderColor: '#C5A46D' }} />
          <motion.button className="button button-primary contact-submit" type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>{copy.formSubmit} <Send size={15} /></motion.button>
          <small className="form-note">{copy.formHint}</small>
        </motion.form>
      </div>
      <footer className="site-footer section-inner">
        <span>{personal.name} · {copy.footerNote}</span>
        <a className="footer-resume" href={personal.resume} download>{copy.downloadResume}</a>
      </footer>
    </section>
  )
}
