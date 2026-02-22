import jwt from "jsonwebtoken";
import { userModel } from "../../DB/model/user.model.js";
import { Access_Token_Secret_Key } from "../../../config/config.service.js";

export const profile = async (token) => {
  // const account = await userModel.findOne({ id: _id });
  // return account;

  /*talma m3aya token yb2a m7tag hena afokha 3shan a2dr awsl lel payload ely feh el bianat ely gowa el token da */
  const decode_token = jwt.verify(token, Access_Token_Secret_Key);
  console.log({ decode_token });

  const account = userModel.findOne({ _id });
  return account;
};
