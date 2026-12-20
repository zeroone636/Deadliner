import { useState } from "react";
import avatar from "../img/user.svg";

export default function AccountMenu({
  user,
  loggingOut,
  onLogout,
  onLogin,
  error,
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {error && (
        <span className="auth-error" role="alert">
          {error}
        </span>
      )}
      {user ? (
        <>
          <button onClick={() => setOpen(!open)} className="avatar__button">
            <img
              src={avatar}
              alt=""
              className={`avatar__circle ${open ? "avatar__circle--active" : ""}`}
            />
          </button>
          {open ? (
            <>
              <div className="avatar__menu">
                <span className="avatar__user">{user.username}</span>
                <button
                  type="button"
                  onClick={onLogout}
                  disabled={loggingOut}
                  className="avatar__logout"
                >
                  {loggingOut ? "Выходим…" : "Выйти"}
                </button>
              </div>
            </>
          ) : (
            ""
          )}
        </>
      ) : (
        <button
          type="button"
          className="avatar"
          aria-label="Войти в аккаунт"
          onClick={onLogin}
        >
          <img src={avatar} alt="" />
        </button>
      )}
    </>
  );
}
