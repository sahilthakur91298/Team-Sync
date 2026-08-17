import { useAuth } from "../../hooks/useAuth";
import {Cloud, LockKeyhole,Mail,LogIn,Network,} from "lucide-react";

const Login = () => {
 
  const{register,handleSubmit,onLoginSubmit,errors,navigate} = useAuth()

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#100f15] px-4 py-6 text-white">

      {/* Top Border */}
      <div className="absolute left-0 top-0 h-[2px] w-full" />

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full " />

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[5%] top-[55%] h-[180px] w-[180px] rounded-full bg-[#6e53b8]/5 blur-[80px]" />

      <div className="pointer-events-none absolute right-[7%] top-[65%] h-[170px] w-[170px] rounded-full bg-[#7256bb]/5 blur-[80px]" />

      {/* Main Wrapper */}
      <div className="relative z-10 flex w-full max-w-[540px] flex-col items-center">

        {/* Login Card */}
        <div className="w-full rounded-[14px] border border-[#302d35] bg-[#1b1a1f] px-9 py-8 shadow-[0_15px_45px_rgba(0,0,0,0.25)]">

          {/* Logo */}
          <div className="flex flex-col items-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#7255ba] shadow-[0_0_15px_rgba(114,85,186,0.2)]">
              <Network
                size={26}
                strokeWidth={2}
                className="text-white"
              />
            </div>

            <h1 className="mt-3 text-[2.15rem] font-bold tracking-tight text-white">
              Synthetix AI
            </h1>

            <p className="mt-1 text-[0.95rem] text-[#b0abb5]">
              Sign in to your workspace
            </p>
          </div>

          {/* Social Login */}
          <div className="mt-6 grid grid-cols-2 gap-3">

            <button
              type="button"
              className="flex h-[46px] items-center justify-center gap-2 rounded-md border border-[#39363e] bg-[#27252a] text-[0.72rem] font-medium text-[#d5d1d9] transition hover:bg-[#302d34]"
            >
              <Cloud size={15} />
              GOOGLE
            </button>

            <button
              type="button"
              className="flex h-[46px] items-center justify-center gap-2 rounded-md border border-[#39363e] bg-[#27252a] text-[0.72rem] font-medium text-[#d5d1d9] transition hover:bg-[#302d34]"
            >
              {/* <Github size={9} /> */}
              GITHUB
            </button>

          </div>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#2c2930]" />

            <span className="text-[0.72rem] text-[#817c86]">
              or continue with email
            </span>

            <div className="h-px flex-1 bg-[#2c2930]" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onLoginSubmit)} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-[0.76rem] font-semibold uppercase tracking-[0.4px] text-[#d5d0da]">
                Email Address
              </label>

              <div
                className={`relative rounded-md border ${
                  errors.email
                    ? "border-red-500"
                    : "border-[#343139]"
                } bg-[#0f0e13]`}
              >
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5a5660]"
                />

                <input
                  type="email"
                  placeholder="name@company.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value:
                        /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Enter a valid email",
                    },
                  })}
                  className="h-[54px] w-full bg-transparent pl-10 pr-3 text-[0.96rem] text-white outline-none placeholder:text-[#524e58]"
                />
              </div>

              {errors.email && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[0.76rem] font-semibold uppercase tracking-[0.4px] text-[#d5d0da]">
                  Password
                </label>

                <button
                  type="button"
                  className="text-[0.72rem] text-[#ac8cff] hover:text-[#c0a9ff]"
                >
                  Forgot password?
                </button>
              </div>

              <div
                className={`relative rounded-md border ${
                  errors.password
                    ? "border-red-500"
                    : "border-[#343139]"
                } bg-[#0f0e13]`}
              >
                <LockKeyhole
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5a5660]"
                />

                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  className="h-[54px] w-full bg-transparent pl-10 pr-3 text-[0.96rem] text-white outline-none placeholder:text-[#524e58]"
                />
              </div>

              {errors.password && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <div>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  {...register("rememberMe")}
                  className="h-4 w-4 rounded border-[#3d3943] bg-[#111015] accent-[#7758be]"
                />

                <span className="text-[0.9rem] text-[#9c97a1]">
                  Stay signed in
                </span>
              </label>
            </div>

            {/* Sign In */}
            <button
              type="submit"
              className="mt-2 flex h-[56px] w-full items-center justify-center gap-2 rounded-md bg-[#7555b9] text-[1rem] font-semibold text-white transition hover:bg-[#8263ca] active:scale-[0.99]"
            >
              Sign In
              <LogIn size={16} />
            </button>

          </form>

          {/* Footer inside card */}
          <div className="mt-5 border-t border-[#28252c] pt-4 text-center">
            <p className="text-[0.9rem] text-[#a29ca7]">
              Don't have an account?{" "}
              <button onClick={()=> navigate('/register')}
                type="button"
                className="font-semibold text-[#b08dff] hover:text-[#c4adff]"
              >
                Sign Up
              </button>
            </p>
          </div>
        </div>

        {/* Page Footer */}
        <div className="mt-4 text-center">

          <p className="text-[0.72rem] text-[#625e67]">
            © 2024 Synthetix AI Enterprise Intelligence Platforms.
          </p>

          <div className="mt-2 flex justify-center gap-4">
            <button className="text-[0.72rem] text-[#5e5963] hover:text-[#aaa4ad]">
              Privacy Policy
            </button>

            <button className="text-[0.72rem] text-[#5e5963] hover:text-[#aaa4ad]">
              Terms of Service
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;