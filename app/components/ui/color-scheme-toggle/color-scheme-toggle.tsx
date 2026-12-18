import { Sun, Moon } from "lucide-react";
import { useColorScheme } from "@dazl/color-scheme/react";
import styles from "./color-scheme-toggle.module.css";

export function ColorSchemeToggle() {
  const { resolvedScheme, setColorScheme } = useColorScheme();

  const toggleScheme = () => {
    setColorScheme(resolvedScheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      className={styles.toggle}
      onClick={toggleScheme}
      aria-label={`Switch to ${resolvedScheme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${resolvedScheme === "dark" ? "light" : "dark"} mode`}
    >
      <span className={styles.iconWrapper}>
        <Sun className={styles.sunIcon} data-visible={resolvedScheme === "light"} />
        <Moon className={styles.moonIcon} data-visible={resolvedScheme === "dark"} />
      </span>
    </button>
  );
}
