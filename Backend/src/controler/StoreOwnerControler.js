import * as storeModel from "../model/StoreOwnerModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

export const login = (req, res) => {
  const { email, password } = req.body;

  storeModel
    .login(email)
    .then((result) => {
      if (result.length > 0) {
        const user = result[0];
        console.log("User login:", user.name);

        const isMatch = bcrypt.compareSync(password, user.password);
        if (isMatch) {
          // ✅ Generate JWT with secret from env
          const token = jwt.sign(
            { id: user.id, role: user.role },
             process.env.JWT_SECRET,  // replace with process.env.JWT_SECRET
            { expiresIn: "1h" }
          );

          res.status(200).json({
            message: "Login successful",
            token,
            user: { id: user.id, email: user.email, role: user.role },
          });
        } else {
          res.status(401).json({ message: "Invalid email or password" });
        }
      } else {
        res.status(401).json({ message: "Invalid email or password" });
      }
    })
    .catch((err) => {
      console.error("Error logging user:", err);
      res.status(500).json({ message: "Server error" });
    });
};

export const changePassword = (req, res) => {
  const { email, oldPassword, newPassword } = req.body;
  if (!email || !oldPassword || !newPassword) {
    return res.status(400).json({ message: "All fields are required" });
  }
  // Fetch user by email
  storeModel
    .getUserByEmail(email)
    .then((user) => {
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      // Compare old password
      const isMatch = bcrypt.compareSync(oldPassword, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Old password is incorrect" });
      }
      // Hash new password and update
      const hashedNewPassword = bcrypt.hashSync(newPassword, 10);
      return storeModel.updatePassword(email, hashedNewPassword);
    })
    .then(() => {
      res.status(200).json({ message: "Password changed successfully" });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ message: "Database error", error: err });
    });
};

export const viewRatings = (req, res) => {
  const { storeId } = req.body;
  if (!storeId) {
    return res.status(400).json({ message: "User ID is required" });
  }
  storeModel
    .viewRatings(storeId)
    .then((ratings) => {
      res.status(200).json(ratings);
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ message: "Database error", error: err });
    });
};

export const deleteStore = (req, res) => {
  const { storeId } = req.body;
  if (!storeId) {
    return res.status(400).json({ message: "User ID is required" });
  }
  storeModel
    .deleteStore(storeId)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ message: "Database error", error: err });
    });
};
