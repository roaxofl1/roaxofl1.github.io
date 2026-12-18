
import { useEffect, useState } from 'react';
import './HajjanDetail.css';

const imageRoot = '/images/projects/hajjan/';

/* ========================================
   PROJECT LINKS
   실제 주소를 입력하면 버튼 활성화
======================================== */


const WEBSITE_URL = 'https://lsylsh10-commits.github.io/shop-community/';
const GITHUB_URL = 'https://github.com/lsylsh10-commits/shop-community';


/* ========================================
   BRAND IMAGE
   새 세계관 이미지 파일명 입력
   예: 'brand-world.webp'
======================================== */

const BRAND_IMAGE = 'brand-visual.png';

/* ========================================
   GOODS DATA

   detail: 현재 보유한 저해상도 전체 미리보기
   고화질 원본 추가 후 파일명 교체
======================================== */


const products = [
  {
    id: 'mungchi',
    name: '뭉치 먼지 클리너',
    category: 'DUST CLEANER',
    image: 'mungchi-hero.png',
    detail: 'mungchi-detail.png',
    alt: '뭉치 먼지 클리너 제품 연출',
  },
  {
    id: 'magnet',
    name: '지역별 마그넷',
    category: '7 REGIONS',
    image: 'magnet-lineup.png',
    detail: 'magnet-detail.png',
    alt: '지역별 캐릭터 마그넷 7종',
  },
  {
    id: 'jjak',
    name: '짝이 랜덤 피규어',
    category: 'RANDOM FIGURE',
    image: 'jjak-hero.png',
    detail: 'jjak-detail.png',
    alt: '짝이 랜덤 피규어 상세페이지 대표 연출',
  },
  {
    id: 'monitor',
    name: '모니터 피규어',
    category: 'MONITOR FIGURE',
    image: 'characters.png',
    detail: 'monitor-detail.png',
    alt: 'HAJJAN 캐릭터 모니터 피규어',
  },
  {
    id: 'bbang',
    name: '빵이 스퀴시',
    category: 'BREAD SQUISHY',
    image: 'bbang-hero.png',
    detail: 'bbang-detail.png',
    alt: '빵이 스퀴시 제품 연출',
  },
];

/* ========================================
   FEATURED GOODS - 3 PRODUCTS
======================================== */

const featured = [
  {
    product: products[0],
    eyebrow: 'CHARACTER → PRODUCT',
    hook: '“먼지가 먼지를 청소한다면?”',
    paragraphs: [
      '사람들에게 환영받지 못하는 먼지뭉치 ‘뭉치’가 오히려 먼지를 청소한다는 발상에서 시작했습니다. 복슬복슬한 외형을 부드러운 클리너의 질감과 연결해 실용적이면서도 책상 위에 두고 싶은 굿즈로 기획했습니다.',
      '상세페이지에서는 유머러스한 카피와 사용 장면을 통해 캐릭터의 성격과 제품 기능을 함께 보여주었습니다.',
    ],
  },
  {
    product: products[1],
    eyebrow: 'CHARACTER → COLLECTION',
    hook: '“하찮은 친구들이 여행을 떠난다면?”',
    paragraphs: [
      '캐릭터들이 전국을 여행하며 그림 일기를 남긴다는 콘셉트로 지역별 마그넷 7종을 기획했습니다. 서울 경복궁 앞 꽃신에 들어있는 짝이, 공주의 밤송이와 뭉치, 남원의 오작교를 이어주는 반디 등 지역의 특징을 캐릭터와 연결했습니다.',
      '각기 다른 지역의 개성을 유지하면서도 여행 사진과 그림 일기의 분위기로 컬렉션을 하나의 이야기로 묶었습니다.',
    ],
  },
  {
    product: products[2],
    eyebrow: 'CHARACTER → STORY',
    hook: '“꼭 똑같아야 짝이 될까?”',
    paragraphs: [
      '짝을 잃어버린 양말 ‘짝이’는 꼭 같은 모습이어야만 짝이 되는 건 아니라고 생각합니다. 이 설정을 바탕으로 서로 다른 색과 무늬의 12종 랜덤 피규어를 기획했습니다.',
      '상세페이지는 연애 예능을 패러디한 짝 찾기 이야기로 구성해 랜덤 상품 특유의 기대감과 캐릭터의 세계관을 연결했습니다.',
    ],
  },
];

/* ========================================
   COMMUNITY - REACT PC / MOBILE
======================================== */

