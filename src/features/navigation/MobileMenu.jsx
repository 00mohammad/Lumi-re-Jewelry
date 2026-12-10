import { navLinks } from "../../constants/navigation.js";

// Primary navigation (also used as the mobile menu)
export default function MobileMenu({ isOpen, onNavigate }) {
  return (
    <nav
      id="primary-navigation"
      aria-label="Primary navigation"
      className={isOpen ? "is-open" : undefined}
    >
      <ul>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={onNavigate}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
