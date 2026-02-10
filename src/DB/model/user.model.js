import mongoose from "mongoose";
import { genderEnum, providerEnum } from "../../common/enums/index.js";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      // required: true,
      minLength: 2,
      maxLength: 20,
      trim: true,
    },
    lastName: {
      type: String,
      // required: true,
      minLength: 2,
      maxLength: 20,
      trim: true,
    },
    email: { type: String, unique: true, required: true },
    gender: {
      type: Number,
      enum: Object.values(genderEnum),
      default: genderEnum.Male,
    },

    email: { type: String, unique: true, required: true },
    provider: {
      type: Number,
      enum: Object.values(providerEnum),
      default: providerEnum.System,
    },

    password: { type: String, required: true },
    phone: { type: String },
    confirmEmail: { type: Date },
    changeCreadentialsTime: { type: Date },
    profilePicture: String,
    coverProfilePictures: [String],
  },
  {
    collection: "Saraha_APP",
    timestamps: true,
    strict: true,
    strictQuery: true,
    optimisticConcurrency: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

userSchema
  .virtual("fullName")
  .get(function () {
    return this.firstName + " " + this.lastName;
    // <<<<<<<< m3 virtual lazm a5ly el required:false >>>>>>>
  })
  .set(function (v) {
    const [firstName, lastName] = v.split(" ");
    this.set("firstName", firstName);
    this.set("lastName", lastName);
  });

export const userModel =
  mongoose.models.User || mongoose.model("User", userSchema);
