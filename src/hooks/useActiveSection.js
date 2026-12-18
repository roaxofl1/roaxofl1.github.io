import { useEffect, useState } from 'react';

/** 뷰포트 상단에 가까운 실제 섹션을 관찰합니다. 휠 이벤트는 사용하지 않습니다. */
export default function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(() => {
      const headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 72;
      const visible = sections.filter((section) => section.getBoundingClientRect().bottom > headerHeight + 1);
      const current = visible[0] || sections[sections.length - 1];
      if (current) setActiveSection(current.id);
    }, { root: null, threshold: [0, 0.01, 0.25, 0.5, 1] });

    sections.forEach((section) => observer.observe(section));
    // 초기 해시 진입 시에도 보이는 섹션 반영
    const initial = sections.find((section) => section.getBoundingClientRect().top <= window.innerHeight / 2 && section.getBoundingClientRect().bottom > window.innerHeight / 2);
    if (initial) setActiveSection(initial.id);
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}
