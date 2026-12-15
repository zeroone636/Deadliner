import setting from "../img/setting.svg"
import logout from "../img/login.svg"
import user0 from "../img/user.svg"
import React, { useState, useRef, useEffect } from "react";
import setting from "../img/setting.svg";
import Settings from "./Settings"
import logout from "../img/login.svg";
import user0 from "../img/user.svg";
import { useState } from "react";
import "./profile.css";

export default function Profile() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const user = {
    login: "your_username",
    email: "your@email.com",
    password: "••••••••••••"
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="header" ref={menuRef}>
      <button
        className="avatar-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <img src={user0} alt="Avatar" />
      </button>

      {isOpen && (
        <div className="dropdown">

          <div className="user-info">
            <img src={user0} alt="Avatar" />
            <div className="user-details">
              <strong>{user.login}</strong>
              <span>{user.password}</span>
            </div>
          </div>

          
<div className="separator" />

{/* Настройки */}
<button
  className="menu-item"
  onClick={() => alert("Настройки")}
>
  <img class="menu-icon" src={setting} alt="" />
  Настройки
</button>


        <div className="separator" />

{/* Выход */}
        <button
        className="menu-item sign-out"
        onClick={() => alert("Выход из аккаунта")}
        >
          <img class = "menu-icon" src={logout} alt="" />
          Выйти
        </button>


        </div>
      )}
    </div>
  );
}