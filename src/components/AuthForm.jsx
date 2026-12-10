
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  loginUser,
  registerUser,
  resetPassword,
} from "../firebase/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  BookOpen,
  ArrowRight,
} from "lucide-react";

function friendlyError(err) {
  switch (err.code) {
    case "auth/email-already-in-use":
      return "This email is already registered. Please log in.";

    case "auth/weak-password":
      return "Password must be at least 6 characters.";

    case "auth/invalid-credential":
    case "auth/invalid-email":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Invalid email or password.";

    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";

    default:
      return err.message || "Something went wrong. Please try again.";
  }
}

export default function AuthForm({ mode }) {
  const isLogin = mode === "login";

  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setBusy(true);
    setFeedback(null);

    try {
      if (isLogin) {
        await loginUser(email.trim(), password, rememberMe);

        navigate(
          location.state?.from?.pathname || "/dashboard",
          { replace: true }
        );
      } else {
        await registerUser(email.trim(), password);

        setPassword("");

        setFeedback({
          type: "success",
          text: "Account created. Please verify your email before logging in.",
        });
      }
    } catch (err) {
      setFeedback({
        type: "error",
        text: friendlyError(err),
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleForgotPassword() {
    if (!email.trim()) {
      setFeedback({
        type: "error",
        text: "Enter your email address first.",
      });
      return;
    }

    setBusy(true);
    setFeedback(null);

    try {
      await resetPassword(email.trim());

      setFeedback({
        type: "success",
        text: "Password reset email sent. Please check your inbox.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: friendlyError(err),
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#080d1c] flex items-center justify-center px-4 py-10 text-white">

      <div className="w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-3xl border border-white/10 bg-[#111a30] shadow-2xl">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-linear-to-br from-[#22205a] via-[#25245e] to-[#111a30] p-12">

          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-500 p-3">
                <BookOpen size={25} />
              </div>

              <span className="text-2xl font-bold">
                Campus Workspace
              </span>
            </div>

            <div className="mt-24">
              <h1 className="text-4xl font-bold leading-tight">
                Your Academic
                <br />
                Library Starts Here.
              </h1>

              <p className="mt-5 max-w-sm leading-7 text-purple-100/70">
                Create and manage your personal study notes in a private campus workspace.
              </p>
            </div>
          </div>

          <p className="text-sm text-purple-100/50">
            Campus Workspace
          </p>
        </div>

        {/* Right Section */}
        <div className="flex items-center justify-center p-7 sm:p-12">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-8 flex items-center gap-3 md:hidden">
              <div className="rounded-xl bg-purple-600 p-3">
                <BookOpen size={23} />
              </div>

              <span className="text-2xl font-bold">
                Campus Workspace
              </span>
            </div>

            <h2 className="text-3xl font-bold">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              {isLogin
                ? "Sign in to continue to your academic library."
                : "Register with your institutional email ending in @ac.bd."}
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-white/10 bg-[#0b1220] px-4 focus-within:border-purple-500">
                  <Mail className="h-5 w-5 shrink-0 text-gray-500" />

                  <Input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@iiuc.ac.bd"
                    autoComplete="email"
                    className="h-auto w-full min-w-0 rounded-none border-0 bg-transparent px-3 py-3.5 text-sm text-white shadow-none caret-purple-400 placeholder:text-gray-500 focus-visible:ring-0"
                    required
                  />
                </div>
                <p className="text-xs text-gray-500">Use your institutional email, such as student@iiuc.ac.bd.</p>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-white/10 bg-[#0b1220] px-4 focus-within:border-purple-500">
                  <Lock className="h-5 w-5 shrink-0 text-gray-500" />

                  <Input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete={
                      isLogin ? "current-password" : "new-password"
                    }
                    className="h-auto w-full min-w-0 rounded-none border-0 bg-transparent px-3 py-3.5 text-sm text-white shadow-none caret-purple-400 placeholder:text-gray-500 focus-visible:ring-0"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="shrink-0 text-gray-400 hover:text-white"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me and Forgot Password */}
              {isLogin && (
                <div className="flex items-center justify-between gap-3 text-sm">

                  <label className="flex items-center gap-2 text-gray-400">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="accent-purple-500"
                    />
                    Remember me
                  </label>

                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={busy}
                    className="text-purple-400 hover:text-purple-300 disabled:opacity-50"
                  >
                    Forgot password?
                  </button>

                </div>
              )}

              {/* Feedback */}
              {feedback && (
                <div
                  role="alert"
                  className={`rounded-xl border p-3 text-sm ${
                    feedback.type === "success"
                      ? "border-green-500/30 bg-green-500/10 text-green-300"
                      : "border-red-500/30 bg-red-500/10 text-red-300"
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={busy}
                className="h-auto w-full rounded-xl bg-purple-600 py-3.5 font-semibold text-white shadow-none hover:bg-purple-500"
              >
                {busy
                  ? "Please wait..."
                  : isLogin
                    ? "Sign In"
                    : "Create Account"}

                {!busy && <ArrowRight size={18} />}
              </Button>

            </form>

            {/* Register / Login */}
            <p className="mt-7 text-center text-sm text-gray-400">
              {isLogin ? (
                <>
                  Don't have an account?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-purple-400 hover:text-purple-300"
                  >
                    Register
                  </Link>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-purple-400 hover:text-purple-300"
                  >
                    Login
                  </Link>
                </>
              )}
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}
