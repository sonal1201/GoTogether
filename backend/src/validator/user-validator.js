import { body } from "express-validator";

export const registerValidator = [
  body("email").isEmail().withMessage("Invaild Email"),
  body("fullname.firstname")
    .isLength({ min: 3 })
    .withMessage("Firstname should be atleast 3 charcters long"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("password should be atleast 6 charcters long"),
];
