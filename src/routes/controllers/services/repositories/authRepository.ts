import User from "./models/User";

export const findByEmail = async (
  email: string
) => {
  return await User.findOne({ email });
};

export const createUser = async (
  name: string,
  email: string,
  password: string
) => {
  return await User.create({
    name,
    email,
    password,
  });
};