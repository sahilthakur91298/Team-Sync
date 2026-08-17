import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

import {
  User,
  Mail,
  LockKeyhole,
  Check,
  CircleAlert,
  Network,
} from "lucide-react";

const Register = () => {
  
  const{register,handleSubmit,onRegisterSubmit,handlePasswordChange,navigate,passwordStrength,password,errors} = useAuth()

  return (
    <div className="min-h-screen bg-[#121015]">
      <div className="flex min-h-screen w-full flex-col overflow-hidden bg-[#121015] shadow-[0_0_30px_rgba(102,80,255,0.12)]">

        {/* MAIN */}
        <div className="flex flex-1 flex-col md:flex-row ">

          {/* LEFT SIDE */}
          <div className="relative hidden w-[55%] overflow-hidden border-r border-[#28252e] md:block">

            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(45,104,168,0.25),transparent_35%),radial-gradient(circle_at_60%_55%,rgba(29,76,135,0.35),transparent_45%),linear-gradient(145deg,#071327,#101a2e_55%,#101017)]" />

            {/* Abstract Background */}
            <div className="absolute inset-0 opacity-60">
              <div className="absolute left-[5%] top-[10%] h-[1px] w-[95%] rotate-[35deg] bg-gradient-to-r from-transparent via-[#597ba5] to-transparent" />

              <div className="absolute left-[-15%] top-[30%] h-[1px] w-[125%] rotate-[55deg] bg-gradient-to-r from-transparent via-[#385c86] to-transparent" />

              <div className="absolute left-[-10%] top-[50%] h-[1px] w-[120%] rotate-[72deg] bg-gradient-to-r from-transparent via-[#5879a0] to-transparent" />

              <div className="absolute left-[15%] top-[45%] h-[180px] w-[180px] rounded-full border border-[#31577f]/50 blur-[2px]" />

              <div className="absolute left-[25%] top-[32%] h-[250px] w-[120px] rotate-[35deg] rounded-[50%] border border-[#47739f]/50 blur-[2px]" />

              <div className="absolute left-[0%] top-[38%] h-[200px] w-[220px] rotate-[18deg] rounded-[50%] border border-[#355e87]/50 blur-[2px]" />

              {[
                ["15%", "12%"],
                ["55%", "8%"],
                ["75%", "22%"],
                ["30%", "27%"],
                ["85%", "42%"],
                ["12%", "48%"],
                ["45%", "51%"],
                ["72%", "58%"],
                ["20%", "68%"],
                ["55%", "75%"],
              ].map(([left, top], index) => (
                <span
                  key={index}
                  className="absolute h-1 w-1 rounded-full bg-[#6e91bb] shadow-[0_0_8px_#6e91bb]"
                  style={{ left, top }}
                />
              ))}
            </div>

            {/* Logo */}
            <div className="relative z-10 px-5 py-4">
              <h1 className="text-[2.5rem] font-bold text-white">
                Synthetic AI
              </h1>
            </div>

            {/* Left Content */}
            <div className="absolute bottom-8 left-7 right-6 z-10">

              <div className="mb-3 flex items-center gap-2 text-[12px] font-bold tracking-[1.8px] text-[#c7b8ff]">
                <span className="text-xl">✦</span>
                NEXT-GEN INTELLIGENCE
              </div>

              <h2 className="max-w-[500px] text-[3rem] font-bold leading-[1.02] tracking-[-0.05em] text-white">
                Accelerate your team's
                <br />
                intelligence.
              </h2>

              <p className="mt-4 max-w-[340px] text-[1.02rem] leading-[1.6] text-[#c2beca]">
                Connect your enterprise data to our specialized AI models
                and unlock unparalleled strategic insights in seconds.
              </p>

              <div className="mt-8 flex gap-8">
                <div>
                  <p className="text-xl font-bold text-[#b8b4bd]">
                    99.9%
                  </p>
                  <p className="text-[10px] uppercase tracking-wide text-[#74707a]">
                    Uptime SLA
                  </p>
                </div>

                <div>
                  <p className="text-xl font-bold text-[#b8b4bd]">
                    ISO
                  </p>
                  <p className="text-[10px] uppercase tracking-wide text-[#74707a]">
                    27001 Certified
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center justify-center flex-1 flex-col px-6 py-8 sm:px-10 md:px-16">

            <div className="w-full">

              {/* Heading */}
              <div className="mb-7">
                <h2 className="text-[2.15rem] font-bold tracking-tight text-white">
                  Create your account
                </h2>

                <p className="mt-2 text-[0.95rem] text-[#a7a1ad]">
                  Experience the future of collaborative data intelligence.
                </p>
              </div>

              <form onSubmit={handleSubmit(onRegisterSubmit)} className="space-y-5">

                {/* FULL NAME */}
                <div>
                  <label className="mb-2 block text-[0.76rem] font-semibold uppercase tracking-[0.4px] text-[#ddd8e1]">
                    Full Name
                  </label>

                  <div
                    className={`relative rounded-md border ${
                      errors.fullName
                        ? "border-red-500"
                        : "border-[#37333d]"
                    } bg-[#17151b]`}
                  >
                    <User
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5e5866]"
                    />

                    <input
                      type="text"
                      placeholder="Enter your full name"
                      {...register("fullName", {
                        required: "Full name is required",
                        minLength: {
                          value: 2,
                          message: "Enter a valid name",
                        },
                      })}
                      className="h-[54px] w-full bg-transparent pl-11 pr-3 text-[0.96rem] text-white outline-none placeholder:text-[#514c57]"
                    />
                  </div>

                  {errors.fullName && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <CircleAlert size={12} />
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-[0.76rem] font-semibold uppercase tracking-[0.4px] text-[#ddd8e1]">
                    Email Address
                  </label>

                  <div
                    className={`relative rounded-md border ${
                      errors.email
                        ? "border-red-500"
                        : "border-[#37333d]"
                    } bg-[#17151b]`}
                  >
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5e5866]"
                    />

                    <input
                      type="email"
                      placeholder="name@company.com"
                      {...register("email", {
                        required: "Email address is required",
                        pattern: {
                          value:
                            /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Enter a valid email address",
                        },
                      })}
                      className="h-[54px] w-full bg-transparent pl-11 pr-3 text-[0.96rem] text-white outline-none placeholder:text-[#514c57]"
                    />
                  </div>

                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <CircleAlert size={12} />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="mb-2 block text-[0.76rem] font-semibold uppercase tracking-[0.4px] text-[#ddd8e1]">
                    Password
                  </label>

                  <div
                    className={`relative rounded-md border ${
                      errors.password
                        ? "border-red-500"
                        : "border-[#37333d]"
                    } bg-[#17151b]`}
                  >
                    <LockKeyhole
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5e5866]"
                    />

                    <input
                      type="password"
                      placeholder="••••••••"
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 8,
                          message:
                            "Password must be at least 8 characters",
                        },
                      })}
                      onChange={handlePasswordChange}
                      className="h-[54px] w-full bg-transparent pl-11 pr-3 text-[0.96rem] text-white outline-none placeholder:text-[#514c57]"
                    />
                  </div>

                  {/* PASSWORD STRENGTH */}
                  <div className="mt-2">
                    <div className="flex h-1.5 gap-1">
                      {[1, 2, 3, 4, 5].map((item) => (
                        <div
                          key={item}
                          className={`flex-1 rounded-full ${
                            item <= passwordStrength
                              ? passwordStrength <= 2
                                ? "bg-red-500"
                                : passwordStrength === 3
                                ? "bg-yellow-500"
                                : "bg-[#9d82ff]"
                              : "bg-[#29252d]"
                          }`}
                        />
                      ))}
                    </div>

                    {password && (
                      <p
                        className={`mt-1 text-xs font-semibold ${
                          passwordStrength <= 2
                            ? "text-red-400"
                            : passwordStrength === 3
                            ? "text-yellow-400"
                            : "text-[#ad97ff]"
                        }`}
                      >
                        {strengthText[passwordStrength]}
                      </p>
                    )}
                  </div>

                  {errors.password && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <CircleAlert size={12} />
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* TERMS */}
                <div className="pt-1">
                  <label className="flex cursor-pointer items-start gap-2">

                    <input
                      type="checkbox"
                      {...register("terms", {
                        required: "You must accept the terms",
                      })}
                      className="sr-only peer"
                    />

                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border border-[#45414c] bg-[#17151b] peer-checked:border-[#9a7cff] peer-checked:bg-[#8064d8]">
                      <Check size={10} className="text-white" />
                    </span>

                    <span className="text-[0.9rem] leading-5 text-[#aaa4af]">
                      I agree to the{" "}
                      <span className="text-[#b8a3ff]">
                        Terms of Service
                      </span>{" "}
                      and{" "}
                      <span className="text-[#b8a3ff]">
                        Privacy Policy
                      </span>
                      .
                    </span>

                  </label>

                  {errors.terms && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.terms.message}
                    </p>
                  )}
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="h-[56px] w-full rounded-md bg-gradient-to-r from-[#765bc5] to-[#c4adff] text-[1rem] font-bold text-[#100c16] transition hover:brightness-110 active:scale-[0.99]"
                >
                  Create Account
                </button>

                {/* DIVIDER */}
                <div className="flex items-center gap-3 py-1">
                  <div className="h-px flex-1 bg-[#211e26]" />

                  <span className="text-[0.72rem] uppercase tracking-[1px] text-[#55505a]">
                    Or continue with
                  </span>

                  <div className="h-px flex-1 bg-[#211e26]" />
                </div>

                {/* SOCIAL BUTTONS */}
                <div className="grid grid-cols-2 gap-2">

                  <button
                    type="button"
                    className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#37333d] text-sm text-[#d0cbd4] transition hover:bg-[#1c1920]"
                  >
                    {/* <Chrome size={10} className="text-[#e7a83b]" /> */}
                    Google
                  </button>

                  <button
                    type="button"
                    className="flex h-[48px] items-center justify-center gap-2 rounded-md border border-[#37333d] text-[0.75rem] text-[#d0cbd4] transition hover:bg-[#1c1920]"
                  >
                    <Network size={16} />
                    SSO
                  </button>

                </div>

                {/* LOGIN */}
                <p className="pt-3 text-center text-[0.9rem] text-[#aaa4af]">
                  Already have an account?{" "}
                  <button onClick={()=> navigate('/')}
                    type="button"
                    className="font-semibold text-[#b49bff] hover:text-[#c8b7ff]"
                  >
                    Log In
                  </button>
                </p>

              </form>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="flex min-h-[52px] shrink-0 items-center justify-between border-t border-[#25222b] px-4 sm:px-5">

          <div className="text-sm font-bold text-white">
            Synthetic AI
          </div>

          <div className="hidden items-center gap-4 text-[11px] text-[#9b96a1] sm:flex">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security</span>
            <span>System Status</span>
          </div>

          <div className="text-[11px] text-[#77727d]">
            © 2024 Synthetix AI Enterprise Intelligence Platforms.
          </div>

        </footer>
      </div>
    </div>
  );
};

export default Register;