const communityScreens = [
  {
    title: 'COMMUNITY LIST',
    desktop: 'community-list-live.png',
    mobile: 'community-list-mobile.png',
    description:
      '카테고리 필터·검색·정렬·페이지네이션 기능을 구현하고 화면 너비에 따라 게시글 카드 배치를 조정했습니다.',
  
  },
  {
    title: 'POST DETAIL',
    desktop: 'community-post-live.png',
    mobile: 'community-post-mobile.png',
    description:
      '게시글 본문과 관련 상품 정보를 확인하는 상세 화면을 PC·모바일에 맞춰 구현했습니다.',
  
  },
  {
    title: 'POST WRITING',
    desktop: 'community-write-live.png',
    mobile: 'community-write-mobile.png',
    description:
      '글쓰기 화면을 구현하고, 게시판 선택 메뉴를 폼 상단의 카테고리 드롭다운으로 변경했습니다.',
  },
];

/* ========================================
   FIGMA SCREENS
======================================== */

const desktopFigma = [
  { title: 'HOME', file: 'home-preview.webp' },
  { title: 'COMMUNITY MAIN', file: 'community-preview.webp' },
  { title: 'LOGIN', file: 'login-figma.webp' },
  { title: 'SIGN UP', file: 'signup-figma.webp' },
];

const mobileFigma = [
  { title: 'COMMUNITY MAIN', file: 'community-mobile.png' },
  { title: 'COMMUNITY DETAIL', file: 'community-detail-mobile.png' },
];

/* ========================================
   IMAGE COMPONENT
======================================== */


function HImage({
  file,
  alt,
  onOpen,
  onDetail,
  className = '',
}) {
  const isDetail = typeof onDetail === 'function';

  return (
    <button
      type="button"
      className={`hajjan-image ${className}`.trim()}
      onClick={
        isDetail
          ? onDetail
          : () => onOpen(file, alt)
      }
      aria-label={
        isDetail
          ? `${alt} 상세페이지 전체 보기`
          : `${alt} 크게 보기`
      }
    >
      <img
        src={`${imageRoot}${file}`}
        alt={alt}
        loading="lazy"
      />

      <span
        className="hajjan-image__hint"
        aria-hidden="true"
      >
        {isDetail ? '상세페이지 보기' : '확대 보기 +'}
      </span>
    </button>
  );
}


/* ========================================
   PROJECT LINK COMPONENT
======================================== */

