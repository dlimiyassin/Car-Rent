// src/pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from '../../services/authService';
import backgroundImage from '../../assets/pictures/cars/car-4.jpg';
import { motion } from "framer-motion";
import { Facebook, Apple } from "lucide-react";
import { Switch } from "@radix-ui/react-switch";

// Type guard for error with response
function isAxiosError(error: unknown): error is { response: { data: { message?: string } } } {
  if (
    typeof error === 'object' &&
    error !== null &&
    'response' in error
  ) {
    const resp = (error as { response?: unknown }).response;
    if (
      typeof resp === 'object' &&
      resp !== null &&
      'data' in resp
    ) {
      return true;
    }
  }
  return false;
}

// Type guard for error with message
function isErrorWithMessage(error: unknown): error is { message: string } {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as { message?: unknown }).message === 'string'
  );
}

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await authService.login(username, password);
      navigate("/owner/dashboard");
    } catch (err: unknown) {
      console.error("Login error", err);
      let message = "Login failed. Please try again.";
      if (isAxiosError(err) && typeof err.response.data.message === 'string') {
        message = err.response.data.message;
      } else if (isErrorWithMessage(err)) {
        message = err.message;
      }
      setError(message);
    }
  };

  return (
    <div className="w-full h-screen flex bg-white">
        <div className="hidden md:block w-2/5 h-screen relative rounded-bl-[3rem]">
        <img
          src={backgroundImage}
          alt="Login visual"
          className="object-cover rounded-bl-[3rem] w-full h-full"
        />
        {/* Dark overlay */}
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
              Welcome to&nbsp;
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


      <div className="w-full scale-75 xl:scale-100 md:w-3/5 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-white rounded-3xl  p-8 border-2 border-gray-200"
        >
          <h2 className="text-4xl font-extrabold mb-6 text-black tracking-tight">Sign in</h2>
          <div className="text-sm mb-6">
            Don’t have an account?{' '}
            <button className="text-red-600 text-base hover:underline font-bold" type="button" onClick={() => navigate('/register')}>
              Register Now &gt;
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username Field with Floating Label */}
            <div className="relative">
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 pt-6 pb-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-base bg-transparent peer"
                required
                placeholder=" "
                autoComplete="username"
              />
              <label
                htmlFor="username"
                className={`absolute left-4 text-gray-500 text-base font-medium pointer-events-none transition-all duration-200 bg-white px-1 
                  ${username
                    ? '-top-2 text-xs text-red-600'
                    : 'top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-red-600'}`}
              >
                Username
              </label>
            </div>


            {/* Password Field with Floating Label */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 pt-6 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-base bg-transparent peer"
                required
                autoComplete="current-password"
                placeholder=" "
              />
              <label
                htmlFor="username"
                className={`absolute left-4 text-gray-500 text-base font-medium pointer-events-none transition-all duration-200 bg-white px-1 
                  ${password
                    ? '-top-2 text-xs text-red-600'
                    : 'top-3 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-red-600'}`}
              >
                Password
              </label>
              <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 text-sm font-semibold focus:outline-none">
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            {/* Remember Me Toggle & Forgot Password */}
            <div className="flex justify-between items-center text-sm mb-2">
              <div className="flex items-center gap-2">
                <Switch
                  className="w-10 h-6 bg-gray-200 rounded-full relative data-[state=checked]:bg-red-600 outline-none cursor-pointer transition-colors after:content-[''] after:block after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow after:absolute after:left-0.5 after:top-0.5 after:transition-transform data-[state=checked]:after:translate-x-4"
                  id="remember-me"
                  checked={remember}
                  onCheckedChange={setRemember}
                  aria-checked={remember}
                />
                <label htmlFor="remember-me" className="text-gray-700 font-medium select-none cursor-pointer">Remember me</label>
              </div>
              <button type="button" className="text-red-600 hover:underline font-semibold">Forgot password?</button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold text-lg transition duration-200 shadow"
            >
              Login
            </button>

            {/* Or Continue With */}
            <div className="flex items-center my-4">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="mx-4 text-gray-400 font-medium">or continue with</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="flex justify-center gap-4">
              <button type="button" className="p-3 bg-gray-50 border border-gray-200 rounded-full shadow hover:bg-gray-100 transition">
                <Facebook size={22} className="text-blue-600" />
              </button>
              <button type="button" className="p-3 bg-gray-50 border border-gray-200 rounded-full shadow hover:bg-gray-100 transition">
                <Apple size={22} />
              </button>
            </div>
          </form>
          {error && <p className="mt-4 text-red-500 text-sm text-center">{error}</p>}
        </motion.div>
      </div>
    </div>
  );
}
