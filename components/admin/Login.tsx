"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Radio,
  Zap,
} from "lucide-react";
import { AdminBrand } from "./Brand";

export function Login({
  configured,
  development,
}: {
  configured: boolean;
  development: boolean;
}) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const result = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = await result.json();
      if (!result.ok) throw new Error(body.error);
      router.replace("/admin");
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Try again.",
      );
      setPending(false);
    }
  }
  return (
    <div className="admin-login">
      <div className="admin-login-story">
        <Link href="/" aria-label="Flash 4K home">
          <AdminBrand />
        </Link>
        <div>
          <span className="admin-eyebrow">
            <Radio size={14} /> YOUR BRAND. IN FOCUS.
          </span>
          <h1>
            A clearer view.
            <br />
            <span>Ahead of the curve.</span>
          </h1>
          <p>
            One workspace for your audience, your content, and everything that
            keeps Flash 4K moving.
          </p>
          <div className="admin-login-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
            <Zap size={42} fill="currentColor" />
          </div>
        </div>
        <small>
          FLASH 4K IPTV <span>THE NEXT FRAME.</span>
        </small>
      </div>
      <div className="admin-login-form">
        <div className="admin-login-card">
          <span className="admin-icon-box">
            <LockKeyhole size={21} />
          </span>
          <p className="admin-eyebrow">THE WORKSPACE</p>
          <h2>{configured ? "Welcome back." : "Let’s get connected."}</h2>
          <p className="admin-muted">
            {configured
              ? "Sign in to your Flash 4K control center."
              : "Your dashboard is ready. Connect your database and set your admin credentials to start."}
          </p>
          {configured ? (
            <form onSubmit={submit}>
              <label className="admin-field">
                Admin password
                <div className="admin-password">
                  <input
                    autoComplete="current-password"
                    type={visible ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    autoFocus
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    aria-label={visible ? "Hide password" : "Show password"}
                    onClick={() => setVisible(!visible)}
                  >
                    {visible ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </label>
              {error && (
                <p className="admin-alert error" role="alert">
                  {error}
                </p>
              )}
              <button className="admin-button primary" disabled={pending}>
                {pending ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <>
                    Enter workspace <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <>
              <ol className="admin-setup-steps">
                <li>Add a Postgres database connection.</li>
                <li>Set your private admin credentials.</li>
                <li>Run the database setup command.</li>
              </ol>
              <p className="admin-muted text-sm">
                Setup instructions are in the project README.
              </p>
              {development && (
                <Link className="admin-button primary" href="/admin/preview">
                  Explore the workspace <ArrowRight size={16} />
                </Link>
              )}
            </>
          )}
          <Link href="/" className="admin-back">
            <ArrowLeft size={14} /> Back to the website
          </Link>
          <div className="admin-login-foot">
            <span className="admin-status-dot" /> Private workspace · Secure
            access
          </div>
        </div>
      </div>
    </div>
  );
}
