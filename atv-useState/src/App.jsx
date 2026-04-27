import styles from './App.module.css';
import { Exercicio1 } from './components/Exercicio1';
import { Exercicio2 } from './components/Exercicio2';
import { Exercicio3 } from './components/Exercicio3';

function App() {
    return (
        <main className={styles.mainContainer}>
            <header className={styles.header}>
                <h1>Laboratório de useEffect</h1>
                <p>Praticando Hooks no React</p>
            </header>

            <section className={styles.section}>
                <Exercicio1 />
            </section>

            <hr className={styles.divider} />

            <section className={styles.section}>
                <Exercicio2 />
            </section>

            <hr className={styles.divider} />

            <section className={styles.section}>
                <Exercicio3 />
            </section>
        </main>
    );
}

export default App;