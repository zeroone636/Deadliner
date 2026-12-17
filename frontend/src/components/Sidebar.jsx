import lightning from "../img/lightning.svg";
import folder from "../img/folder.svg";
import calendar from "../img/calendar.svg";
import coolicon from "../img/coolicon.svg";
import setting from "../img/setting.svg";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Sidebar.css";

export function Sidebar({ onCatalog, onNotification, onCalendar, onSettings }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const CATALOG_ITEMS = [
    {
      path: "/catalog",
      label: "Каталог",
      click: onCatalog,
      img: folder,
    },
    {
      path: "/notification",
      label: "Напоминания",
      click: onNotification,
      img: coolicon,
    },
    {
      path: "/calendar",
      label: "Календарь",
      click: onCalendar,
      img: calendar,
    },
    {
      path: "/settings",
      label: "Настройки",
      click: onSettings,
      img: setting,
    },
  ];

  return (
    <aside className={`sidebar ${menuOpen ? "is-open" : ""}`}>
      <div className="sidebar__top">
        <div className="logo">DeadLiner</div>
        <button
          className="burger"
          type="button"
          aria-label="Меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <nav className="nav">
        {CATALOG_ITEMS.map((item) => (
          <button
            key={item.path}
            className={`cats__item ${item.path === pathname ? "is-active" : ""}`}
            disabled={item.path === pathname}
            onClick={item.click}
          >
            <img src={item.img} alt="" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="promo">
        <img className="promo__bolt" src={lightning} alt="" />
        <span className="promo__muted">Следите за сроками</span>
        <p className="promo__accent">И будьте спокойны</p>
      </div>
    </aside>
  );
}
