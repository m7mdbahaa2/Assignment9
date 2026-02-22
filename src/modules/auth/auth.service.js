import { compare, hash } from "bcryptjs";
import { userModel } from "../../DB/model/user.model.js";
import {
  Access_Token_Secret_Key,
  SALT_ROUND,
} from "../../../config/config.service.js";
import {
  conflictException,
  notFoundException,
} from "../../common/utilis/response/error.response.js";
import jwt from "jsonwebtoken";

export const signup = async (inputs) => {
  const { firstName, lastName, email, password } = inputs;
  const checkExist = await userModel.findOne({ email });
  if (checkExist) {
    conflictException("Email is exist");
  }
  const user = await userModel.create({
    firstName,
    lastName,
    email,
    password: await hash(password, SALT_ROUND),
  });
  return user;
};

export const signin = async (inputs) => {
  const { email, password } = inputs;
  const user = await userModel.findOne({ email });
  console.log({ user });

  if (!user) {
    notFoundException("Invalid Data");
  }

  if (!(await compare(password, user.password))) {
    notFoundException("Invalid Data");
  }

  const access_token = jwt.sign({ sub: user._id }, Access_Token_Secret_Key);

  return access_token;
};
