import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import {
  findByEmail,
  createUser,
} from "./repositories/authRepository";

export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const existingUser = await findByEmail(
    email
  );

  if (existingUser) {
    throw new Error(
      "User already exists"
    );
  }

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const user = await createUser(
    name,
    email,
    hashedPassword
  );

  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const user = await findByEmail(email);

  if (!user) {
    throw new Error(
      "Invalid email or password"
    );
  }

  const isMatch =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isMatch) {
    throw new Error(
      "Invalid email or password"
    );
  }

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "1h",
    }
  );

  return {
    message: "Login Successful",
    token,
  };
};
export const validateToken =
  async (token: string) => {
    const decoded =
      jwt.verify(
        token,
        "secretkey"
      );

    return decoded;
  };