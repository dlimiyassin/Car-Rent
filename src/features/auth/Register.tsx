import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Switch } from "@radix-ui/react-switch";
import { Mail, Facebook, Instagram } from "lucide-react";
import backgroundImage from "../../assets/pictures/cars/car-4.jpg";

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your registration logic here
    if (!acceptTerms) {
      setError("You must accept the terms and conditions.");
      return;
    }
    setError(null);
    // Simulate registration success
    navigate("/login");
  };

  return (
    <div className="w-full h-screen flex bg-white">
      {/* Left: Hero Image with Overlay and Animated Text */}
      <div className="hidden md:block w-1/3 h-screen relative rounded-bl-[3rem]">
        <img
          src={backgroundImage}
          alt="Register visual"
          className="object-cover rounded-bl-[3rem] w-full h-full"
        />
        <div className="absolute inset-0 rounded-bl-[3rem] backdrop-brightness-50 z-10 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-white text-3xl md:text-4xl font-extrabold text-center px-6 drop-shadow-lg"
          >
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="inline-block"
            >
              Join&nbsp;
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="inline-block text-red-500"
            >
              EliteRide
            </motion.span>
          </motion.div>
        </div>
      </div>

      {/* Right: Register Form */}
      <div className="w-full scale-75 xl:scale-100 md:w-2/3 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full bg-white rounded-3xl p-8 m-20 border-2 border-gray-200"
        >
          <h2 className="text-4xl font-extrabold mb-6 text-black tracking-tight">
            Register
          </h2>
          <div className="text-sm mb-6">
            Already have an account?{" "}
            <button
              className="text-red-600 text-base hover:underline font-bold"
              type="button"
              onClick={() => navigate("/login")}
            >
              Sign In &gt;
            </button>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            {/* Inputs in two columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Username */}
              <div className="relative">
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  className="w-full px-4 pt-6 pb-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-base bg-transparent peer"
                  required
                  autoComplete="username"
                  placeholder=" "
                />
                <label
                  htmlFor="username"
                  className={`absolute left-4 text-gray-500 text-base font-medium pointer-events-none transition-all duration-200 bg-white px-1 
                    ${
                      form.username
                        ? "-top-2 text-xs text-red-600"
                        : "top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-red-600"
                    }`}
                >
                  Username
                </label>
              </div>
              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 pt-6 pb-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-base bg-transparent peer"
                  required
                  autoComplete="email"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className={`absolute left-4 text-gray-500 text-base font-medium pointer-events-none transition-all duration-200 bg-white px-1 
                    ${
                      form.email
                        ? "-top-2 text-xs text-red-600"
                        : "top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-red-600"
                    }`}
                >
                  Email
                </label>
              </div>
              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full px-4 pt-6 pb-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-base bg-transparent peer"
                  required
                  autoComplete="new-password"
                  placeholder=" "
                />
                <label
                  htmlFor="password"
                  className={`absolute left-4 text-gray-500 text-base font-medium pointer-events-none transition-all duration-200 bg-white px-1 
                    ${
                      form.password
                        ? "-top-2 text-xs text-red-600"
                        : "top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-red-600"
                    }`}
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 text-sm font-semibold focus:outline-none"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {/* Confirm Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 pt-6 pb-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-base bg-transparent peer"
                  required
                  autoComplete="new-password"
                  placeholder=" "
                />
                <label
                  htmlFor="confirmPassword"
                  className={`absolute left-4 text-gray-500 text-base font-medium pointer-events-none transition-all duration-200 bg-white px-1 
                    ${
                      form.confirmPassword
                        ? "-top-2 text-xs text-red-600"
                        : "top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-red-600"
                    }`}
                >
                  Confirm Password
                </label>
              </div>
            </div>

            {/* Accept Terms Toggle */}
            <div className="flex items-center gap-2 text-sm mb-2">
              <Switch
                className="w-10 h-6 bg-gray-200 rounded-full relative data-[state=checked]:bg-red-600 outline-none cursor-pointer transition-colors after:content-[''] after:block after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow after:absolute after:left-0.5 after:top-0.5 after:transition-transform data-[state=checked]:after:translate-x-4"
                id="accept-terms"
                checked={acceptTerms}
                onCheckedChange={setAcceptTerms}
                aria-checked={acceptTerms}
              />
              <label
                htmlFor="accept-terms"
                className="text-gray-700 font-medium select-none cursor-pointer"
              >
                I accept the{" "}
                <a
                  href="#"
                  className="text-red-600 hover:underline"
                >
                  terms & conditions
                </a>
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-red-600 text-sm font-semibold mb-2">
                {error}
              </div>
            )}

            {/* Register Button */}
            <button
              type="submit"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold text-lg transition duration-200 shadow"
            >
              Register
            </button>

            {/* Or Continue With */}
            <div className="flex items-center my-4">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="mx-3 text-gray-400 font-semibold">
                or continue with
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="flex gap-4 justify-center">
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 transition"
              >
                <Facebook className="text-blue-600" />
                Facebook
              </button>
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 transition"
              >
                <Mail className="text-red-600" />
                Gmail
              </button>
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 transition"
              >
                <Instagram className="text-pink-500" />
                Instagram
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}