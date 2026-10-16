"use client";

import { useState } from "react";

export function DeleteButton({
  id,
  action,
  label,
}: {
  id: string;
  label: string;
  action: (id: string) => Promise<{ ok: false; message: string } | void>;
}) {
  const [message, setMessage] = useState("");

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        const confirmed = window.confirm("هل تريد الحذف؟");
        if (!confirmed) return;
        const result = await action(id);
        if (result && !result.ok) setMessage(result.message);
      }}
    >
      <button type="submit" className="min-h-11 text-sm text-error">
        {label}
      </button>
      {message ? <p className="text-sm text-error">{message}</p> : null}
    </form>
  );
}
