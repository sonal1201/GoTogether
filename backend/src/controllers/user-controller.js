import { validationResult } from "express-validator";
import userModel from "../model/user-model.js";
import { createUser } from "../services/user-service.js";

export const registerUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    const { fullname, email, password } = req.body;

    const isUserExisted = await userModel.findOne({ email });

    if (isUserExisted) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await userModel.hashPassword(password);

    const user = await createUser({
      firstname: fullname.firstname,
      lastname: fullname.lastname,
      email,
      password: hashedPassword,
    });

    const token = user.generateAuthToken();

    res.status(200).json({
      message: "User created Successfully",
      token
    });
  } catch (error) {
    console.log(error)
    res.status(500).json({
        message: error.message
    })
  }
};
