"use client";

import { useWebSocket } from "@/components/websocket/WebSocketProvider";
import { useEffect, useState } from "react";
import { Bell, BellOff } from "lucide-react";
import { toast } from "sonner";

export default function NotificationBell() {
  const { isConnected, lastMessage } = useWebSocket();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!lastMessage) return;

    // This is the fix: batch state updates
    const timer = setTimeout(() => {
      if (lastMessage.type === "notification") {
        toast.success(lastMessage.data?.message || "New notification!");
        setUnreadCount((prev) => prev + 1);
      }

      if (lastMessage.type === "quiz_update") {
        toast.info("Quiz updated live!");
      }

      if (lastMessage.type === "user_online") {
        toast.info("A user just came online");
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [lastMessage]);

  const resetCount = () => setUnreadCount(0);

  return (
    <button
      onClick={resetCount}
      className="relative flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
    >
      <div className="relative">
        {isConnected ? (
          <Bell className="h-5 w-5 text-green-600" />
        ) : (
          <BellOff className="h-5 w-5 text-red-500" />
        )}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </div>
      <span className="text-xs font-medium hidden sm:block">
        {isConnected ? "Live" : "Offline"}
      </span>
    </button>
  );
}