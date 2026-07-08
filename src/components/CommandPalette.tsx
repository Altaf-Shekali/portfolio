import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, CornerDownLeft, ArrowRight, FileText, Mail, Globe } from "lucide-react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon, YoutubeIcon } from "@/components/icons";

type Item = {
  id: string;
  label: string;
  hint: string;
  icon: ReactNode;
  action: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();

  const go = (id: string) => () => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };
  const openUrl = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");

  const items: Item[] = [
    ...navItems.map((n) => ({
      id: `nav-${n.id}`,
      label: n.label,
      hint: "Navigate",
      icon: <ArrowRight className="h-4 w-4" />,
      action: go(n.id),
    })),
    {
      id: "resume",
      label: "View Resume",
      hint: "Link",
      icon: <FileText className="h-4 w-4" />,
      action: openUrl(profile.links.resume),
    },
    {
      id: "github",
      label: "GitHub",
      hint: "Link",
      icon: <GithubIcon className="h-4 w-4" />,
      action: openUrl(profile.links.github),
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      hint: "Link",
      icon: <LinkedinIcon className="h-4 w-4" />,
      action: openUrl(profile.links.linkedin),
    },
    {
      id: "email",
      label: "Email me",
      hint: "Link",
      icon: <Mail className="h-4 w-4" />,
      action: () => (window.location.href = `mailto:${profile.links.email}`),
    },
    {
      id: "yaqzan",
      label: "Yaqzan Technologies",
      hint: "Link",
      icon: <Globe className="h-4 w-4" />,
      action: openUrl("https://yaqzantechnologies.online"),
    },
    {
      id: "inference-yt",
      label: "The Inference — YouTube",
      hint: "Link",
      icon: <YoutubeIcon className="h-4 w-4" />,
      action: openUrl("https://www.youtube.com/@TheInference-T"),
    },
  ];

  const filtered = items.filter((i) => i.label.toLowerCase().includes(query.trim().toLowerCase()));

  // Global open shortcut (⌘K / Ctrl+K) + custom trigger event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("cmdk:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cmdk:open", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => inputRef.current?.focus(), 10);
      return () => clearTimeout(t);
    }
    document.body.style.overflow = "";
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const run = (item: Item) => {
    setOpen(false);
    item.action();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const it = filtered[active];
      if (it) run(it);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center p-4 pt-[15vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onKeyDown}
            className="card relative z-10 w-full max-w-lg overflow-hidden p-0"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 shrink-0 text-faint" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or link…"
                aria-label="Search commands"
                className="w-full bg-transparent py-4 text-sm text-fg outline-none placeholder:text-faint"
              />
              <kbd className="hidden shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-faint sm:block">
                ESC
              </kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <div className="px-3 py-6 text-center text-sm text-faint">No matches.</div>
              )}
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => run(item)}
                  onMouseMove={() => setActive(i)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    active === i ? "bg-surface-2 text-fg" : "text-muted"
                  }`}
                >
                  <span className={active === i ? "text-accent" : "text-faint"}>{item.icon}</span>
                  <span className="flex-1">{item.label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-faint">
                    {item.hint}
                  </span>
                  {active === i && <CornerDownLeft className="h-3.5 w-3.5 text-faint" />}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
