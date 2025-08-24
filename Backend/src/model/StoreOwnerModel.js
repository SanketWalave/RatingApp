import db from "../../db.js";



const login=(user_email) => {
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

const updatePassword = (email, hashedNewPassword) => {
    return new Promise((resolve, reject) => {   
        const sql = "UPDATE user SET password = ? WHERE email = ?";
        db.query(sql, [hashedNewPassword, email], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};
const getUserByEmail = (email) => {
    return new Promise((resolve, reject) => {   
        const sql = "select *from user where email=?";
        db.query(sql, [ email], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};
const viewRatings=(storeId)=>{
    return new Promise((resolve, reject) => {
        const sql = `
            select u.name,u.address, s.name,s.address,r.rating from store s join ratings r on s.id=r.store_id join normal_user u on u.id=r.user_id  where r.store_id=?`;
        db.query(sql, [storeId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

const deleteStore=(storeId)=>{
    return new Promise((resolve, reject) => {
        const sql = `delete from store where id=?`;
        db.query(sql, [storeId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

export {login,updatePassword,getUserByEmail,viewRatings,deleteStore};