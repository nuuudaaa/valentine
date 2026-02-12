import useReveal from '../hooks/useReveal';
import styles from '../styles/Gallery.module.css';

const images = [
  { src: '/images/comic-1.jpg', alt: 'Комикс-кадр 1' },
  { src: '/images/comic-2.jpg', alt: 'Комикс-кадр 2' },
  { src: '/images/comic-3.jpg', alt: 'Комикс-кадр 3' },
  { src: '/images/comic-4.jpg', alt: 'Комикс-кадр 4' },
  { src: '/images/comic-5.jpg', alt: 'Комикс-кадр 5' },
  { src: '/images/comic-6.jpg', alt: 'Комикс-кадр 6' }
];

const fallbackImage =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 600'><rect width='900' height='600' fill='%230a0a0a'/><g fill='none' stroke='%23ededed' stroke-width='8'><rect x='38' y='38' width='824' height='524'/><path d='M38 38l824 524M862 38L38 562'/></g><text x='50%25' y='47%25' fill='%23f3f3f3' font-family='Arial, sans-serif' font-size='40' text-anchor='middle'>Добавьте свой комикс</text><text x='50%25' y='57%25' fill='%23c5c5c5' font-family='Arial, sans-serif' font-size='28' text-anchor='middle'>/public/images/comic-X.jpg</text></svg>";

export default function Gallery() {
  const { ref, isVisible } = useReveal(0.12);

  return (
    <section
      id="gallery"
      ref={ref}
      className={`${styles.section} ${isVisible ? styles.visible : ''}`}
      aria-labelledby="gallery-title"
    >
      <h2 id="gallery-title">Галерея кадров</h2>
      <p className={styles.note}>Положите свои изображения в `public/images` и сохраните имена `comic-1...6.jpg`.</p>
      <div className={styles.grid}>
        {images.map((image, index) => (
          <figure key={image.src} className={styles.figure}>
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = fallbackImage;
              }}
            />
            <figcaption>Панель {index + 1}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}