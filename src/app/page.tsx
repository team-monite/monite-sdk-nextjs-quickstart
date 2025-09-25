// no "use client" here
import styles from "./page.module.css";
import MoniteDash from "./components/MoniteDash";

export default function Home() {
  return (
    <div className={styles.page}>
      <MoniteDash />
    </div>
  );
}