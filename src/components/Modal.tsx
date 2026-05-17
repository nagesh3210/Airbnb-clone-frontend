"use client";

import { ReactNode } from "react";

interface ModalProps {
  isOpen?: boolean;

  onClose: () => void;

  title?: string;

  body?: ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  body,
}: ModalProps) {

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/50
      "
    >

      <div
        className="
          bg-white
          rounded-xl
          p-6
          w-full
          max-w-md
          relative
        "
      >

        <button
          onClick={onClose}
          className="
            absolute
            top-4
            right-4
            text-xl
          "
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-6">
          {title}
        </h2>

        {body}

      </div>

    </div>
  );
}