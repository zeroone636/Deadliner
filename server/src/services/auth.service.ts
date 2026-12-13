import {
  changeUserPassword,
  getUser,
  userExists,
} from "../models/userModel.ts";
import { hashPassword, verifyPassword } from "../utils/password.ts";
import { issueSession, registerWithSession } from "./session.service.ts";

interface UserLocals {
  id: number;
  username: string;
}

export const registerUser = async (
  username: string,
  email: string,
  password: string,
) => {
  const exist = await userExists(username);

  if (exist) return { status: "already_exist" };

  const hash = await hashPassword(password);

  const { user, session } = await registerWithSession(username, email, hash);

  return { status: "ok", user, session };
};

export const loginUser = async (username: string, password: string) => {
  const user = await getUser(username);

  const valid = await verifyPassword(password, user.password);

  if (!valid) return { status: "wrong_password" };

  const session = await issueSession(user.id);

  return { status: "ok", user, session };
};

export const changePassword = async (
  user: UserLocals,
  oldPassword: string,
  newPassword: string,
) => {
  const getUserInfo = await getUser(user.username);

  const valid = await verifyPassword(oldPassword, getUserInfo.password);

  if (!valid) return { status: "wrong__password" };

  const hash = await hashPassword(newPassword);

  const newPass = await changeUserPassword(user.id, hash);

  return { status: "ok" };
};
