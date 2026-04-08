import React, { useEffect, useState } from 'react';
import { Bell, X, Check, Trash2 } from 'lucide-react';
import * as api from '../api';

export default function NotificationPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Load notifications
  async function loadNotifications() {
    setLoading(true);
    try {
      const [notifs, count] = await Promise.all([
        api.getNotifications(),
        api.getUnreadCount(),
      ]);
      setNotifications(notifs || []);
      setUnreadCount(count?.unread || 0);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    }
    setLoading(false);
  }

  // Load on mount and refresh on interval
  useEffect(() => {
    loadNotifications();
    const interval = setInterval(loadNotifications, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  // Mark as read
  async function handleMarkRead(id) {
    try {
      await api.markNotificationRead(id);
      await loadNotifications();
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  }

  // Delete notification
  async function handleDelete(id) {
    try {
      await api.deleteNotification(id);
      await loadNotifications();
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  }

  // Mark all as read
  async function handleMarkAllRead() {
    try {
      await api.markAllNotificationsRead();
      await loadNotifications();
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  }

  return (
    <div className="relative">
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-[#7D8590] hover:text-[#E6EDF3] hover:bg-[#1C2333] rounded-lg transition-colors"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-[#0D1117] border border-[#2A3444] rounded-lg shadow-xl z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#2A3444]">
            <div className="flex items-center gap-2">
              <Bell size={16} className="text-[#F59E0B]" />
              <h3 className="font-semibold text-[#E6EDF3]">Notifications</h3>
              {unreadCount > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full font-medium">
                  {unreadCount}
                </span>
              )}
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-[#1C2333] rounded transition-colors"
            >
              <X size={16} className="text-[#7D8590]" />
            </button>
          </div>

          {/* Actions */}
          {unreadCount > 0 && (
            <div className="px-4 py-2 border-b border-[#2A3444]">
              <button
                onClick={handleMarkAllRead}
                className="text-xs text-[#F59E0B] hover:text-[#FCD34D] font-medium"
              >
                Mark all as read
              </button>
            </div>
          )}

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {loading && (
              <div className="p-4 text-center text-[#7D8590] text-sm">Loading...</div>
            )}
            {!loading && notifications.length === 0 && (
              <div className="p-8 text-center">
                <Bell size={32} className="mx-auto text-[#2A3444] mb-2" />
                <p className="text-[#7D8590] text-sm">No notifications</p>
              </div>
            )}
            {!loading &&
              notifications.map((notif) => (
                <div
                  key={notif._id}
                  className={`px-4 py-3 border-b border-[#2A3444] hover:bg-[#1C2333] transition-colors ${
                    !notif.read_status ? 'bg-[#1C2333]' : ''
                  }`}
                >
                  <div className="flex gap-3">
                    {/* Icon */}
                    <div
                      className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                        notif.read_status ? 'bg-[#2A3444]' : 'bg-[#F59E0B]'
                      }`}
                    />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#E6EDF3] line-clamp-1">
                        {notif.title || notif.message}
                      </p>
                      <p className="text-xs text-[#7D8590] mt-0.5 line-clamp-2">
                        {notif.message}
                      </p>
                      <p className="text-xs text-[#5A6372] mt-1">
                        {new Date(notif.created_at).toLocaleDateString()} at{' '}
                        {new Date(notif.created_at).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-1 flex-shrink-0">
                      {!notif.read_status && (
                        <button
                          onClick={() => handleMarkRead(notif._id)}
                          className="p-1 hover:bg-[#2A3444] rounded text-[#7D8590] hover:text-[#E6EDF3] transition-colors"
                          title="Mark as read"
                        >
                          <Check size={14} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(notif._id)}
                        className="p-1 hover:bg-red-500/20 rounded text-[#7D8590] hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="p-3 border-t border-[#2A3444] text-center">
              <a
                href="/dashboard/notifications"
                className="text-xs text-[#F59E0B] hover:text-[#FCD34D] font-medium"
              >
                View all notifications
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
