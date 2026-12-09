
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/api";

const NotificationContext = createContext(null);

export function NotificationProvider({ children, enabled = false }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refreshNotifications = useCallback(async () => {
    if (!enabled) return;

    setLoading(true);

    try {
      const data = await api.get("/customer/notifications");

      setNotifications(data.notifications || []);
      setUnreadCount(
        data.unread_count ??
        (data.notifications || []).filter((item) => !item.is_read).length
      );
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load notifications.");
    } finally {
      setLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    refreshNotifications();

    const interval = setInterval(refreshNotifications, 30000);

    return () => clearInterval(interval);
  }, [enabled, refreshNotifications]);

  const markAsRead = async (notificationId) => {
    await api.patch(
      `/customer/notifications/${notificationId}/read`
    );

    await refreshNotifications();
  };

  const markAllAsRead = async () => {
    await api.patch("/customer/notifications/read-all");
    await refreshNotifications();
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        loading,
        error,
        refreshNotifications,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotifications must be used inside NotificationProvider."
    );
  }

  return context;
}
