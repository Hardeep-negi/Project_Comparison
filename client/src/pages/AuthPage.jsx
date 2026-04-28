import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import SectionHeader from "../components/common/SectionHeader";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { clearRegistrationState, loginUser, registerUser } from "../redux/slices/authSlice";

const AuthPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, registrationComplete } = useAppSelector((state) => state.auth);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [navigate, user]);

  useEffect(() => {
    if (registrationComplete) {
      setMode("login");
      setForm((prev) => ({ ...prev, password: "" }));
      toast.success("Account created. Please log in with your new credentials.");
      dispatch(clearRegistrationState());
    }
  }, [dispatch, registrationComplete]);

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      if (mode === "login") {
        await dispatch(loginUser({ email: form.email, password: form.password })).unwrap();
        toast.success("Logged in");
      } else {
        await dispatch(registerUser(form)).unwrap();
      }
    } catch (error) {
      toast.error(typeof error === "string" ? error : error?.message || "Authentication failed");
    }
  };

  return (
    <section className="shell pt-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-ink p-3 shadow-glow">
        <div className="grid overflow-hidden rounded-[1.5rem] bg-white lg:grid-cols-[1fr_1.05fr]">
          <div className="hidden bg-[radial-gradient(circle_at_top,rgba(109,40,217,0.3),transparent_35%),linear-gradient(180deg,#111827_0%,#0b1020_100%)] p-10 text-white lg:block">
            <p className="chip border-white/10 bg-white/10 text-white">CompareHub Access</p>
            <h2 className="mt-5 font-display text-4xl font-semibold">Sign in to sync your wishlist and comparison shortlist.</h2>
            <p className="mt-4 text-white/70">JWT-based auth is ready on the backend, with user-specific wishlist endpoints prepared for MongoDB persistence.</p>
          </div>
          <div className="p-8 md:p-10">
            <SectionHeader eyebrow="Account" title={mode === "login" ? "Welcome back" : "Create your account"} />
            <div className="mb-6 flex gap-2 rounded-2xl bg-slate-100 p-1">
              {["login", "register"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold ${mode === item ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"}`}
                >
                  {item === "login" ? "Login" : "Register"}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="space-y-4">
              {mode === "register" && (
                <input
                  placeholder="Full name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none focus:border-ink"
                />
              )}
              <input
                placeholder="Email address"
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none focus:border-ink"
              />
              <input
                placeholder="Password"
                type="password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                className="h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none focus:border-ink"
              />
              <button className="cta w-full">{mode === "login" ? "Login to CompareHub" : "Create account"}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthPage;
