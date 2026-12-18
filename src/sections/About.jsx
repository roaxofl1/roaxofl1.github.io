import SectionTitle from '../components/SectionTitle.jsx';
import '../styles/about.css';

const competencies = [
  {
    title: '기획',
    description: '브랜드 및 굿즈 아이디어 기획',
  },
  {
    title: '디자인',
    description: '서비스 정보 구조 및 UI/UX 설계',
  },
  {
    title: '구현',
    description: 'React 기반 웹 구현 및 데이터 연동',
  },
];

const skills = [
  {
    category: 'DESIGN',
    items: 'Figma · Photoshop · Illustrator',
  },
  {
    category: 'FRONTEND',
    items: 'HTML5 · CSS3 · JavaScript · React',
  },
  {
    category: 'TOOLS',
    items: 'Git · GitHub',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="page-section page-section--light about"
      aria-label="About"
    >
      <div className="section-inner about__inner">

        <SectionTitle word="ABOUT" />

        {/* 프로필 및 핵심 역량 */}
        <div className="about__main">

          {/* 프로필 */}
          <div className="about__profile">

            <div className="about__identity">
              <span className="about__name-ko">
                김태리
              </span>

              <span className="about__name-en">
                KIM <span>T</span>AE RI
              </span>
            </div>

            <p className="about__position">
              UI/UX DESIGNER &amp; FRONTEND DEVELOPER
            </p>

            <p className="about__intro">
              아이디어를 실제 서비스로
              <br />
              구현하는 디자이너입니다.
            </p>

          </div>

          {/* 핵심 역량 */}
          <div
            className="about__competencies"
            role="group"
            aria-label="핵심 역량"
          >
            {competencies.map((item) => (
              <div
                className="about__competency"
                key={item.title}
              >
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

        </div>

        {/* 하단 이력 정보 */}
        <div className="about__details">

          {/* SKILLS */}
          <div className="about__group">
            <h3>SKILLS</h3>

            <div className="about__skill-list">
              {skills.map((skill) => (
                <div
                  className="about__skill-row"
                  key={skill.category}
                >
                  <span className="about__skill-category">
                    {skill.category}
                  </span>

                  <span className="about__skill-items">
                    {skill.items}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* EDUCATION */}
          <div className="about__group">
            <h3>EDUCATION</h3>

            <div className="about__education">
              <strong>KD Academy</strong>

              <p>
                프로젝트 기반 AI 활용 UI/UX 웹디자인(피그마)
                &amp; 프론트엔드(React.js) 과정 수료
              </p>

              <span>2026.05.26 – 2026.10.15</span>
            </div>
          </div>

          {/* CERTIFICATE */}
          <div className="about__group">
            <h3>CERTIFICATE</h3>

            <div className="about__certificate">
              <strong>GTQ 그래픽기술자격</strong>
              <p>Photoshop</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}