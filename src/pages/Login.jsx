import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setIsSubmitting(true);
      const result = await login(email.trim(), password.trim());
      
      if (result.success) {
        navigate("/");
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(err.message || "Unable to log in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="pt-24 px-5 md:px-10 pb-16 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 min-h-screen flex items-center">
        <section className="w-full max-w-5xl mx-auto grid gap-10 md:grid-cols-2 items-center">
          {/* Left: brand / copy */}
          <div className="text-left text-slate-100 space-y-4">
            <p className="text-xs font-semibold tracking-[0.25em] text-sky-300">
              SOLECRAFT ACCOUNT
            </p>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Sign in to keep your <br />
              custom sneakers in sync.
            </h1>
            <p className="text-sm text-slate-300 max-w-md">
              Save your cart, pick up your designs on any device,
              and never lose a configuration again.
            </p>

            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              <li>• Keep your cart and favourites in one place</li>
              <li>• Sync custom sneaker designs across devices</li>
              <li>• Get a smoother, faster checkout experience</li>
            </ul>
          </div>

          {/* Right: form card */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8 text-left">
            <h2 className="text-xl md:text-2xl font-bold mb-2">
              Welcome back
            </h2>
            <p className="text-xs md:text-sm text-gray-600 mb-5">
              Use your email and password to access your saved cart and designs.
            </p>

            {error && (
              <div className="mb-4 rounded-lg bg-red-50 text-red-700 text-xs md:text-sm px-3 py-2">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none focus:border-black"
                />
                <p className="mt-1 text-[11px] text-gray-500">
                  Use a strong password that you can remember.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 px-4 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-900 disabled:opacity-70 disabled:cursor-not-allowed transition"
              >
                {isSubmitting ? "Logging in..." : "Log in"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-gray-600">
              Don't have an account?{" "}
              <Link to="/register" className="text-black font-semibold hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Login;


