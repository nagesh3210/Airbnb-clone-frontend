"use client";

import Modal from "./Modal";

import useRegisterModal from "@/store/useRegisterModal";

export default function RegisterModal() {

  const registerModal = useRegisterModal();

  const bodyContent = (
    <div className="flex flex-col gap-4">

      <input
        placeholder="Name"
        className="
          border
          p-3
          rounded-lg
        "
      />

      <input
        placeholder="Email"
        className="
          border
          p-3
          rounded-lg
        "
      />

      <input
        type="password"
        placeholder="Password"
        className="
          border
          p-3
          rounded-lg
        "
      />

      <button
        className="
          bg-rose-500
          text-white
          py-3
          rounded-lg
          font-semibold
        "
      >
        Register
      </button>

    </div>
  );

  return (
    <Modal
      isOpen={registerModal.isOpen}
      onClose={registerModal.onClose}
      title="Create Account"
      body={bodyContent}
    />
  );
}