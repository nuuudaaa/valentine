import useReveal from '../hooks/useReveal';
import styles from '../styles/LoveReasons.module.css';

const reasons = [
  'Ты превращаешь обычный день в сцену, которую хочется пересматривать.',
  'С тобой даже тишина звучит красиво и уверенно.',
  'Ты сильная и нежная одновременно, и это восхищает.',
  'Ты умеешь поддержать в момент, когда весь мир шумит.',
  'С тобой хочется строить не планы, а целую жизнь.',
  'Ты мой любимый сюжет, который не заканчивается.'
];

export default function LoveReasons() {
  const { ref, isVisible } = useReveal(0.18);

  return (
    <section
      ref={ref}
      className={`${styles.section} ${isVisible ? styles.visible : ''}`}
      aria-labelledby="reasons-title"
    >
      <h2 id="reasons-title">Причины, почему я тебя люблю</h2>
      <div className={styles.grid}>
        {reasons.map((reason, index) => (
          <article key={reason} className={styles.reasonCard}>
            <span className={styles.badge}>#{index + 1}</span>
            <p>{reason}</p>
          </article>
        ))}
      </div>
    </section>
  );
}