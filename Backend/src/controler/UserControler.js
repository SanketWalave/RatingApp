// src/controler/UserControler.js
// const bcrypt = require("bcrypt");
// const userModel = require("../model/UserModel.js");
import bcrypt from "bcrypt";
import *as userModel from "../model/UserModel.js";
import express from "express";
import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";
export const register = (req, res) => {
    const { uname, email, address, password } = req.body;
    if (!uname || !email || !address || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    userModel.register(uname, email, address, hashedPassword)
        .then(result => {
            res.status(201).json({ message: "User registered successfully", userId: result.insertId });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
};

export const changePassword = (req, res) => {
    const { email, oldPassword, newPassword } = req.body;
    if (!email || !oldPassword || !newPassword) {
        return res.status(400).json({ message: "All fields are required" });
    }
    // Fetch user by email
    userModel.getUserByEmail(email)
        .then(user => {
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
            return userModel.updatePassword(email, hashedNewPassword);
        })
        .then(() => {
            res.status(200).json({ message: "Password changed successfully" });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}
export const addShopRating = (req, res) => {
    try {
        const token = req.headers["authorization"]?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }


        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.id || decoded.userId;

        const { shopId, rating } = req.body;
        if (!shopId || !rating) {
            return res.status(400).json({ message: "Shop ID and rating are required" });
        }

        userModel.addShopRating(shopId, rating, userId)
            .then(result => res.status(200).json({ message: "Shop rated successfully", result }))
            .catch(err => {
                console.error(err);
                res.status(500).json({ message: "Database error", error: err });
            });

    } catch (err) {
        console.error("Auth error:", err);
        res.status(401).json({ message: "Invalid or expired token" });
    }
};


export const getShops = (req, res) => {
    console.log("getShops called controller");
    userModel.getShops()
        .then(shops => {
            console.log(shops);
            res.status(200).json({ shops });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

export const getRatingToUpdate = (req, res) => {
    const { storeId } = req.query;
    const userId = req.body.userId;
    if (!storeId || !userId) {
        return res.status(400).json({ message: "Shop ID is required" });
    }
    // Assuming you have a function to get rating by shop ID
    userModel.getRatingToUpdate(storeId, userId)
        .then(rating => {
            if (!rating) {
                return res.status(404).json({ message: "Rating not found" });
            }
            res.status(200).json(rating);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

export const updateRating = (req, res) => {
    const { shopId, rating, userId } = req.body;

    if (!shopId || !userId || !rating) {
        return res.status(400).json({ message: "shopId, userId and rating are required" });
    }

    userModel.updateRating(shopId, userId, rating)
        .then(() => {
            res.status(200).json({ message: "Rating updated successfully ✅" });
        })
        .catch(err => {
            console.error("Error updating rating:", err);
            res.status(500).json({ message: "Database error", error: err });
        });
};

export const getUSerRatingsWithStore = (req, res) => {
    const storeId = req.query.storeId;
    if (!storeId) {
        return res.status(400).json({ message: "User ID is required" });
    }
    userModel.getUSerRatingsWithStore(storeId)
        .then(ratings => {
            res.status(200).json(ratings);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}


// export const login = (req, res) => {
//   const { email, password } = req.body;

//   storeModel.login(email)
//     .then(result => {
//       if (result.length > 0) {
//         const user = result[0];
//         console.log(user.name);

//         const isMatch = bcrypt.compareSync(password, user.password);
//         if (isMatch) {
//           // Generate JWT
//           const token = jwt.sign(
//             { id: user.id, role: user.role },
//             "your_secret_key",  // replace with process.env.JWT_SECRET
//             { expiresIn: "1h" }
//           );

//           res.status(200).json({
//             message: "Login successful",
//             token,
//             user: { id: user.id, email: user.email, role: user.role }
//           });
//         } else {
//           res.status(401).json({ message: "Invalid email or password" });
//         }
//       } else {
//         res.status(401).json({ message: "Invalid email or password" });
//       }
//     })
//     .catch(err => {
//       console.error("Error logging user:", err);
//       res.status(500).json({ message: "Server error" });
//     });
// };


export const getDatatoupdateUser = (req, res) => {
    const { id } = req.query;
    userModel.getDatatoupdateUser(id)
        .then(result => {
            res.status(200).json(result);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

//  export const updateUser=(req,res)=>{
//     const { id,uname, email, address, password } = req.body;
//     if (!uname || !email || !address || !password) {
//         return res.status(400).json({ message: "All fields are required" });
//     }
//     const hashedPassword = bcrypt.hashSync(password, 10);
//     userModel.updateUser(id,uname, email, address, hashedPassword)   
//         .then(result => {
//             res.status(201).json({ message: "User registered successfully", userId: result.insertId });
//         })
//         .catch(err => {
//             console.error(err);
//             res.status(500).json({ message: "Database error", error: err });
//         });
//  }

export const login = (req, res) => {
    const { email, password } = req.body;

    userModel.login(email) // <-- changed from storeModel to userModel
        .then(result => {
            if (result.length > 0) {
                const user = result[0];
                const isMatch = bcrypt.compareSync(password, user.password);

                if (isMatch) {
                    const token = jwt.sign(
                        { id: user.id, role: user.role },
                        process.env.JWT_SECRET,
                        { expiresIn: "1h" }
                    );

                    res.status(200).json({
                        message: "Login successful",
                        token,
                        user: { id: user.id, email: user.email, role: user.role }
                    });
                } else {
                    res.status(401).json({ message: "Invalid email or password" });
                }
            } else {
                res.status(401).json({ message: "Invalid email or password" });
            }
        })
        .catch(err => {
            console.error("Error logging user:", err);
            res.status(500).json({ message: "Server error" });
        });
};

export const updateUser = (req, res) => {
    const { id, uname, email, password } = req.body;
    if (!uname || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    userModel.updateUser(id, uname, email, hashedPassword)
        .then(result => {
            res.status(200).json({ message: "User updated successfully", userId: id });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
};

export const deleteUser = (req, res) => {
    console.log(req.body);
    const { id } = req.body;
    userModel.deleteUser(id)
        .then(result => {
            res.status(200).json(result);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

// module.exports = { register };
