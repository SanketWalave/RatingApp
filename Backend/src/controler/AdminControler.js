import * as adminModel from "../model/AdminModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import { configDotenv } from "dotenv";
export const addAdmin = (req, res) => {
    const { uname, email, password,role } = req.body;
    if (!uname || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    adminModel.addAdmin(uname, email, hashedPassword,role)
        .then(result => {
            res.status(201).json({ message: "Admin added successfully", adminId: result.insertId });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

export const addStore  = (req, res) => {
    const { storename,email,password,address} = req.body;
    if (!storename || !email || !password || !address) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
   
    adminModel.addStore(storename, email, hashedPassword, address)
        .then(result => {
            res.status(201).json({ message: "Shop added successfully", shopId: result.insertId });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

export const getStore = (req, res) => {
    adminModel.getStore()
        .then(results => {
            res.status(200).json(results);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}   

export const getStoreByIdtoUpdate = (req, res) => {
    const { id } = req.query;
    if (!id) {
        return res.status(400).json({ message: "Store ID is required" });
    }
    // Assuming you have a function to get store by ID
    adminModel.getStoreByIdtoUpdate(id)
        .then(store => {
            if (!store) {
                return res.status(404).json({ message: "Store not found" });
            }
            res.status(200).json(store);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

export const updateStore = (req, res) => {
    const { id, storename, email, password, address } = req.body;
    if (!id || !storename || !email || !password || !address) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    // Assuming you have a function to update store details
    adminModel.updateStore(id, storename, email, hashedPassword, address)
        .then(() => {
            res.status(200).json({ message: "Store updated successfully" });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

export const getNormalUsers = (req, res) => {
    adminModel.getNormalUsers()
        .then(results => {
            res.status(200).json(results);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}
export const getUsers=(req,res)=>{
    adminModel.getUsers()
     .then(results => {
            res.status(200).json(results);
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}
export const getRatingsWithShopName=(req,res)=>{
    adminModel.getRatingsWithShopName()
    .then(results => {
            res.status(200).json(results);
            console.log(results);
            
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}


export const login = (req, res) => {
    console.log("login called");
  const { email, password } = req.body;

  adminModel.login(email)
    .then(result => {
      if (result.length > 0) {
        const user = result[0];
        console.log(user.name);
        
        const isMatch = bcrypt.compareSync(password, user.password);
        if (isMatch) {
          // Generate JWT
          const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,  // replace with process.env.JWT_SECRET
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



export const changePassword = (req, res) => {
    const { email, oldPassword, newPassword } = req.body;
    if (!email || !oldPassword || !newPassword) {
        return res.status(400).json({ message: "All fields are required" });
    }
    // Fetch user by email
    adminModel.getUserByEmail(email)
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
            return adminModel.updatePassword(email, hashedNewPassword);
        })
        .then(() => {
            res.status(200).json({ message: "Password changed successfully" });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: "Database error", error: err });
        });
}

