import avatar from "../img/user.svg";

export default function AccountMenu({ user, loggingOut, onLogout, onLogin, error }) {
  return (
    <>
      {error && <span className="auth-error" role="alert">{error}</span>}
      {user ? (
        <>
          <span>{user.username}</span>
          <button type="button" onClick={onLogout} disabled={loggingOut}>
            {loggingOut ? "Выходим…" : "Выйти"}
          </button>
        </>
      ) : (
        <button type="button" className="avatar" aria-label="Войти в аккаунт" onClick={onLogin}>
          <span className="avatar__circle"><img src={avatar} alt="" /></span>
        </button>
      )}
    </>
  );
}
