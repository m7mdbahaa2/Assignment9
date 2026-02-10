import { DB_URI } from "../../config/config.service.js";
import mongoose from "mongoose";
import { userModel } from "./model/user.model.js";

export const connectDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    await userModel.syncIndexes()
    console.log(`DB Connected Successfully`);
  } catch (error) {
    console.log(`Connection Failed`);
  }
};
