import { Arrow, Brand } from "./Navbar";

export default function Footer() {
  return (
    <footer className="section-wrap site-footer">
      <Brand />
      <p>Independent software engineering · {new Date().getFullYear()}</p>
      <a className="site-footer__top" href="#home">
        Back to top <Arrow />
      </a>
    </footer>
  );
}
