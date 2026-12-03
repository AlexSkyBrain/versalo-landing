"use client";

import { FormEvent, useState } from "react";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [success, setSuccess] = useState(false);

  function validate() {
    let ok = true;
    if (!name.trim()) {
      setNameError("Please enter your name.");
      ok = false;
    } else {
      setNameError("");
    }

    if (!EMAIL_RE.test(email.trim())) {
      setEmailError("Enter a valid email address.");
      ok = false;
    } else {
      setEmailError("");
    }

    return ok;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) {
      setSuccess(false);
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "generate_lead", plan: "starter" });
    setSuccess(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mt-6 space-y-4"
      aria-describedby={success ? "signup-success" : undefined}
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (nameError) setNameError("");
            if (success) setSuccess(false);
          }}
          className="mt-1.5 w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-ink outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/20"
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "name-error" : undefined}
        />
        {nameError ? (
          <p id="name-error" className="mt-1.5 text-sm text-red-700" role="alert">
            {nameError}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError("");
            if (success) setSuccess(false);
          }}
          className="mt-1.5 w-full rounded-lg border border-sand bg-white px-3.5 py-2.5 text-ink outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/20"
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? "email-error" : undefined}
        />
        {emailError ? (
          <p id="email-error" className="mt-1.5 text-sm text-red-700" role="alert">
            {emailError}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={success}
        className="inline-flex w-full items-center justify-center rounded-lg bg-leaf px-4 py-3 text-sm font-semibold text-white transition hover:bg-leaf-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf disabled:cursor-default disabled:opacity-70"
      >
        {success ? "Starter request sent" : "Start Starter plan"}
      </button>

      {success ? (
        <p
          id="signup-success"
          className="rounded-lg bg-leaf/10 px-3 py-2 text-sm font-medium text-leaf-deep"
          role="status"
        >
          You&apos;re in. We&apos;ll email setup steps shortly.
        </p>
      ) : null}
    </form>
  );
}
