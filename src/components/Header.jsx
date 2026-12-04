import React from "react";
import styles from "./Header.module.css";
import logoImg from "../assets/logo.svg";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src={logoImg} alt="Logo" />
      </div>
      <nav className={styles.nav}>
        <a href="#main" className={styles.link}>
          Главная
        </a>
        <a href="#music" className={styles.link}>
          Музыка
        </a>
        <a href="#communities" className={styles.link}>
          Сообщества
        </a>
        <a href="#friends" className={styles.link}>
          Друзья
        </a>
      </nav>
    </header>
  );
};

export default Header;
