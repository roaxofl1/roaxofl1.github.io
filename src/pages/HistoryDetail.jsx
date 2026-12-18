
import { useState, useEffect } from 'react';
import './HistoryDetail.css';

const lightboxImages = [
  {
    src: '/images/projects/history-intro.png',
    alt: '한국사능력검정시험 인트로 화면',
    label: 'INTRO',
  },
  {
    src: '/images/projects/history-main-original.png',
    alt: '한국사능력검정시험 메인 화면',
    label: 'MAIN',
  },
];

const applicationImages = [
  { src: '/images/projects/history-application-01.png', alt: '원서접수 시험 선택 화면', label: '시험 선택' },
  { src: '/images/projects/history-application-02.png', alt: '원서접수 시험장 선택 화면', label: '시험장 선택' },
  { src: '/images/projects/history-application-03.png', alt: '원서접수 응시 정보 화면', label: '응시 정보' },
  { src: '/images/projects/history-application-04.png', alt: '원서접수 최종 확인 화면', label: '최종 확인' },
  { src: '/images/projects/history-application-05.png', alt: '원서접수 접수 완료 화면', label: '접수 완료' },
];

const scheduleImages = [
  {
    src: '/images/projects/history-schedule.png',
    alt: '한국사능력검정시험 회차별 시험 일정 화면',
    label: '시험 일정',
  },
];
const beforeImages = [
  {
    src: '/images/projects/history-before.png',
    alt: '리디자인 이전 한국사능력검정시험 메인 화면',
    label: 'BEFORE',
  },
];

