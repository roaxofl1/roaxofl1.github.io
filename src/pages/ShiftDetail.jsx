import { useEffect, useState } from 'react';
import './ShiftDetail.css';

// 실제 배포 주소와 저장소 주소를 입력하세요.
const links = {
  website: 'https://roaxofl1.github.io/shift/',
  github: 'https://github.com/roaxofl1/shift',
};

const base = import.meta.env.BASE_URL;

const asset = (name, label, alt = label) => ({
  src: `${base}images/projects/${name}`,
  label,
  alt,
});

const dataImages = [
  asset('shift-beta.png', '베타 신청 기능'),
  asset('shift-beta.gif', 'Google Sheets 데이터 연동'),
];

const webImages = [
  asset('shift-hero.png', 'HERO'),
  asset('shift-how-to-play.png', 'HOW TO PLAY'),
  asset('shift-agents-01.png', 'AGENTS 01'),
  asset('shift-agents-02.png', 'AGENTS 02'),
  asset('shift-battlefields.png', 'BATTLEFIELDS'),
  asset('shift-world.png', 'WORLD'),
];

const responsive = asset('shift-mobile.png', 'Mobile');


function ProjectImage({ item, onOpen, eager = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="shift-placeholder">
        <strong>{item.label}</strong>
        <small>{item.src.split('/').pop()}</small>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="shift-image"
      onClick={onOpen}
      aria-label={`${item.label} 확대 보기`}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
      />

      <span className="shift-image__hint" aria-hidden="true">
        확대 보기 +
      </span>
    </button>
  );
}


function LightboxImage({ item }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className="shift-placeholder">
      {item.label} 이미지 준비 중
    </div>
  ) : (
    <img
      src={item.src}
      alt={item.alt}
      onError={() => setFailed(true)}
    />
  );
}


// 한국사 원서접수와 같은 이미지 그룹 슬라이드 방식.
function ProjectSlide({ items, onOpen }) {
  const [index, setIndex] = useState(0);

  const move = (direction) => {
    setIndex((prev) => (
      (prev + direction + items.length) % items.length
    ));
  };

  const item = items[index];

  return (
    <>
      <div className="shift-detail__slide shift-detail__slide--framed">
        <ProjectImage
          key={item.src}
          item={item}
          onOpen={() => onOpen(items, index)}
        />

        <button
          type="button"
          className="shift-detail__slide-arrow shift-detail__slide-arrow--prev"
          onClick={() => move(-1)}
          aria-label="이전 화면"
        >
          ‹
        </button>

        <button
          type="button"
          className="shift-detail__slide-arrow shift-detail__slide-arrow--next"
          onClick={() => move(1)}
          aria-label="다음 화면"
        >
          ›
        </button>
      </div>

      <span className="shift-comparison__caption">
        {String(index + 1).padStart(2, '0')} /{' '}
        {String(items.length).padStart(2, '0')} · {item.label}
      </span>
    </>
  );
}


