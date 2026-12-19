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
import { useNavigate } from "react-router";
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
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "all",
    defaultValues: { gender: "" },
    resolver: zodResolver(registerSchema), // TO RESOLVE THE REGISTER SCHEMA  mode: "all", // TO MAKE THE INPUTS REAL TIME VALIDATION (THE DEFAULT IS onSubmit)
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
      window.alert(error instanceof Error ? error.message : "Could not create your account.");
    }
  }
  return (
    <>
      <main className="lg:min-h-screen flex flex-col justify-center ">
        <h1 className=" text-3xl font-black mt-5 ms-5 flex items-center gap-2">
          <UserPlus className="size-8" />
          Create a New Account
        </h1>
        <form className="p-4 space-y-4" onSubmit={handleSubmit(submitData)}>
          <div className="relative">
            <User className={iconClass} />
            <Input
              {...register("name")}
              aria-label="Name"
              className={inputClass}
              placeholder="Enter your Name"
            />
          </div>
          {errors.name && (
            <p className="bg-red-950 p-2 rounded-lg text-white">
              {errors.name?.message}
            </p>
          )}
          <div className="relative">
            <AtSign className={iconClass} />
            <Input
              {...register("username")}
              aria-label="userName"
              className={inputClass}
              placeholder="Enter your Username"
            />
          </div>
          {errors.username && (
            <p className="bg-red-950 p-2 rounded-lg text-white">
              {errors.username?.message}
            </p>
          )}
          <div className="relative">
            <Mail className={iconClass} />
            <Input
              {...register("email")}
              aria-label="Email"
              className={inputClass}
              placeholder="Enter your Email Address"
              type="email"
            />
          </div>
          {errors.email && (
            <p className="bg-red-950 p-2 rounded-lg text-white">
              {errors.email?.message}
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
            <p className="bg-red-950 p-2 rounded-lg text-white">
              {errors.gender?.message}
            </p>
          )}
          <div className="relative">
            <Calendar className={iconClass} />
            <Input
              {...register("dateOfBirth")}
              aria-label="Date"
              className={inputClass}
              type="date"
            />
          </div>
          {errors.dateOfBirth && (
            <p className="bg-red-950 p-2 rounded-lg text-white">
              {errors.dateOfBirth?.message}
            </p>
          )}
          <div className="relative">
            <Lock className={iconClass} />
            <Input
              {...register("password")}
              aria-label="Password"
              className={inputClass}
              type="password"
              placeholder="Enter Your Password"
            />
          </div>
          {errors.password && (
            <p className="bg-red-950 p-2 rounded-lg text-white">
              {errors.password?.message}
            </p>
          )}
          <div className="relative">
            <ShieldCheck className={iconClass} />
            <Input
              {...register("rePassword")}
              aria-label="confirmPassword"
              className={inputClass}
              type="password"
              placeholder="Enter Your confirm Password"
            />
          </div>
          {errors.rePassword && (
            <p className="bg-red-950 p-2 rounded-lg text-white">
              {errors.rePassword?.message}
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
        </form>
      </main>
    </>
  );
}
