import React, { useEffect, useState } from 'react';
import { Check, Trash2, Archive, Bell } from 'lucide-react';
import * as api from '../api';

export default function InboxPage() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all'); // all, unread, read
  const [loading, setLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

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

  useEffect(() => {
    loadNotifications();
  }, []);

  // Filter notifications
  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.read_status;
    if (filter === 'read') return n.read_status;
    return true;
  });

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

  const getTypeColor = (type) => {
    const colors = {
      grievance: 'text-blue-400 bg-blue-500/10',
      petition: 'text-purple-400 bg-purple-500/10',
      system: 'text-amber-400 bg-amber-500/10',
      admin: 'text-red-400 bg-red-500/10',
      milestone: 'text-green-400 bg-green-500/10',
    };
    return colors[type] || 'text-gray-400 bg-gray-500/10';
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#E6EDF3] flex items-center gap-2">
          <Bell size={28} className="text-[#F59E0B]" />
          Notifications
        </h1>
        <p className="text-[#7D8590] mt-2">
          {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All notifications read'}
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex gap-2 mb-4 items-center">
        <div className="flex gap-2">
          {['all', 'unread', 'read'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-[#F59E0B] text-[#0D1117]'
                  : 'bg-[#1C2333] text-[#7D8590] hover:bg-[#2A3444]'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="ml-auto px-3 py-1.5 bg-[#1C2333] text-[#F59E0B] hover:bg-[#2A3444] rounded-lg text-sm font-medium transition-colors"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Notifications List */}
      {loading ? (
        <div className="text-center py-8 text-[#7D8590]">Loading...</div>
      ) : filteredNotifications.length === 0 ? (
        <div className="text-center py-16">
          <Bell size={48} className="mx-auto text-[#2A3444] mb-4" />
          <p className="text-[#7D8590] text-lg">No notifications</p>
          <p className="text-[#5A6372] text-sm mt-1">
            {filter === 'all' ? 'You\'re all caught up!' : `No ${filter} notifications`}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredNotifications.map((notif) => (
            <div
              key={notif._id}
              className={`p-4 rounded-lg border transition-colors ${
                notif.read_status
                  ? 'bg-[#0D1117] border-[#2A3444] hover:border-[#3A4455]'
                  : 'bg-[#1C2333] border-[#3A4455] hover:border-[#4A5465]'
              }`}
            >
              <div className="flex gap-4">
                {/* Type Badge */}
                <div className={`px-2 py-1 rounded text-xs font-semibold ${getTypeColor(notif.type)} h-fit`}>
                  {notif.type.charAt(0).toUpperCase() + notif.type.slice(1)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[#E6EDF3] font-semibold">{notif.title || notif.message}</h3>
                    {!notif.read_status && (
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    )}
                  </div>

                  <p className="text-[#7D8590] text-sm mt-2 line-clamp-2">{notif.message}</p>

                  <div className="flex items-center gap-2 mt-3 text-xs text-[#5A6372]">
                    <span>
                      {new Date(notif.created_at).toLocaleDateString()} at{' '}
                      {new Date(notif.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  {!notif.read_status && (
                    <button
                      onClick={() => handleMarkRead(notif._id)}
                      className="p-2 text-[#7D8590] hover:text-[#E6EDF3] hover:bg-[#2A3444] rounded transition-colors"
                      title="Mark as read"
                    >
                      <Check size={18} />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notif._id)}
                    className="p-2 text-[#7D8590] hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
