import SectionTitle from '../components/SectionTitle.jsx';
import '../styles/contact.css';

const contactInfo = {
  email: 'taeri1031@naver.com',
  github: 'https://github.com/roaxofl1',
  resume: '',
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="page-section page-section--dark contact"
      aria-label="Contact"
    >
      <div className="section-inner contact__inner">

        <SectionTitle word="CONTACT" />

        <div className="contact__links">

          {/* EMAIL */}
          {contactInfo.email && (
            <a
              className="contact__link"
              href={`mailto:${contactInfo.email}`}
            >
              <span className="contact__label">
                E-MAIL
              </span>

              <span className="contact__value">
                {contactInfo.email}

                <span
                  className="contact__arrow"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>
            </a>
          )}

          {/* GITHUB */}
          {contactInfo.github && (
            <a
              className="contact__link"
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__label">
                GITHUB
              </span>

              <span className="contact__value">
                View GitHub

                <span
                  className="contact__arrow"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>

              <span className="sr-only">(새 창)</span>
            </a>
          )}

          {/* RESUME */}
          {contactInfo.resume && (
            <a
              className="contact__link"
              href={contactInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__label">
                RESUME
              </span>

              <span className="contact__value">
                View Resume

                <span
                  className="contact__arrow"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>

              <span className="sr-only">(새 창)</span>
            </a>
          )}

        </div>
      </div>
    </section>
  );
}