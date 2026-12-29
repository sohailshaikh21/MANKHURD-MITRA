"use client";

import { useEffect } from "react";

export default function Toast({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const id = window.setTimeout(onClose, 3000);
    return () => window.clearTimeout(id);
  }, [onClose]);

  return (
    <div
      role="status"
      className="fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-sm font-medium text-white shadow-lg md:bottom-auto md:left-auto md:right-6 md:top-6 md:translate-x-0"
    >
      {message}
    </div>
  );
}
