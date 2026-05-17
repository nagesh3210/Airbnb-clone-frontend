"use client";

import Modal from "./Modal";

import useLoginModal from "@/store/useLoginModal";
import useRegisterModal from "@/store/useRegisterModal";

export default function LoginModal() {
  const loginModal = useLoginModal();
  const registerModal = useRegisterModal();

  const bodyContent = (
    <div className="flex flex-col gap-4">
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
        Continue
      </button>
      <div className="text-center text-sm">
        Don&apos;t have an account?
        <span
          onClick={() => {
            loginModal.onClose();
            registerModal.onOpen();
          }}
          className="
      text-rose-500
      cursor-pointer
      ml-1
    "
        >
          Sign up
        </span>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={loginModal.isOpen}
      onClose={loginModal.onClose}
      title="Login"
      body={bodyContent}
    />
  );
}
