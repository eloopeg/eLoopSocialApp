import { Button, Input } from "@heroui/react";
import { Mail, Lock, LogIn } from "lucide-react";
import { loginUser } from "../../services/auth.services";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  type loginSchemaType,
} from "../../Lib/schema/auth.schema";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { authContext } from "../../components/Context/AuthContext";

const iconClass =
  "pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 size-5 text-red-900/70 z-10";

const inputClass =
  "w-full ps-10 bg-white border border-red-900/20 shadow-sm transition-all focus:border-red-900 focus:ring-2 focus:ring-red-900/20";

export default function Login() {
  const {setToken} = useContext(authContext)! 
  // PROGRAMMATIC NAVIGATION
  const navigate = useNavigate();

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
  } = useForm<loginSchemaType>({
    mode: "onTouched",
    resolver: zodResolver(loginSchema),
  });

  async function submitData(formData: loginSchemaType) {
    try {
      const response = await loginUser(formData);
      localStorage.setItem("eloop.currentUser", response.data.data.token);
      setToken(response.data.data.token); //^ DUE TO IN THE FIRST RENDER THE TOKEN IS NULL SO WE NEED TO SET IT IN THE CONTEXT TO BE ABLE TO USE IT IN THE PROTECTED ROUTES
      navigate("/");
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error instanceof Error ? error.message : "Could not sign in.",
      });
    }
  }

  return (
    <>
      <main className="lg:min-h-screen flex flex-col justify-center ">
        <h1 className="text-red-900 text-3xl font-black mt-5 ms-5 flex items-center gap-2">
          <LogIn className="size-8" />
          Login to your account
        </h1>
        <form noValidate className="p-4 space-y-4" onSubmit={handleSubmit(submitData)}>
          <div className="relative">
            <Mail className={iconClass} />
            <Input
              {...register("email")}
              aria-label="Email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              autoComplete="email"
              className={inputClass}
              placeholder="Enter your Email Address"
              type="email"
            />
          </div>
          {errors.email && (
            <p id="login-email-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.email.message}
            </p>
          )}

          <div className="relative">
            <Lock className={iconClass} />
            <Input
              {...register("password")}
              aria-label="Password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "login-password-error" : undefined}
              autoComplete="current-password"
              className={inputClass}
              type="password"
              placeholder="Enter Your Password"
            />
          </div>
          {errors.password && (
            <p id="login-password-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.password.message}
            </p>
          )}
          {errors.root?.server?.message && (
            <p role="alert" className="rounded-lg bg-red-950 p-2 text-white">
              {errors.root.server.message}
            </p>
          )}

          <Button
            fullWidth
            type="submit"
            className="bg-red-900 text-white font-semibold shadow-lg shadow-red-900/30 hover:bg-red-800 transition-colors"
          >
            <LogIn className="size-5" />
            Login
          </Button>
          <p className="pt-2 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link
              to="/auth/register"
              className="font-semibold text-red-900 transition-colors hover:text-red-700"
            >
              Register
            </Link>
          </p>
        </form>
      </main>
    </>
  );
}
