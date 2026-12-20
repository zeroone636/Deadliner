import "./Header.css";

import notification from "../img/notification_outline_dot.svg";
import search from "../img/search.svg";

export function Header({
  query,
  setQuery,
  accountMenu,
  onNotification,
  searchEnable,
}) {
  return (
    <header className="topbar">
      {searchEnable ? (
        <label className="topbar__search">
          <input
            type="search"
            placeholder="Поиск..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <img src={search} alt="картинка поиска" />
        </label>
      ) : (
        ""
      )}

      <div className="topbar__right">
        <button
          className="topbar__bell"
          onClick={onNotification}
          aria-label="Уведомления"
        >
          <img src={notification} alt="картинка уведомлений" />
          <span className="bell__dot" />
        </button>

        {accountMenu}
      </div>
    </header>
  );
}
