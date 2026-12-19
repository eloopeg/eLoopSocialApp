import type { loginSchemaType, registerSchemaType } from "../Lib/schema/auth.schema";
import {
  changeLocalPassword,
  loginLocalUser,
  registerLocalUser,
} from "./localStore";

export async function registerUser(formData: registerSchemaType) {
  const user = await registerLocalUser(formData);
  return { data: { data: { user } } };
}

export async function loginUser(formData: loginSchemaType) {
  const user = await loginLocalUser(formData);
  return { data: { data: { token: user._id, user } } };
}

export async function changePassword(currentPassword: string, newPassword: string) {
  await changeLocalPassword(currentPassword, newPassword);
}