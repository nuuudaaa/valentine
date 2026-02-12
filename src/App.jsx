import { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";

export default function App() {
  // TODO: Для финального экрана добавь свой файл в /public/comics/final-cover.jpg
  const finalCoverImage = "/comics/final-cover.jpg";

  // TODO: Замени названия глав и пути к своим изображениям в /public/comics.
  const chapters = useMemo(
    () => [
      { id: 1, title: "Глава 1. Москва", image: "/comics/comic-1.jpg" },
      { id: 2, title: "Глава 2. Возвращение", image: "/comics/comic-2.jpg" },
      { id: 3, title: "Глава 3. 01.04.2024", image: "/comics/comic-3.jpg" },
      { id: 4, title: "Глава 4. Уезд в лагерь(", image: "/comics/comic-4.jpg" },
      { id: 5, title: "Глава 5. Моря", image: "/comics/comic-5.jpg" },
      { id: 6, title: "Глава 6. Нежная ночь в отеле", image: "/comics/comic-6.jpg" },
      { id: 7, title: "Глава 7. 14 февраля", image: "/comics/comic-7.jpg" },
      { id: 8, title: "Глава 8. OG БУБА", image: "/comics/comic-8.jpg" },
      { id: 9, title: "Глава 9. Настоящее", image: "/comics/comic-9.jpg" },
    ],
    []
  );

  const scrollerRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState(chapters[0]?.title ?? "");
  const [activeChapterIndex, setActiveChapterIndex] = useState(1);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [transitionActive, setTransitionActive] = useState(false);
  const [introActive, setIntroActive] = useState(true);
  const [now, setNow] = useState(() => Date.now());

  const relationshipStart = useMemo(() => new Date(2024, 3, 1, 0, 0, 0).getTime(), []);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timerId);
  }, []);

  const relationshipDuration = useMemo(() => {
    const diff = Math.max(0, now - relationshipStart);
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${days} дн ${String(hours).padStart(2, "0")} ч ${String(minutes).padStart(
      2,
      "0"
    )} мин ${String(seconds).padStart(2, "0")} сек`;
  }, [now, relationshipStart]);

  const secondProgress = useMemo(() => {
    const diff = Math.max(0, now - relationshipStart);
    const seconds = Math.floor(diff / 1000) % 60;
    return ((seconds + 1) / 60) * 100;
  }, [now, relationshipStart]);

  useEffect(() => {
    const sections = document.querySelectorAll(".snap-section");
    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!mostVisible) {
          return;
        }

        const kind = mostVisible.target.getAttribute("data-kind");
        if (kind !== "chapter") {
          setIntroActive(true);
          setOverlayVisible(false);
          return;
        }

        const nextTitle = mostVisible.target.getAttribute("data-title") || "";
        const nextIndex = Number(mostVisible.target.getAttribute("data-index") || "1");
        if (nextTitle === activeChapter && overlayVisible) {
          return;
        }

        setIntroActive(false);
        setTransitionActive(true);
        setOverlayVisible(false);
        window.setTimeout(() => {
          setActiveChapter(nextTitle);
          setActiveChapterIndex(nextIndex);
          setOverlayVisible(true);
        }, 120);
        window.setTimeout(() => {
          setTransitionActive(false);
        }, 280);
      },
      { threshold: [0.4, 0.6, 0.8] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [activeChapter, overlayVisible]);

  const scrollToChapters = () => {
    const firstChapter = document.getElementById("chapter-1");
    if (!firstChapter || !scrollerRef.current) {
      return;
    }
    scrollerRef.current.scrollTo({ top: firstChapter.offsetTop, behavior: "smooth" });
  };

  const scrollToStart = () => {
    if (!scrollerRef.current) {
      return;
    }
    scrollerRef.current.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="page">
      <div className={`chapter-fade ${transitionActive ? "is-active" : ""}`} aria-hidden="true" />

      <div className={`chapter-overlay ${overlayVisible ? "is-visible" : ""}`}>
        <p>{activeChapter}</p>
      </div>

      <aside className={`story-progress ${introActive ? "" : "is-visible"}`} aria-hidden="true">
        <div className="story-progress-line">
          <span style={{ height: `${(activeChapterIndex / chapters.length) * 100}%` }} />
        </div>
        <p>
          {String(activeChapterIndex).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
        </p>
      </aside>

      <main ref={scrollerRef} className="scroller" aria-label="Лента комиксов">
        <section className="intro snap-section" data-kind="intro" aria-label="Вступление">
          <img className="intro-cover" src={chapters[0].image} alt="" aria-hidden="true" />
          <div className="intro-vignette" aria-hidden="true" />
          <div className="intro-content">
            <p className="intro-date">14 февраля</p>
            <h1>Лента нашей истории</h1>
            <p className="intro-subtitle">Листай вниз и смотри главы одну за другой.</p>
            <button className="intro-button" type="button" onClick={scrollToChapters}>
              Открыть комиксы
            </button>
          </div>
        </section>

        {chapters.map((chapter) => (
          <section
            key={chapter.id}
            id={`chapter-${chapter.id}`}
            className="chapter snap-section"
            data-kind="chapter"
            data-title={chapter.title}
            data-index={chapter.id}
            aria-label={chapter.title}
          >
            <span className="chapter-number" aria-hidden="true">
              {String(chapter.id).padStart(2, "0")}
            </span>
            <img src={chapter.image} alt={chapter.title} loading={chapter.id <= 2 ? "eager" : "lazy"} />
          </section>
        ))}

        <section className="final-screen snap-section" data-kind="final" aria-label="Финал">
          <img className="final-cover" src={finalCoverImage} alt="" aria-hidden="true" />
          <div className="final-vignette" aria-hidden="true" />
          <div className="final-screen-content">
            <p className="final-date">14 февраля</p>
            <h2>01.04.2024 - ∞ ♡</h2>
            <button className="final-button" type="button" onClick={scrollToStart}>
              Вернуться в начало
            </button>
          </div>
          <div className="final-timer-bar" aria-live="polite">
            <p className="final-timer-label">Мы вместе</p>
            <p className="final-timer-value">{relationshipDuration}</p>
            <div className="final-timer-progress" aria-hidden="true">
              <span style={{ width: `${secondProgress}%` }} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
