import useReveal from '../hooks/useReveal';
import styles from '../styles/StoryTimeline.module.css';

const timeline = [
  {
    title: 'Глава 1. Первая встреча',
    text: 'На секунду город затих, и в этом кадре остались только ты и мой сбившийся ритм.'
  },
  {
    title: 'Глава 2. Наш первый смех',
    text: 'Мы смеялись так искренне, будто мир должен был понять: это уже не случайность.'
  },
  {
    title: 'Глава 3. Ночная прогулка',
    text: 'Фонари рисовали линии, а мы шли рядом как команда, которую не сломать.'
  },
  {
    title: 'Глава 4. Дом там, где ты',
    text: 'Я понял простую вещь: уют живет не в стенах, а в твоем голосе и тепле твоих рук.'
  },
  {
    title: 'Глава 5. 14 февраля',
    text: 'Сегодня я выбираю тебя снова: громко, смело и без финальных титров.'
  }
];

export default function StoryTimeline() {
  const { ref, isVisible } = useReveal(0.15);

  return (
    <section
      id="story"
      ref={ref}
      className={`${styles.section} ${isVisible ? styles.visible : ''}`}
      aria-labelledby="story-title"
    >
      <h2 id="story-title">Наша история</h2>
      <div className={styles.timeline}>
        {timeline.map((item, index) => (
          <article key={item.title} className={styles.card} aria-label={item.title}>
            <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}