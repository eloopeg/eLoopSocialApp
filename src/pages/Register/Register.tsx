// ~ IMPORTS
import { Button, Input, Spinner } from "@heroui/react";
import { ListBox, Select } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  User,
  AtSign,
  Mail,
  Users,
  Calendar,
  Lock,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import {
  registerSchema,
  type registerSchemaType,
} from "../../Lib/schema/auth.schema";
import { registerUser } from "../../services/auth.services";
import { Link, useNavigate } from "react-router";
//* TAILWIND ICONS STYLE
const iconClass =
  "pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 size-5 z-10";

const inputClass =
  "w-full ps-10 bg-white border border-red-900/20 shadow-sm transition-all focus:border-red-900 focus:ring-2 focus:ring-red-900/20";
// & THE REGISTER COMPONENTS
export default function Register() {
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<registerSchemaType>({
    mode: "all",
    defaultValues: { gender: "" },
    resolver: zodResolver(registerSchema),
  });
  // PROGRAMMATIC NAVIGATION
  const navigate = useNavigate();
  // & THE FUNCTION THAT SUBMIT DATA AND SEND THE FORMDATA TO BACKEND
  async function submitData(formData: registerSchemaType) {
    // THE FORMDATA IS THE OBJECT THAT CONTAIN THE USER INPUT DATA
    try {
      await registerUser(formData);
      navigate("/auth/login");
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: error instanceof Error ? error.message : "Could not create your account.",
      });
    }
  }
  return (
    <>
      <main className="lg:min-h-screen flex flex-col justify-center ">
        <h1 className=" text-3xl font-black mt-5 ms-5 flex items-center gap-2">
          <UserPlus className="size-8" />
          Create a New Account
        </h1>
        <form noValidate className="p-4 space-y-4" onSubmit={handleSubmit(submitData)}>
          <div className="relative">
            <User className={iconClass} />
            <Input
              {...register("name")}
              aria-label="Name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "register-name-error" : undefined}
              autoComplete="name"
              className={inputClass}
              placeholder="Enter your Name"
            />
          </div>
          {errors.name && (
            <p id="register-name-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.name.message}
            </p>
          )}
          <div className="relative">
            <AtSign className={iconClass} />
            <Input
              {...register("username")}
              aria-label="Username"
              aria-invalid={Boolean(errors.username)}
              aria-describedby={errors.username ? "register-username-error" : undefined}
              autoComplete="username"
              className={inputClass}
              placeholder="Enter your Username"
            />
          </div>
          {errors.username && (
            <p id="register-username-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.username.message}
            </p>
          )}
          <div className="relative">
            <Mail className={iconClass} />
            <Input
              {...register("email")}
              aria-label="Email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "register-email-error" : undefined}
              autoComplete="email"
              className={inputClass}
              placeholder="Enter your Email Address"
              type="email"
            />
          </div>
          {errors.email && (
            <p id="register-email-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.email.message}
            </p>
          )}
          <div className="relative">
            <Users className={iconClass} />
            <Controller
              name="gender"
              control={control}
              render={({ field }) => {
                return (
                  <>
                    <Select
                      value={field.value}
                      onChange={field.onChange}
                      aria-label="gender"
                      aria-invalid={Boolean(errors.gender)}
                      aria-describedby={errors.gender ? "register-gender-error" : undefined}
                      fullWidth
                      placeholder="Select one"
                    >
                      <Select.Trigger className="ps-10 bg-white border border-red-900/20 shadow-sm">
                        <Select.Value />
                        <Select.Indicator />
                      </Select.Trigger>
                      <Select.Popover>
                        <ListBox>
                          <ListBox.Item id="male" textValue="male">
                            Male
                            <ListBox.ItemIndicator />
                          </ListBox.Item>
                          <ListBox.Item id="female" textValue="female">
                            Female
                            <ListBox.ItemIndicator />
                          </ListBox.Item>
                        </ListBox>
                      </Select.Popover>
                    </Select>
                  </>
                );
              }}
            />
          </div>
          {errors.gender && (
            <p id="register-gender-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.gender.message}
            </p>
          )}
          <div className="relative">
            <Calendar className={iconClass} />
            <Input
              {...register("dateOfBirth")}
              aria-label="Date of birth"
              aria-invalid={Boolean(errors.dateOfBirth)}
              aria-describedby={errors.dateOfBirth ? "register-date-error" : undefined}
              autoComplete="bday"
              className={inputClass}
              type="date"
            />
          </div>
          {errors.dateOfBirth && (
            <p id="register-date-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.dateOfBirth.message}
            </p>
          )}
          <div className="relative">
            <Lock className={iconClass} />
            <Input
              {...register("password")}
              aria-label="Password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "register-password-error" : undefined}
              autoComplete="new-password"
              className={inputClass}
              type="password"
              placeholder="Enter Your Password"
            />
          </div>
          {errors.password && (
            <p id="register-password-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.password.message}
            </p>
          )}
          <div className="relative">
            <ShieldCheck className={iconClass} />
            <Input
              {...register("rePassword")}
              aria-label="Confirm password"
              aria-invalid={Boolean(errors.rePassword)}
              aria-describedby={errors.rePassword ? "register-confirm-password-error" : undefined}
              autoComplete="new-password"
              className={inputClass}
              type="password"
              placeholder="Enter Your confirm Password"
            />
          </div>
          {errors.rePassword && (
            <p id="register-confirm-password-error" role="alert" className="bg-red-950 p-2 rounded-lg text-white">
              {errors.rePassword.message}
            </p>
          )}
          {errors.root?.server?.message && (
            <p role="alert" className="rounded-lg bg-red-950 p-2 text-white">
              {errors.root.server.message}
            </p>
          )}
          <Button
            type="submit"
            fullWidth
            className="bg-red-900 text-white font-semibold shadow-lg shadow-red-900/30 hover:bg-red-800 transition-colors"
          >
            {isSubmitting ? (
              <Spinner />
            ) : (
              <>
                <UserPlus className="size-5" />
                <span>Create New Account</span>{" "}
              </>
            )}
          </Button>
          <p className="pt-2 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="font-semibold text-red-900 transition-colors hover:text-red-700"
            >
              Login
            </Link>
          </p>
        </form>
      </main>
    </>
  );
}
