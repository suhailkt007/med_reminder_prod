"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import SocketReminderClient from "./socket-reminder-client";

const navItems = [
  { href: "/about", label: "About", icon: "01" },
  { href: "/reminders", label: "Set Reminder", icon: "02" },
  { href: "/support", label: "Support", icon: "03" },
  { href: "/feedback", label: "Feedback", icon: "04" }
];

export default function DashboardShell({ title, subtitle, children, cta }) {
  const pathname = usePathname();
  const router = useRouter();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const token = window.localStorage.getItem("token");

    if (!token) {
      router.replace("/auth");
    }
  }, [router]);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  function handleLogout() {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("userId");
    router.push("/auth");
  }

  return (
    <div className="app-frame">
      {navOpen ? <button className="sidebar-overlay" onClick={() => setNavOpen(false)} type="button" /> : null}

      <div className="page-shell">
        <aside className={`sidebar${navOpen ? " open" : ""}`}>
          <div className="sidebar-inner">
            <div className="brand">
              <Image alt="Med Reminder" src="/photos/medo.png" width={58} height={58} />
              <div className="brand-copy">
                <span>Daily care platform</span>
                <strong>Med Reminder</strong>
              </div>
            </div>

            <div className="sidebar-blurb">
              <p className="sidebar-eyebrow">Care dashboard</p>
              <p className="sidebar-copy">Track medication plans, get live alerts, and keep every schedule in one place.</p>
            </div>

            <nav className="nav-links">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link${pathname === item.href ? " active" : ""}`}
                >
                  <span className="nav-index">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}

              <button className="nav-link logout-link" onClick={handleLogout} type="button">
                <span className="nav-index">05</span>
                <span>Log Out</span>
              </button>
            </nav>
          </div>
        </aside>

        <main className="main-panel">
          <div className="topbar">
            <div className="topbar-main">
              <button className="menu-button" onClick={() => setNavOpen(true)} type="button">
                <span />
                <span />
                <span />
              </button>

              <div className="heading-group">
                <p className="subtle topbar-label">{subtitle}</p>
                <h1>{title}</h1>
              </div>
            </div>

            <div className="topbar-actions">{cta}</div>
          </div>

          {children}
          <SocketReminderClient />
        </main>
      </div>
    </div>
  );
}
