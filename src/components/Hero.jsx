import styles from '../styles/Hero.module.css';

export default function Hero() {
  return (
    <header className={styles.hero} aria-label="Главный экран">
      <div className={styles.blast} aria-hidden="true">
        <span>BAM!</span>
        <span>WOW!</span>
        <span>LOVE!</span>
      </div>

      <div className={styles.content}>
        <p className={styles.kicker}>Спецвыпуск ко Дню влюбленных</p>
        <h1>
          14 февраля.
          <br />
          Ты мой главный сюжет.
        </h1>
        <p className={styles.subtitle}>
          История в чернилах, где каждый кадр говорит о нас громче любых слов.
        </p>
        <div className={styles.actions}>
          <a className={styles.primaryBtn} href="#story" aria-label="Начать историю">
            Начать историю
          </a>
          <a className={styles.secondaryBtn} href="#gallery" aria-label="Смотреть галерею">
            Смотреть галерею
          </a>
        </div>
      </div>
    </header>
  );
}