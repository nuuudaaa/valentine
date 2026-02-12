import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import styles from '../styles/FinalMessage.module.css';

export default function FinalMessage() {
  const { ref, isVisible } = useReveal(0.2);
  const [open, setOpen] = useState(false);

  return (
    <section
      ref={ref}
      className={`${styles.section} ${isVisible ? styles.visible : ''}`}
      aria-labelledby="final-title"
    >
      <p className={styles.stamp}>Финальный разворот</p>
      <h2 id="final-title">Я люблю тебя громче любого «BAM!»</h2>
      <p>
        Ты мой любимый человек, мой ритм и моя тихая сила. Спасибо, что ты есть в каждом моем дне.
      </p>
      <button
        type="button"
        className={styles.button}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="surprise"
      >
        Открыть сюрприз
      </button>
      {open ? (
        <div id="surprise" className={styles.surprise}>
          Спойлер: я выбираю тебя сегодня, завтра и в каждой новой главе.
        </div>
      ) : null}
    </section>
  );
}