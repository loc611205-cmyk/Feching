"use client";

import { useFormStatus } from "react-dom";

export default function Button({ label }) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Đang lưu..." : label}
    </button>
  );
}
