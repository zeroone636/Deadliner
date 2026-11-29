import { getUser, userExists } from "../models/userModel.ts";
import { hashPassword, verifyPassword } from "../utils/password.ts";
import { issueSession, registerWithSession } from "./session.service.ts";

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
