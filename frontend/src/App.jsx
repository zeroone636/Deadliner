import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { api } from '../api/axios'
import Catalog from './components/Catalog'
import AddDocument from './components/AddDocument'
import Registration from './components/Registration'
import Notification from './components/notification'
import Calendar from './components/Calendar'
import Settings from './components/Settings'
import Notification_Add from './components/notification_Add'
import Login from './components/Login'
import Guarantee from './components/Guarantee'
import Recovery from './components/Recovery'
import Cards from './components/Cards'
import Contracts from './components/Contracts'
import Insurances from './components/Insurances'
import Other from './components/Other'

function AppRoutes() {
  const navigate = useNavigate();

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

  return (
    <Routes>
      <Route
        path="/catalog"
        element={
          <Guarantee
            onAdd={() => navigate("/add")}
            onRegister={() => navigate("/")}
            onNotification={() => navigate("/notification")}
            onSettings={() => navigate("/settings")}
            user={user}
            onLogout={handleLogout}
            loggingOut={loggingOut}
            authError={authError}
            onCalendar={() => navigate("/calendar")}
          />
        }
      />

      <Route
        path="/add"
        element={
          <AddDocument
            onBack={() => navigate("/catalog")}
            onSubmit={() => navigate("/catalog")}
            onRegister={() => navigate("/")}
            onNotification={() => navigate("/notification")}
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
            onNotification={() => navigate("/notification")}
            onCalendar={() => navigate("/calendar")}
            onSettings={() => navigate("/settings")}
            onLoginNavigate={() => navigate("/login")}
          />
        }
      />

      <Route
        path="/notification"
        element={
          <Notification
            onBack={() => navigate("/catalog")}
            onRegister={() => navigate("/")}
            onSettings={() => navigate("/settings")}
            onCalendar={() => navigate("/calendar")}
            onAdd={() => navigate("/notification/add")}
          />
        }
      />

      <Route
        path="/notification/add"
        element={
          <Notification_Add
            onBack={() => navigate("/catalog")}
            onRegister={() => navigate("/")}
            onSettings={() => navigate("/settings")}
            onNotification={() => navigate("/notification")}
          />
        }
      />

      <Route
        path="/calendar"
        element={
          <Calendar
            onBack={() => navigate("/catalog")}
            onRegister={() => navigate("/")}
            onSettings={() => navigate("/settings")}
            onNotification={() => navigate("/notification")}
            onAdd={() => navigate("/notification/add")}
          />
        }
      />

      <Route
        path="/settings"
        element={
          <Settings
            onRegister={handleAuthenticated}
            onLogin={handleAuthenticated}
            onBack={() => navigate("/catalog")}
            onNotification={() => navigate("/notification")}
            onCalendar={() => navigate("/calendar")}
            onSettings={() => navigate("/settings")}
            onRegistration={() => navigate("/")}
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
