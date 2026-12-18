import SectionTitle from '../components/SectionTitle.jsx';

const projects = [
  {
    id: 'hajjan',
    category: 'TEAM PROJECT',
    name: 'HAJJAN',
    discipline: '브랜드 및 굿즈 기획 · 커뮤니티 구현',
    image: '/images/projects/hajjan/Banner.png',
    link: '?project=hajjan',
  },
  {
    id: 'history',
    category: 'PERSONAL PROJECT',
    name: 'KOREAN HISTORY EXAM',
    discipline: 'UX 분석 · 정보 구조 설계 · 웹 리디자인',
    image: '/images/projects/history-main.png',
    link: '?project=history',
  },
  {
    id: 'shift',
    category: 'PERSONAL PROJECT',
    name: 'SHIFT',
    discipline: '웹 디자인 · React 구현 · Google Sheets 연동',
    image: `${import.meta.env.BASE_URL}images/projects/shift-hero.png`,
    link: '?project=shift',
  },
];

export default function Projects() {
  return (
    <section
      id="project"
      className="page-section page-section--light projects-section"
      aria-label="Project"
    >
      <div className="section-inner projects-layout">
        <SectionTitle word="PROJECT" />

        <div className="projects-grid">
          {projects.map((project) => {
            const content = (
              <>
                <div className="project-preview__visual">
                  <span className="project-preview__tab">
                    {project.category === 'TEAM PROJECT'
                      ? 'TEAM'
                      : 'PERSONAL'}
                  </span>

                  <div className="project-preview__image">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.name} 대표 이미지`}
                      />
                    ) : (
                      <div className="project-preview__placeholder">
                        <span>IMAGE PLACEHOLDER</span>

                        <small>
                          {project.name} 대표 이미지 교체 예정
                        </small>
                      </div>
                    )}
                  </div>
                </div>

                <div className="project-preview__meta">
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.discipline}</p>
                  </div>

                  <span
                    className="project-preview__arrow"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </>
            );

            return (
              <article
                className="project-preview"
                key={project.id}
              >
                {project.link ? (
                  <a
                    className="project-preview__link"
                    href={project.link}
                    aria-label={`${project.name} 상세 보기`}
                  >
                    {content}
                  </a>
                ) : (
                  <div className="project-preview__static">
                    {content}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}