import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import AppError from "../utils/AppError.js";

const createUser = async (req, res, next) => {
  try {
    const { name, email, password,age } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      age,
      password: hashedPassword,
    });

    // Don't return password
    user.password = undefined;

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user,
    });
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export { createUser, deleteUser };

// const getAllUsers = (req, res) => {
//   res.status(200).json(users);
// };
// const getUserById = (req, res) => {
//   const id = +req.params.id;
//   const user = users.find((u) => u.id === id);
//   if (!user) {
//     return res.status(404).json({
//       message: "User not found",
//     });
//   }
//   res.status(200).json(user);
// };
// const updateUser = (req, res) => {
//   const id = +req.params.id;

//   const user = users.find((u) => u.id === id);
//   if (!user) {
//     return res.status(404).json({
//       message: "User not found",
//     });
//   }

//   const { name, email } = req.body;

//   user.name = name || user.name;
//   user.email = email || user.email;

//   res.status(200).json(user);
// };

// const deleteUser = (req, res) => {
//   const id = +req.params.id;

//   const userIndex = users.findIndex((user) => user.id === id);

//   if (userIndex === -1) {
//     return res.status(404).json({
//       message: "User not found",
//     });
//   }

//   users.splice(userIndex, 1);

//   res.status(200).json({
//     message: "User deleted successfully",
//   });
// };
