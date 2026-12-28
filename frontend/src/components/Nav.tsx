import { useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown, FolderGit2, Mail, Menu, User, Wrench, X } from "lucide-react";

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;
type Item = { label: string; href: string; icon: IconType; external?: boolean };
type Group = { key: string; label: string; items: Item[] };

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const GITHUB = "https://github.com/matifraza-dev";
const LINKEDIN = "https://www.linkedin.com/in/atif-raza-6346002b4/";

const GROUPS: Group[] = [
  {
    key: "work",
    label: "Work",
    items: [
      { label: "Experience", href: "#experience", icon: Briefcase },
      { label: "Projects", href: "#projects", icon: FolderGit2 },
      { label: "Free tools", href: "#tools", icon: Wrench },
    ],
  },
  {
    key: "about",
    label: "About",
    items: [
      { label: "About me", href: "#about", icon: User },
      { label: "Contact", href: "#contact", icon: Mail },
      { label: "GitHub", href: GITHUB, icon: GitHubIcon, external: true },
      { label: "LinkedIn", href: LINKEDIN, icon: LinkedInIcon, external: true },
    ],
  },
];

let preloaderDone = false;
if (typeof window !== "undefined") {
  window.addEventListener("preloader:done", () => {
    preloaderDone = true;
  });
}

function Row({ item, onClick }: { item: Item; onClick: () => void }) {
  const Icon = item.icon;
  const extra = item.external ? { target: "_blank", rel: "noreferrer" } : {};
  return (
    <a
      href={item.href}
      onClick={onClick}
      {...extra}
      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#E6EDF3]/90 hover:bg-white/5 transition-colors"
    >
      <Icon className="w-4 h-4 text-[#8B99A8]" strokeWidth={1.75} />
      {item.label}
    </a>
  );
}

function Bar({ floating, visible, ready }: { floating: boolean; visible: boolean; ready: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) {
      setOpen(null);
      setMobile(false);
    }
  }, [visible]);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(null);
        setMobile(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function close() {
    setOpen(null);
    setMobile(false);
  }

  const active = GROUPS.find((g) => g.key === open);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 inset-x-0 z-50 flex justify-center pointer-events-none px-3"
    >
      <div
        ref={ref}
        className="relative pointer-events-auto max-w-full"
        style={{ marginTop: floating ? 12 : 0 }}
      >
        {!floating && (
          <>
            <span
              aria-hidden
              className="absolute top-0 -left-5 w-5 h-5"
              style={{ background: "radial-gradient(circle at 0 100%, transparent 19px, #000 20px)" }}
            />
            <span
              aria-hidden
              className="absolute top-0 -right-5 w-5 h-5"
              style={{ background: "radial-gradient(circle at 100% 100%, transparent 19px, #000 20px)" }}
            />
          </>
        )}

        <motion.div
          layout
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
          style={
            floating
              ? { borderRadius: 28, boxShadow: "0 8px 30px rgba(0,0,0,0.25)" }
              : { borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }
          }
          className={"bg-black border-white/10 overflow-hidden " + (floating ? "border" : "border-x border-b")}
        >
          <div className="flex items-center gap-1 px-4 py-2">
            <a
              href="#top"
              onClick={close}
              className="font-display font-semibold tracking-tight text-[#E6EDF3] pr-3 md:pr-5 whitespace-nowrap"
            >
              Atif Raza
            </a>

            <nav className="hidden md:flex items-center gap-1">
              {GROUPS.map((g) => (
                <button
                  key={g.key}
                  type="button"
                  aria-expanded={open === g.key}
                  onClick={() => setOpen(open === g.key ? null : g.key)}
                  className={
                    "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm transition-colors " +
                    (open === g.key ? "ring-2 ring-[#EDE6D3] text-[#E6EDF3]" : "text-[#8B99A8] hover:text-[#E6EDF3]")
                  }
                >
                  {g.label}
                  <ChevronDown className={"w-3.5 h-3.5 transition-transform " + (open === g.key ? "rotate-180" : "")} />
                </button>
              ))}
            </nav>

            <a
              href="#contact"
              onClick={close}
              className="ml-2 md:ml-4 whitespace-nowrap font-mono text-sm px-4 py-1 rounded-full bg-[#3eb3e9] text-[#0a0a0a] font-medium outline outline-2 outline-offset-[3px] outline-[#3eb3e9] hover:outline-offset-[5px] transition-all duration-200"
            >
              Start a project
            </a>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => {
                setMobile(!mobile);
                setOpen(null);
              }}
              className="md:hidden ml-1 p-2 text-[#8B99A8] hover:text-[#E6EDF3]"
            >
              {mobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {active && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="hidden md:block border-t border-white/10 overflow-hidden"
              >
                <div key={active.key} className="grid grid-cols-2 gap-1 p-3 min-w-[460px]">
                  {active.items.map((item) => (
                    <Row key={item.label} item={item} onClick={close} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence initial={false}>
            {mobile && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="md:hidden border-t border-white/10 overflow-hidden"
              >
                <div className="p-3 min-w-[260px]">
                  {GROUPS.map((g) => (
                    <div key={g.key} className="mb-2">
                      <div className="px-3 pt-2 pb-1 font-mono text-[10px] tracking-[0.15em] text-[#8B99A8] uppercase">
                        {g.label}
                      </div>
                      {g.items.map((item) => (
                        <Row key={item.label} item={item} onClick={close} />
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.header>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (preloaderDone || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return undefined;
    }
    const show = () => setReady(true);
    window.addEventListener("preloader:done", show, { once: true });
    const t = window.setTimeout(show, 3000);
    return () => {
      window.removeEventListener("preloader:done", show);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    function onScroll() {
      setScrolled(true);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = (a.getAttribute("href") || "").slice(1);
      const el = id === "top" ? document.documentElement : document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const inNav = !!a.closest('header'); window.setTimeout(() => { (el as HTMLElement).style.scrollMarginTop = '96px'; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, inNav ? 260 : 0);
      
      history.replaceState(null, "", "#" + id);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <div
        style={{
          opacity: scrolled ? 0 : 1,
          visibility: scrolled ? "hidden" : "visible",
          transition: "opacity 300ms ease, visibility 0s linear " + (scrolled ? "300ms" : "0s"),
        }}
      >
        <Bar floating={false} visible={!scrolled} ready={ready} />
      </div>
      <div
        style={{
          opacity: scrolled ? 1 : 0,
          visibility: scrolled ? "visible" : "hidden",
          transition: "opacity 300ms ease, visibility 0s linear " + (scrolled ? "0s" : "300ms"),
        }}
      >
        <Bar floating visible={scrolled} ready={ready} />
      </div>
    </>
  );
}