export default function HistoryDetail() {
  const [applicationSlide, setApplicationSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxGroup, setLightboxGroup] = useState('comparison');
  const [showTopButton, setShowTopButton] = useState(false);

 const currentLightboxImages =
  lightboxGroup === 'before'
    ? beforeImages
    : lightboxGroup === 'schedule'
      ? scheduleImages
      : lightboxGroup === 'application'
        ? applicationImages
        : lightboxImages;

  const changeApplicationSlide = (direction) => {
    setApplicationSlide((prev) =>
      (prev + direction + applicationImages.length) % applicationImages.length
    );
  };

  const openLightbox = (group, index = 0) => {
    setLightboxGroup(group);
    setLightboxIndex(index);
  };

  const changeLightboxImage = (direction) => {
    setLightboxIndex((prev) =>
      (prev + direction + currentLightboxImages.length) % currentLightboxImages.length
    );
  };
  // 스크롤하면 TOP 버튼 표시
  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  // 확대창: ESC 닫기, 좌우 키로 같은 이미지 그룹 안에서 이동
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (currentLightboxImages.length > 1 && event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % currentLightboxImages.length);
      } else if (currentLightboxImages.length > 1 && event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          (prev - 1 + currentLightboxImages.length) % currentLightboxImages.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, lightboxGroup, currentLightboxImages]);

  return (
    <main className="history-detail">
      <div className="history-detail__inner">
      {/* BACK */}
        <a
        className="history-detail__back"
        href="./#project"
        onClick={(e) => {
          e.preventDefault();
          window.history.back();
        }}
      >
        <span aria-hidden="true">‹</span>
        BACK TO PROJECT
      </a>

        {/* PROJECT HEADER */}
        <header className="history-detail__header">


          <h1>한국사능력검정시험 리디자인</h1>
          <p>KOREAN HISTORY EXAM</p>

          {/* PROJECT SUMMARY — compact introduction */}
          <div className="history-overview">
          <div className="history-overview__content">
            <p className="history-overview__description">
              한국사능력검정시험은 우리 역사의 이해를 평가하는 시험입니다.
              이러한 성격이 웹사이트의 이용 경험에서도 드러날 수 있다고
              생각했습니다.
            </p>

            <p className="history-overview__description">
              시험을 준비하는 사용자의 편의성과 한국사만의 시각적 정체성을
              함께 담고자 리디자인을 시작했습니다.
            </p>
          </div>

            <dl className="history-overview__info">
              <div>
                <dt>PROJECT TYPE</dt>
                <dd>Personal / Website Redesign</dd>
              </div>
              <div>
                <dt>ROLE</dt>
                <dd>UI/UX Design · Frontend</dd>
              </div>
              <div>
                <dt>DEVELOPMENT</dt>
                <dd>React · Vite · CSS</dd>
              </div>
              <div>
                <dt>KEY FEATURES</dt>
                <dd>시험 일정 · 원서접수</dd>
              </div>
            </dl>
          </div>
                    <div className="history-detail__links">
            <a
              className="history-detail__primary"
              href="https://roaxofl1.github.io/history-exam-redesign/"
              target="_blank"
              rel="noopener noreferrer"
            >
              VIEW WEBSITE
            </a>

            <a
              className="history-detail__secondary"
              href="https://github.com/roaxofl1/history-exam-redesign"
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB
            </a>
          </div>
        </header>

        {/* BEFORE / AFTER */}
        <section
          id="history-comparison"
          className="history-comparison"
          aria-labelledby="history-comparison-title"
        >
          {/* BEFORE */}
          <div className="history-comparison__row">
            <div className="history-comparison__visual">
<button
  type="button"
  className="history-comparison__image-button"
  onClick={() => openLightbox('before')}
  aria-label="기존 한국사능력검정시험 웹사이트 화면 크게 보기"
>
  <img
    src="/images/projects/history-before.png"
    alt="리디자인 이전 한국사능력검정시험 웹사이트 메인 화면"
    loading="lazy"
  />
</button>

              <span className="history-comparison__caption">
                BEFORE — 기존 한국사능력검정시험 웹사이트
              </span>
            </div>

            <div className="history-comparison__description">
              <h2
                id="history-comparison-title"
                className="history-comparison__section-title"
              >
                BEFORE
              </h2>

          <p>
            기존 사이트는 시험 일정, 원서접수, 시험장 현황,
            고객센터, 공지사항 등 성격이 다른 서비스와 정보를
            <strong> 하나의 메인 화면에 동시에 제공</strong>하고 있었습니다.
          </p>

          <p>
            다양한 서비스에 한 번에 접근할 수 있다는 장점이 있지만,
            사용자의 방문 목적에 따라 필요한 정보를 구분하기
            어려울 수 있다고 판단했습니다.
            이에 <strong>빠른 업무 처리와 정보 탐색을 구분하는 방향</strong>으로
            정보 구조를 재검토했습니다.
          </p>
          </div>
          </div>

{/* AFTER — INTRO */}
<div className="history-comparison__row history-comparison__row--reverse history-comparison__row--after-intro">

  <div className="history-comparison__visual">
    <button
      type="button"
      className="history-comparison__image-button"
      onClick={() => openLightbox('comparison', 0)}
      aria-label="INTRO 화면 확대 보기"
    >
      <img
        src="/images/projects/history-intro.png"
        alt="한국사능력검정시험 리디자인 INTRO 화면"
        loading="lazy"
      />
    </button>

    <span className="history-comparison__caption">
      AFTER — INTRO
    </span>
  </div>

<div className="history-comparison__description">
  <h2 className="history-comparison__section-title">
    AFTER
  </h2>

  <span className="history-comparison__eyebrow">INTRO</span>

<p>
  사용자의 방문 목적에 따라
  <strong> 빠른 업무 진입과 전체 서비스 탐색의 역할을 분리</strong>했습니다.
</p>

<p>
  Intro 화면에는 시험 일정과 원서접수, 수험표 출력,
  결과 조회 등 주요 업무를 우선 배치해
  사용자가 필요한 서비스를 바로 선택할 수 있도록 구성했습니다.
</p>

<p>
  배경에는 <strong>한국의 문화유산 이미지가 왼쪽으로
  반복 이동하는 루프 애니메이션</strong>을 적용했습니다.
  정적인 화면에 움직임을 더하면서도 주요 기능과 정보의
  가독성을 유지할 수 있도록 디자인했습니다.
</p>
</div>
</div>

{/* AFTER — MAIN */}
<div className="history-comparison__row history-comparison__row--after-main">

  <div className="history-comparison__visual">
    <button
      type="button"
      className="history-comparison__image-button"
      onClick={() => openLightbox('comparison', 1)}
      aria-label="MAIN 화면 확대 보기"
    >
      <img
        src="/images/projects/history-main-original.png"
        alt="한국사능력검정시험 리디자인 MAIN 화면"
        loading="lazy"
      />
    </button>

    <span className="history-comparison__caption">
      AFTER — MAIN
    </span>
  </div>

  <div className="history-comparison__description">
    <span className="history-comparison__eyebrow">MAIN</span>

    <p>
      Main 화면은 <strong>전체 서비스와 세부 정보 탐색</strong>에
      집중할 수 있도록 좌측에 내비게이션 영역을 구성했습니다.
    </p>

    <p>
      석조 아치와 궁궐 이미지를 활용해
      <strong> 한국사 시험만의 시각적 정체성</strong>을 표현하고,
      정보 영역과 비주얼 영역의 역할을 구분했습니다.
    </p>
  </div>
</div>

        </section>
      
{/* UX & DEVELOPMENT */}
<section
  id="history-development"
  className="history-development"
  aria-labelledby="history-development-title"
>
  <div className="history-development__top">
    <span>UX & DEVELOPMENT</span>
  </div>

<div className="history-development__intro">
    <h2 id="history-development-title">
      시험 준비의 주요 과정을
      <br />
      구현했습니다.
    </h2>

<p>
  시험 일정과 원서접수는 사용자에게 서로 다른 유형의
  경험을 요구합니다. 시험 일정에서는 여러 회차의
  정보를 비교하고 응시 계획을 세워야 하며,
  원서접수에서는 시험과 시험장을 선택하고
  응시 정보를 입력하는 과정을 거쳐야 합니다.
  <br /><br />
  이번 프로젝트에서는
  <strong> 정보를 탐색하고 판단하는 과정과,
  단계별로 업무를 수행하는 과정을 함께 보여주기 위해</strong>
  두 페이지를 구현 대상으로 선정했습니다.
  React를 활용해 회차 선택에 따른 정보 변경과
  단계별 접수 화면 전환을 구현했습니다.
</p>
</div>

  {/* EXAM SCHEDULE */}
  <div className="history-development__row">
<div className="history-development__visual">
  <div className="history-detail__slide history-detail__slide--framed">
    <img
      src="/images/projects/history-schedule.png"
      alt="한국사능력검정시험 회차별 시험 일정 화면"
      loading="lazy"
    />
  </div>
</div>

    <div className="history-development__description">
      <h3>회차별 시험 일정 확인</h3>
      <p>
        시험 회차를 선택하고 접수일, 시험일,
        결과 발표일 등 관련 일정을 확인할 수 있도록
        인터페이스를 구성했습니다.
      </p>

      <p>
        회차 선택에 따른 화면 변화를 구현해
        필요한 시험 정보를 탐색할 수 있도록 했습니다.
      </p>
    </div>
  </div>

  {/* APPLICATION FLOW */}
  <div className="history-development__row history-development__row--reverse">
<div className="history-development__visual">
  <div className="history-detail__slide history-detail__slide--framed">
    <img
      src={applicationImages[applicationSlide].src}
      alt={`원서접수 ${applicationSlide + 1}단계: ${applicationImages[applicationSlide].label}`}
      loading="lazy"
    />
  <button
  type="button"
  className="history-development__zoom-hitbox"
  onClick={() => openLightbox('application', applicationSlide)}
  aria-label={`${applicationImages[applicationSlide].label} 화면 크게 보기`}
/>
  <div
  className="history-application__watermark"
  aria-hidden="true"
>
  {String(applicationSlide + 1).padStart(2, '0')} / 05
  <span>{applicationImages[applicationSlide].label}</span>
</div>

    <button
      type="button"
      className="history-detail__slide-arrow history-detail__slide-arrow--prev"
      onClick={() => changeApplicationSlide(-1)}
      aria-label="이전 원서접수 단계"
    >
      ‹
    </button>

    <button
      type="button"
      className="history-detail__slide-arrow history-detail__slide-arrow--next"
      onClick={() => changeApplicationSlide(1)}
      aria-label="다음 원서접수 단계"
    >
      ›
    </button>
  </div>
</div>

    <div className="history-development__description">

      <h3>단계별 원서접수 진행</h3>

      <p>
        원서접수 4단계와 접수 완료 화면을 구성하고,
        현재 진행 단계를 확인하며 다음 단계로
        이동할 수 있도록 구현했습니다.
      </p>

      <p>
        입력값 확인과 단계별 화면 전환을 적용했습니다.
        실제 접수 시스템이 아닌 프론트엔드
        시뮬레이션으로 제작했습니다.
      </p>
    </div>
  </div>
</section>

        {/* 하단 BACK TO PROJECT */}
        <div className="history-detail__bottom">
          <a
            className="history-detail__back history-detail__back--bottom"
            href="./#project"
            onClick={(e) => {
              e.preventDefault();
              window.history.back();
            }}
          >
            <span aria-hidden="true">‹</span>
            BACK TO PROJECT
          </a>
        </div>
      </div>

      {/* BACK TO TOP */}
      <button
        type="button"
        className={`history-top-button ${showTopButton ? 'is-visible' : ''}`}
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: 'smooth',
          });
        }}
        aria-label="페이지 맨 위로 이동"
        tabIndex={showTopButton ? 0 : -1}
      >
        TOP
      </button>

      {/* IMAGE LIGHTBOX — 이미지 그룹별 확대 보기 */}
      {lightboxIndex !== null && (
        <div
          className="history-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="화면 이미지 확대 보기"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="history-lightbox__close"
            onClick={() => setLightboxIndex(null)}
            aria-label="닫기"
          >
            ×
          </button>

          {currentLightboxImages.length > 1 && (
            <button
              type="button"
              className="history-lightbox__nav"
              onClick={(event) => {
                event.stopPropagation();
                changeLightboxImage(-1);
              }}
              aria-label="이전 이미지"
            >
              ‹
            </button>
          )}

          <figure
            className="history-lightbox__figure"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={currentLightboxImages[lightboxIndex].src}
              alt={currentLightboxImages[lightboxIndex].alt}
            />
            <figcaption>
              {currentLightboxImages[lightboxIndex].label}
              {' · '}
              {lightboxIndex + 1} / {currentLightboxImages.length}
            </figcaption>
          </figure>

          {currentLightboxImages.length > 1 && (
            <button
              type="button"
              className="history-lightbox__nav"
              onClick={(event) => {
                event.stopPropagation();
                changeLightboxImage(1);
              }}
              aria-label="다음 이미지"
            >
              ›
            </button>
          )}
        </div>
      )}
    </main>
  );
}