function ProjectLink({ url, children }) {
  if (!url) {
    return (
      <span
        className="hajjan-project-link is-disabled"
        title="실제 URL을 등록하면 활성화됩니다"
      >
        {children}
      </span>
    );
  }

  return (
    <a
      className="hajjan-project-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

/* ========================================
   HAJJAN DETAIL PAGE
======================================== */

export default function HajjanDetail({ onBack }) {
  const [showTop, setShowTop] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [activeDetail, setActiveDetail] = useState(null);

  /* TOP 버튼 */

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 0);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  /* 이미지 팝업 ESC 닫기 및 배경 스크롤 차단 */

  useEffect(() => {
    if (!lightbox && !activeDetail) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightbox(null);
        setActiveDetail(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightbox, activeDetail]);

  /* BACK */

  const backToPortfolio = (event) => {
    event.preventDefault();

    if (onBack) {
      onBack();
    } else if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.assign('/#project');
    }
  };

  const openImage = (file, alt) => {
    setLightbox({ file, alt });
  };

  const goToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <main className="hajjan-detail">
      <div className="hajjan-detail__inner">

        {/* ========================================
            BACK TO PROJECT
        ======================================== */}

        <a
          className="hajjan-detail__back"
          href="/#project"
          onClick={backToPortfolio}
        >
          <span className="hajjan-back-arrow" aria-hidden="true" />
          BACK TO PROJECT
        </a>

        {/* ========================================
            01. PROJECT OVERVIEW
        ======================================== */}


        <header className="hajjan-detail__header">
          <div className="hajjan-header-top">

            <div className="hajjan-header-top__text">
              <h1>HAJJAN | 하찮</h1>

              <p className="hajjan-detail__subtitle">
                CHARACTER GOODS MALL &amp; COMMUNITY
              </p>
            </div>

            <div className="hajjan-header-top__visual">
              <img
                src="/images/projects/hajjan/hajjan-lineup.png"
                alt="하찮 캐릭터 6종"
              />
            </div>

          </div>

          <div className="hajjan-overview">

  
        <div className="hajjan-overview__text">
          <h2>프로젝트 소개</h2>

          <div className="hajjan-overview__description">
            <p>
              평범하고 하찮아 보이는 사물에
              성격과 이야기를 부여한 캐릭터
              굿즈몰·커뮤니티 팀 프로젝트입니다.
            </p>

            <p>
              캐릭터 세계관을 제안하고
              굿즈 5종과 상세페이지를 기획·디자인했습니다.
              팀 시안 기반 Figma 화면 제작 및
              React 커뮤니티 반응형 구현도 담당했습니다.
            </p>
          </div>
        </div>


            <div className="hajjan-overview__roles">
              <h2>담당 역할 및 기여</h2>

              <dl className="hajjan-overview__facts">
                <div>
                  <dt>
                  <button
                    type="button"
                    onClick={() => goToSection('hajjan-brand-title')}
                  >
                    BRAND CONCEPT <span aria-hidden="true">↘</span>
                  </button>
                </dt>
                  <dd>
                    캐릭터 소재·성격·관계 및
                    세계관 기획 제안
                  </dd>
                </div>

                <div>
                  <dt>
                  <button
                    type="button"
                    onClick={() => goToSection('hajjan-goods-title')}
                  >
                    GOODS &amp; DETAIL PAGE <span aria-hidden="true">↘</span>
                  </button>
                </dt>
                  <dd>
                    굿즈 5종 아이디어 기획 및
                    제품 상세페이지 디자인
                  </dd>
                </div>

                <div>
                  <dt>
                  <button
                    type="button"
                    onClick={() => goToSection('hajjan-community-title')}
                  >
                    FRONTEND DEVELOPMENT <span aria-hidden="true">↘</span>
                  </button>
                </dt>
                  <dd>
                    커뮤니티 목록·상세·글쓰기
                    React 반응형 구현
                  </dd>
                </div>

                <div>
                  <dt>
                  <button
                    type="button"
                    onClick={() => goToSection('hajjan-figma-title')}
                  >
                    FIGMA SCREEN WORK <span aria-hidden="true">↘</span>
                  </button>
                </dt>
                  <dd>
                    팀 디자인 시안 기반
                    PC 4개 화면 및
                    커뮤니티 모바일 시안 2개 제작
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* WEBSITE & GITHUB */}

          <div className="hajjan-project-links">
            <ProjectLink url={WEBSITE_URL}>
              VIEW WEBSITE
            </ProjectLink>

            <ProjectLink url={GITHUB_URL}>
              GITHUB
            </ProjectLink>
          </div>
        </header>

        {/* ========================================
            02. BRAND CONCEPT
        ======================================== */}

        <section
          className="hajjan-section"
          aria-labelledby="hajjan-brand-title"
        >
          <h2
            className="hajjan-section__title"
            id="hajjan-brand-title"
          >
            BRAND CONCEPT
          </h2>

          <div className="hajjan-brand">

          <div className="hajjan-brand__text">
            <h3>하찮아도, 별 볼 일 없어도 괜찮아.</h3>

            <p>
              싹이 난 감자, 먼지 뭉치, 짝 잃은 양말, 애매하게 남은 식빵 한 조각, 반창고... 늘 곁에 있지만
              주목받지 못하는 존재들. 이 작고 사소한 것들에
              이름과 성격, 이야기를 부여해 캐릭터로 재해석했습니다.
            </p>

            <p>
              <strong>“대단하지 않아도 괜찮아.”</strong>
              <br />
              조금은 하찮고 부족한 모습도 충분히 사랑받을 수 있다는
              메시지를 담았습니다. <br/>
              하찮은 친구들 통해 우리네 모습과 공감대를
              발견할 수 있기를 바랐습니다.
            </p>

            <p>
              처음부터 귀여운 대상을 고르기보다,
              <strong> ‘이걸 캐릭터로?’ 싶은 소재에서 의외의 매력을 찾았습니다.</strong> <br/>
              우스꽝스러운 모습이 공감과 애착으로 이어져,
              하나쯤 곁에 두고 싶은 굿즈가 되는 경험을 기획했습니다.
            </p>

            <p className="hajjan-brand__note">
              위 내용은 프로젝트에서 제가 별도로 구체화해 제안한
              캐릭터 세계관입니다.
            </p>
          </div>



            {/* 새 이미지가 없으면 임시 타이포 영역 표시 */}

            {BRAND_IMAGE ? (
              <HImage
                file={BRAND_IMAGE}
                alt="HAJJAN 캐릭터 세계관 비주얼"
                onOpen={openImage}
                className="hajjan-brand__visual"
              />
            ) : (
              <div
                className="hajjan-brand__visual hajjan-brand__placeholder"
                aria-label="브랜드 세계관 이미지 삽입 예정"
              >
                <span>
                  작은 것들이 자꾸 눈에 밟혀.
                </span>

                <strong>
                  별것 아닌 하루도 충분해.
                </strong>

                <small>BRAND WORLD VISUAL</small>
              </div>
            )}
          </div>
        </section>

        {/* ========================================
            03. GOODS & DETAIL PAGE
        ======================================== */}

        <section
          className="hajjan-section"
          aria-labelledby="hajjan-goods-title"
        >
          <h2
            className="hajjan-section__title"
            id="hajjan-goods-title"
          >
            GOODS &amp; DETAIL PAGE
          </h2>


          {/* FEATURED GOODS - 3종 먼저 */}

          <div className="hajjan-featured-list">
            {featured.map((item, index) => (
              <article
                className={`hajjan-featured ${
                  index % 2 === 1
                    ? 'hajjan-featured--reverse'
                    : ''
                }`}
                key={item.product.id}
              >
                <div className="hajjan-featured__media">
                  <HImage
                    file={item.product.image}
                    alt={item.product.alt}
                    onOpen={openImage}
                    onDetail={() => setActiveDetail(item.product)}
                  />
                </div>

                <div className="hajjan-featured__copy">
                  <span className="hajjan-feature__eyebrow">
                    {item.eyebrow}
                  </span>

                  <h3>{item.product.name}</h3>

                  <p className="hajjan-featured__hook">
                    {item.hook}
                  </p>

                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      {paragraph}
                    </p>
                  ))}

                  <button
                    type="button"
                    className="hajjan-detail-action"
                    onClick={() => setActiveDetail(item.product)}
                  >
                    상세페이지 전체 보기

                  </button>
                </div>
              </article>
            ))}
          </div>

