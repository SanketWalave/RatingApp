// src/model/UserModel.js
// const db = require("../../db.js");
import db from "../../db.js"

export const register = (uname, email, address, hashedPassword) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO normal_user (name, email, address, password) VALUES (?, ?, ?, ?)";
        db.query(sql, [uname, email, address, hashedPassword], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

export const getUserByEmail = (email) => {
    return new Promise((resolve, reject) => {   
        const sql = "SELECT * FROM normal_user WHERE email = ?";
        db.query(sql, [email], (err, results) => {
            if (err) return reject(err);
            resolve(results[0]);
        });
    });
};

export const updatePassword = (email, hashedNewPassword) => {
    return new Promise((resolve, reject) => {   
        const sql = "UPDATE normal_user SET password = ? WHERE email = ?";
        db.query(sql, [hashedNewPassword, email], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

export const addShopRating = (shopId, rating,userId) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO ratings (store_id, rating,user_id) VALUES (?, ?,?)";
        db.query(sql, [shopId, rating,userId], (err, result) => {
           if (err) return reject(err);
            resolve(result);
        });
    });
};

export const getShops = () => {
    return new Promise((resolve, reject) => {   
        const sql = "select *from store";
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    }   );
};

export const getRatingToUpdate = (storeId,userId) => {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?";
        db.query(sql, [storeId,userId], (err, results) => {
            if (err) return reject(err);
            resolve(results[0]);
        });
    });
};

export const updateRating = (shopId, userId, rating) => {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE ratings 
            SET rating = ? 
            WHERE store_id = ? AND user_id = ?`;

        db.query(sql, [rating, shopId, userId], (err, result) => {
            if (err) return reject(err);
            if (result.affectedRows === 0) {
                return reject(new Error("No rating found to update"));
            }
            resolve(result);
        });
    });
};
export const getUSerRatingsWithStore = (storeId) => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT r.id as ratingId, r.rating, s.id as storeId, s.name as storeName, s.email as storeEmail,s.avgrating, s.address as storeAddress
            FROM ratings r
            JOIN store s ON r.store_id = s.id
            WHERE r.store_id = ?`;
        db.query(sql, [storeId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

export const login=(user_email) => {
    console.log("user login called");
    return new Promise((resolve, reject) => {
        db.query("select * FROM user WHERE email = ?",[user_email],(err,result)=>{
            if (err) {
                console.error("Error loging user:", err);
                reject("no user user: " + err);
            } else {
                console.log("login sucsessfull:", result);
                console.log(result);
                resolve(result); // e.g., { affectedRows: 1 }
            }
        });
    });
};

export const getDatatoupdateUser=(id)=>{
     return new Promise((resolve, reject) => {
        db.query("select * FROM normal_user WHERE id = ?",[id],(err,result)=>{
            if (err) {
                console.error("not found:", err);
                reject("no user user: " + err);
            } else {
                console.log("user found:", result);
                console.log(result);
                resolve(result); // e.g., { affectedRows: 1 }
            }
        });
    });
}


export const updateUser = (id, uname, email,  hashedPassword) => {
  return new Promise((resolve, reject) => {
    const sql = "UPDATE user SET name=?, email=?,  password=? WHERE id=?";
    db.query(sql, [uname, email,  hashedPassword, id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

export const deleteUser=(id)=>{
    return new Promise((resolve, reject) => {
    const sql = "delete from user where id=?";
    db.query(sql, [ id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
}


// module.exports = { register };
