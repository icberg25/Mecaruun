"use client";

interface TopBarProps {
  title: string;
  userEmail?: string | null;
  hasNotifications?: boolean;
}

export function TopBar({ title, userEmail, hasNotifications = false }: TopBarProps) {
  const initial = userEmail
    ? userEmail.charAt(0).toUpperCase()
    : "?";

  return (
    <header className="bg-white border-b border-gray-200 h-14 flex items-center justify-between px-6 sticky top-0 z-30">
      <h1 className="text-base font-semibold text-gray-900 truncate">{title}</h1>

      <div className="flex items-center gap-3">
        {/* Notification indicator */}
        <div className="relative">
          <button
            className="w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
            aria-label="Notifications"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
          </button>
          {hasNotifications && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white" />
          )}
        </div>

        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white select-none"
          style={{ backgroundColor: "#0f1e35" }}
          title={userEmail ?? undefined}
        >
          {initial}
        </div>
      </div>
    </header>
  );
}