{/* MORE GOODS */}
<div className="hajjan-all-goods">
  <div className="hajjan-all-goods__heading">
    <h3>MORE GOODS</h3>
<p>
  추가로 작업한 2종의 굿즈입니다.
  <br />
  각 상품의 이미지를 클릭하면 상세페이지 전체를 확인할 수 있습니다.
</p>
  </div>

  <div className="hajjan-goods-grid">
    {products.slice(3).map((product) => (
      <article
        className="hajjan-product"
        key={product.id}
      >
        <HImage
          file={product.image}
          alt={product.alt}
          onOpen={openImage}
          onDetail={() => setActiveDetail(product)}
          className="hajjan-product__image"
        />
          <span className="hajjan-product__category">
            {product.category}
          </span>
          <h3>{product.name}</h3>
      </article>
    ))}
  </div>
</div>

        </section>

        {/* ========================================
            04. COMMUNITY DEVELOPMENT
        ======================================== */}

        <section
          className="hajjan-section"
          aria-labelledby="hajjan-community-title"
        >
          <h2
            className="hajjan-section__title"
            id="hajjan-community-title"
          >
            COMMUNITY DEVELOPMENT
          </h2>

          <div className="hajjan-community">
            <div className="hajjan-community__intro">
              <h3>
                커뮤니티 3개 화면을
                PC·모바일에 맞춰 구현했습니다.
              </h3>

              <p>
                팀 디자인 시안을 바탕으로
                목록, 게시글 상세, 글쓰기 화면을
                React로 구현했습니다.
                목록 화면에는 카테고리 필터,
                검색, 정렬, 페이지네이션 기능을 적용했습니다.
              </p>
            </div>

            <div className="hajjan-community__screens hajjan-community__screens--three">
              {communityScreens.map((screen) => (
                <article
                  className="hajjan-community__card"
                  key={screen.title}
                >
                  <div className="hajjan-community__device-pair">                  
                    <HImage
                      file={screen.desktop}
                      alt={`${screen.title} PC React 구현 화면`}
                      onOpen={(file, alt) =>
                        setLightbox({
                          file,
                          alt,
                          isCommunityFullPage: true,
                        })
                      }
                    />
                    <HImage
                      file={screen.mobile}
                      alt={`${screen.title} 모바일 React 구현 화면`}
                      onOpen={(file, alt) =>
                        setLightbox({
                          file,
                          alt,
                          isCommunityFullPage: true,
                          isCommunityMobile: true,
                        })
                      }
                    />
                  </div>
                  <h3>{screen.title}</h3>
                  <p>{screen.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================
            05. FIGMA SCREEN WORK
        ======================================== */}

        <section
          className="hajjan-section"
          aria-labelledby="hajjan-figma-title"
        >
          <h2
            className="hajjan-section__title"
            id="hajjan-figma-title"
          >
            FIGMA SCREEN WORK
          </h2>

          <p className="hajjan-section__lead">
            팀 프로젝트의 디자인 시안을 바탕으로 
            PC 4개 화면(홈·커뮤니티 메인·로그인·회원가입)과 모바일 2개 화면(커뮤니티 메인·상세)을 Figma로 제작했습니다.
          </p>

          <h3 className="hajjan-figma__label">
            DESKTOP SCREEN
          </h3>

          <div className="hajjan-figma-desktop-grid">
            {desktopFigma.map((screen) => (
              <figure
                className="hajjan-figma-screen"
                key={screen.title}
              >
                <HImage
                  file={screen.file}
                  alt={`${screen.title} PC Figma 화면`}
                  onOpen={openImage}
                />

                <figcaption>
                  {screen.title}
                </figcaption>
              </figure>
            ))}
          </div>

          <h3 className="hajjan-figma__label hajjan-figma__label--mobile">
            MOBILE SCREEN
          </h3>

          <div className="hajjan-figma-mobile-grid">
            {mobileFigma.map((screen) => (
              <figure
                className="hajjan-figma-screen"
                key={screen.title}
              >
                <HImage
                  file={screen.file}
                  alt={`${screen.title} 모바일 Figma 화면`}
                  onOpen={(file, alt) =>
                    setLightbox({
                      file,
                      alt,
                      isMobileFigma: true,
                    })
                  }
                />

                <figcaption>
                  {screen.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ========================================
            FOOTER
        ======================================== */}

        <footer className="hajjan-detail__footer">
          <a
            className="hajjan-detail__back hajjan-detail__back--bottom"
            href="/#project"
            onClick={backToPortfolio}
          >
            <span aria-hidden="true">‹</span>
            BACK TO PROJECT
          </a>
        </footer>
      </div>

      {/* BACK TO TOP */}

      <button
        type="button"
        className={`hajjan-top ${showTop ? 'is-visible' : ''}`}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
              '(prefers-reduced-motion: reduce)'
            ).matches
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
      className={`hajjan-lightbox${
          lightbox.isMobileFigma
            ? ' hajjan-lightbox--figma-mobile'
            : ''
        }${
          lightbox.isCommunityFullPage
            ? ' hajjan-lightbox--community-full'
            : ''
        }${
          lightbox.isCommunityMobile
            ? ' hajjan-lightbox--community-mobile'
            : ''
        }`}

        role="presentation"
        onClick={() => setLightbox(null)}
      >
          <div
            className="hajjan-lightbox__content"
            role="dialog"
            aria-modal="true"
            aria-label="이미지 확대 보기"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="hajjan-lightbox__close"
              onClick={() => setLightbox(null)}
              aria-label="이미지 확대 닫기"
            >
              ×
            </button>

            <img
              src={`${imageRoot}${lightbox.file}`}
              alt={lightbox.alt}
            />
          </div>
        </div>
      )}

      {/* FULL DETAIL PAGE MODAL */}

      {activeDetail && (
        <div
          className="hajjan-detail-modal"
          role="presentation"
          onClick={() => setActiveDetail(null)}
        >
          <section
            className="hajjan-detail-modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hajjan-detail-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="hajjan-detail-modal__header">
              <div>
                <span>FULL DETAIL PAGE</span>

                <h2 id="hajjan-detail-modal-title">
                  {activeDetail.name}
                </h2>
              </div>

              <button
                type="button"
                className="hajjan-detail-modal__close"
                onClick={() => setActiveDetail(null)}
                aria-label="상세페이지 닫기"
              >
                ×
              </button>
            </header>

            <div className="hajjan-detail-modal__body">
              {activeDetail.detail.includes('-small.') && (
                <p className="hajjan-detail-modal__notice">
                  현재 저해상도 전체 미리보기입니다.
                  고화질 원본으로 교체하면
                  상세페이지 내용을 선명하게 볼 수 있습니다.
                </p>
              )}

              <img
                src={`${imageRoot}${activeDetail.detail}`}
                alt={`${activeDetail.name} 상세페이지 전체`}
              />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
