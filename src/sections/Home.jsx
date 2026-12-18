import '../styles/home.css';

const name = 'KIM TAE RI';
const slogan = 'GIVING SHAPE TO IDEAS.';

export default function Home() {
  return (
    <section id="home" className="page-section page-section--dark home" aria-label="Home">
      <div className="section-inner home__inner">
        <div className="home__content">
          <h1 className="home__name" aria-label={name}>
            {Array.from(name).map((letter, index) => (
              <span key={index} aria-hidden="true" className={`home__letter ${index === 4 ? 'home__letter--accent' : ''}`}>
                {letter}
              </span>
            ))}
          </h1>
          <p className="home__portfolio">PORTFOLIO</p>
          <p className="home__role">UI/UX DESIGNER &amp; FRONTEND DEVELOPER</p>
          <p className="home__slogan" aria-label={slogan}>
            {Array.from(slogan).map((letter, index) => (
              <span key={index} className="home__slogan-letter" aria-hidden="true">{letter}</span>
            ))}
          </p>
          <a className="home__link" href="#project">
            <span>VIEW PROJECTS</span>
            <span className="home__arrow" aria-hidden="true">›</span>
          </a>
        </div>
      </div>
    </section>
  );
}
