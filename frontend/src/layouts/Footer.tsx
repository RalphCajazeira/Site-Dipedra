import { NavLink } from "react-router-dom";

import { contactDetails, siteNavigation } from "@/shared/config/site";
import styles from "./Footer.module.scss";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.branding}>
          <strong>Dipedra</strong>
          <p>Mármores, granitos e quartzitos: o elo entre a natureza e a alta arquitetura.</p>
        </div>

        <nav className={styles.links} aria-label="Links do rodapé">
          {siteNavigation.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.contact}>
          <a href={contactDetails.phone.href}>{contactDetails.phone.display}</a>
          <a href={contactDetails.email.href}>{contactDetails.email.display}</a>
          <span>{contactDetails.address}</span>
        </div>

        <button className={styles.backToTop} onClick={scrollToTop} type="button">
          Voltar ao topo
        </button>
      </div>

      <p className={styles.copy}>&copy; {new Date().getFullYear()} Dipedra. Todos os direitos reservados.</p>
    </footer>
  );
}
