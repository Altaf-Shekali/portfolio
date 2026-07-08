export type NavItem = { id: string; label: string };

// `id` must match each <section id="..."> so scroll-spy + smooth scroll line up.
export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "yaqzan", label: "Yaqzan" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];
