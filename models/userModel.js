import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "You must write your name"],
      minlength: 3,
      trim: true,
    },

    email: {
      type: String,
      required: [true, "You must write your email"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    age: {
      type: Number,
      required: [true, "You must write your age"],
      min: [12, "Age must be at least 12"],
    },

    password: {
      type: String,
      required: [true, "You must write your password"],
      minlength: 8,
    },

    avatar: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", employeeSchema);

export default User;