function DetailRow({ reverse = false, title, children, visual }) {
  return (
    <div
      className={`shift-development__row${reverse ? ' shift-development__row--reverse' : ''}`}
    >
      <div className="shift-development__visual">
        {visual}
      </div>

      <div className="shift-development__description">
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}


export default function ShiftDetail() {
  const [lightbox, setLightbox] = useState(null);
  const [showTop, setShowTop] = useState(false);

  const open = (items, index = 0) => {
    setLightbox({ items, index });
  };

  const move = (direction) => {
    setLightbox((prev) => prev && ({
      ...prev,
      index:
        (prev.index + direction + prev.items.length) %
        prev.items.length,
    }));
  };

  useEffect(() => {
    const scroll = () => setShowTop(window.scrollY > 0);

    scroll();
    window.addEventListener('scroll', scroll, { passive: true });

    return () => window.removeEventListener('scroll', scroll);
  }, []);

  const isOpen = lightbox !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previous = document.activeElement;
    const overflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    document.querySelector('.shift-lightbox__close')?.focus();

    const key = (event) => {
      if (event.key === 'Escape') {
        setLightbox(null);
      }

      if (event.key === 'Tab') {
        const buttons = [
          ...document.querySelectorAll('.shift-lightbox button'),
        ];

        if (buttons.length === 0) return;

        const current = buttons.indexOf(document.activeElement);

        if (event.shiftKey && current <= 0) {
          event.preventDefault();
          buttons[buttons.length - 1].focus();
        } else if (
          !event.shiftKey &&
          (current < 0 || current === buttons.length - 1)
        ) {
          event.preventDefault();
          buttons[0].focus();
        }
      }

      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowLeft'
      ) {
        event.preventDefault();

        const direction = event.key === 'ArrowRight' ? 1 : -1;

        setLightbox((prev) => prev && ({
          ...prev,
          index:
            (prev.index + direction + prev.items.length) %
            prev.items.length,
        }));
      }
    };

    window.addEventListener('keydown', key);

    return () => {
      window.removeEventListener('keydown', key);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [isOpen]);

  const back = (event) => {
    // 직접 접속한 경우 링크의 #project 경로로 이동합니다.
    if (
      document.referrer &&
      document.referrer.startsWith(window.location.origin + '/')
    ) {
      event.preventDefault();
      window.history.back();
    }
  };

  return (
    <main className="shift-detail">
      <div className="shift-detail__inner">
        <a
          className="shift-detail__back"
          href="./#project"
          onClick={back}
        >
          <span className="shift-back-arrow" aria-hidden="true" />
          BACK TO PROJECT
        </a>

        {/* PROJECT OVERVIEW */}
        <header className="shift-detail__header">
          <h1>SHIFT</h1>

          <p className="shift-detail__subtitle">
            GAME PROMOTION WEBSITE
          </p>

          <div className="shift-overview">
            <div className="shift-overview__content">
              <p className="shift-overview__description">
                사용자 입력 데이터를 Google Sheets로 전송하고 저장하는
                기능을 구현하기 위해 시작한 개인 프로젝트입니다.
              </p>

              <p className="shift-overview__description">
                데이터 연동을 서비스 형태로 구체화하고자 가상의 5V5
                전술 FPS 게임 SHIFT의 프로모션 웹사이트를 기획·제작했습니다.
              </p>
            </div>

            <dl className="shift-overview__info">
              <div>
                <dt>PROJECT TYPE</dt>
                <dd>Personal / Game Promotion Website</dd>
              </div>

              <div>
                <dt>SCOPE</dt>
                <dd>기획 · UI/UX 디자인 · 프론트엔드</dd>
              </div>

              <div>
                <dt>DEVELOPMENT</dt>
                <dd>React · CRA · CSS</dd>
              </div>

              <div>
                <dt>KEY FEATURES</dt>
                <dd>Google Sheets 데이터 연동 · 베타 신청</dd>
              </div>
            </dl>
          </div>

          <div className="shift-project-links">
            {Object.entries(links).map(([key, url]) =>
              url ? (
                <a
                  key={key}
                  className="shift-project-link"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {key === 'website' ? 'VIEW WEBSITE' : 'GITHUB'}
                </a>
              ) : (
                <span
                  key={key}
                  className="shift-project-link is-disabled"
                  aria-disabled="true"
                >
                  {key === 'website' ? 'VIEW WEBSITE' : 'GITHUB'}
                </span>
              )
            )}
          </div>
        </header>


        {/* WEB DESIGN */}
        <section
          id="shift-web"
          className="shift-development"
          aria-labelledby="shift-web-title"
        >
          <h2
            className="shift-development__top"
            id="shift-web-title"
          >
            WEB DESIGN
          </h2>

          <DetailRow
            title="메인 화면 디자인"
            visual={
              <ProjectImage
                item={webImages[0]}
                onOpen={() => open([webImages[0]])}
              />
            }
          >
            <p>
              가상의 게임에서도 플레이 감각을 전달할 수 있도록,
              첫 화면을 1인칭 플레이 장면 중심으로 구성했습니다.
            </p>
          </DetailRow>

          <DetailRow
            reverse
            title="인터랙티브 콘텐츠"
            visual={
              <ProjectSlide
                items={webImages.slice(1, 4)}
                onOpen={open}
              />
            }
          >
            <p>
              플레이 방식은 단계별로 나누고 7명의 요원은 선택형
              인터페이스로 구성해 관심 있는 정보에 집중할 수 있도록
              설계했습니다.
            </p>
          </DetailRow>

          <DetailRow
            title="게임 콘텐츠 디자인"
            visual={
              <ProjectSlide
                items={webImages.slice(4)}
                onOpen={open}
              />
            }
          >
            <p>
              전투 지역은 환경 이미지 중심으로 소개하고, 세계관은
              챕터 단위로 나눠 필요한 내용을 탐색하도록 구성했습니다.
            </p>
          </DetailRow>

          <DetailRow
            reverse
            title="디바이스별 반응형 디자인"
            visual={
              <div className="shift-responsive-preview">
                <ProjectImage
                  item={webImages[0]}
                  onOpen={() => open([webImages[0]])}
                />

                <ProjectImage
                  item={responsive}
                  onOpen={() => open([responsive])}
                />
              </div>
            }
          >
            <p>
              PC·태블릿·모바일에서도 게임 콘텐츠를 탐색하고
              베타 신청에 접근할 수 있도록 화면 크기에 맞춰
              레이아웃을 조정했습니다.
            </p>
          </DetailRow>

          <p className="shift-asset-note">
            게임 비주얼 에셋 제작에 AI를 활용했습니다.
          </p>
        </section>


        {/* DATA INTEGRATION — 프로젝트의 최초 제작 목적 */}
        <section
          id="shift-data"
          className="shift-development"
          aria-labelledby="shift-data-title"
        >
          <h2
            className="shift-development__top"
            id="shift-data-title"
          >
            DATA INTEGRATION
          </h2>

          <p className="shift-section__lead">
            화면 구현을 넘어 사용자의 신청 정보가 실제로 저장되는
            서비스 구조를 만들고자 했습니다.
          </p>

          <DetailRow
            title="베타 신청 모달"
            visual={
              <ProjectImage
                item={dataImages[0]}
                onOpen={() => open([dataImages[0]])}
              />
            }
          >
            <p>
              게임 소개에서 신청으로 자연스럽게 이어지도록, 별도의
              페이지 이동 없이 모달에서 정보를 입력하고 제출하는
              방식으로 설계했습니다.
            </p>
          </DetailRow>

          <DetailRow
            reverse
            title="Google Sheets 데이터 연동"
            visual={
              <ProjectImage
                item={dataImages[1]}
                onOpen={() => open([dataImages[1]])}
              />
            }
          >
            <p>
              사용자 입력값을 URLSearchParams로 구성하고,
              신청 시점과 유입 출처를 함께 기록하도록 설계했습니다.
            </p>

            <p>
              Fetch API의 POST 요청을 통해 Google Apps Script로
              데이터를 전송하고 Google Sheets에 저장되도록 연동했습니다.
            </p>

            <div className="shift-data-flow">
              <div className="shift-data-flow__step">
                <strong>React</strong>
                <small>입력값 수집</small>
              </div>

              <span className="shift-data-flow__arrow">→</span>

              <div className="shift-data-flow__step">
                <strong>Google Apps Script</strong>
                <small>POST 요청 수신</small>
              </div>

              <span className="shift-data-flow__arrow">→</span>

              <div className="shift-data-flow__step">
                <strong>Google Sheets</strong>
                <small>신청 정보 저장</small>
              </div>
            </div>
          </DetailRow>
        </section>


        {/* BACK TO PROJECT */}
        <div className="shift-detail__bottom">
          <a
            className="shift-detail__back shift-detail__back--bottom"
            href="./#project"
            onClick={back}
          >
            <span className="shift-back-arrow" aria-hidden="true" />
            BACK TO PROJECT
          </a>
        </div>
      </div>


      {/* TOP BUTTON */}
      <button
        type="button"
        className={`shift-top-button ${showTop ? 'is-visible' : ''}`}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
              .matches
              ? 'auto'
              : 'smooth',
          })
        }
        tabIndex={showTop ? 0 : -1}
        aria-label="페이지 맨 위로 이동"
      >
        TOP
      </button>


      {/* IMAGE LIGHTBOX */}
      {lightbox && (
        <div
          className="shift-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="화면 이미지 확대 보기"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="shift-lightbox__close"
            aria-label="닫기"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>

          {lightbox.items.length > 1 && (
            <button
              type="button"
              className="shift-lightbox__nav"
              aria-label="이전 이미지"
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
            >
              ‹
            </button>
          )}

          <figure
            className="shift-lightbox__figure"
            onClick={(event) => event.stopPropagation()}
          >
            <LightboxImage
              key={lightbox.items[lightbox.index].src}
              item={lightbox.items[lightbox.index]}
            />

            <figcaption>
              {lightbox.items[lightbox.index].label}
              {lightbox.items.length > 1 &&
                ` · ${lightbox.index + 1} / ${lightbox.items.length}`}
            </figcaption>
          </figure>

          {lightbox.items.length > 1 && (
            <button
              type="button"
              className="shift-lightbox__nav"
              aria-label="다음 이미지"
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
            >
              ›
            </button>
          )}
        </div>
      )}
    </main>
  );
}
