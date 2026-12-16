import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { api } from "../api/axios";
import Login from "./components/Login";
import Registration from "./components/Registration";
import Catalog from "./components/Catalog";
import Notification from "./components/Notification";
import Calendar from "./components/Calendar";
import Settings from "./components/Settings";
import AddDocument from "./components/AddDocument";
import Notification_Add from "./components/notificationAdd";
import AccountMenu from "./components/AccountMenu";

function AppRoutes() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function checkSession() {
      try {
        const { data } = await api.get("/api/users/me", {
          signal: controller.signal,
        });
        if (!controller.signal.aborted) setUser(data.user);
      } catch (error) {
        if (controller.signal.aborted) return;

        if (error.response?.status === 401) {
          setUser(null);
        } else {
          setAuthError("Не удалось проверить сессию. Обновите страницу.");
        }
      } finally {
        if (!controller.signal.aborted) setCheckingSession(false);
      }
    }

    checkSession();
    return () => controller.abort();
  }, []);

  function handleAuthenticated(currentUser) {
    setUser(currentUser);
    setAuthError("");
    navigate("/catalog");
  }

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setAuthError("");

    try {
      await api.post("/api/users/logout");
      setUser(null);
      navigate("/");
    } catch {
      setAuthError("Не удалось выйти. Попробуйте ещё раз.");
    } finally {
      setLoggingOut(false);
    }
  }

  if (checkingSession) {
    return <p role="status">Проверяем сессию…</p>;
  }

  const ROUTES_PROPS = {
    onCatalog: () => navigate("/catalog"),
    onNotification: () => navigate("/notification"),
    onCalendar: () => navigate("/calendar"),
    onSettings: () => navigate("/settings"),
  };

  const accountMenu = (
    <AccountMenu
      user={user}
      onLogout={handleLogout}
      loggingOut={loggingOut}
      error={authError}
      onLogin={() => navigate("/login")}
    />
  );

  return (
    <Routes>
      <Route
        path="/catalog"
        element={
          <Catalog
            {...ROUTES_PROPS}
            onAdd={() => navigate("/add")}
            user={user}
            onLogout={handleLogout}
            loggingOut={loggingOut}
            authError={authError}
            accountMenu={accountMenu}
            onGuarantee={() => navigate("/guarantee")}
          />
        }
      />

      <Route
        path="/add"
        element={
          <AddDocument
            {...ROUTES_PROPS}
            onBack={() => navigate("/catalog")}
            onSubmit={() => navigate("/catalog")}
            accountMenu={accountMenu}
          />
        }
      />

      <Route
        path="/"
        element={
          <Registration
            onRegister={handleAuthenticated}
            onLogin={handleAuthenticated}
            onNavigate={(p) => {
              if (p === "catalog") navigate("/catalog");
            }}
            onLoginNavigate={() => navigate("/login")}
          />
        }
      />

      <Route
        path="/notification"
        element={
          <Notification
            {...ROUTES_PROPS}
            accountMenu={accountMenu}
            onAdd={() =>
              navigate("/notification/add", {
                state: { from: "/notification" },
              })
            }
          />
        }
      />

      <Route
        path="/notification/add"
        element={
          <Notification_Add
            {...ROUTES_PROPS}
            onBack={() => navigate(location.state?.from ?? "/notification")}
            accountMenu={accountMenu}
          />
        }
      />

      <Route
        path="/calendar"
        element={
          <Calendar
            {...ROUTES_PROPS}
            accountMenu={accountMenu}
            onAdd={() =>
              navigate("/notification/add", { state: { from: "/calendar" } })
            }
          />
        }
      />

      <Route
        path="/settings"
        element={
          <Settings
            {...ROUTES_PROPS}
            onRegister={handleAuthenticated}
            onLogin={handleAuthenticated}
            accountMenu={accountMenu}
          />
        }
      />

      <Route
        path="/login"
        element={
          <Login
            onLogin={handleAuthenticated}
            onRegisterNavigate={() => navigate("/register")}
          />
        }
      />

      <Route path="/register" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
