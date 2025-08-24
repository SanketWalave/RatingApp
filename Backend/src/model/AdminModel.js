import db from "../../db.js";

const addAdmin = (uname, email,  hashedPassword,role) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO user (name, email, password, role) VALUES (?, ?, ?, ?)";
        db.query(sql, [uname, email, hashedPassword, role], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}
const addStore = (storename, email, hashedPassword, address) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO store (name, email, password, address) VALUES (?, ?, ?, ?)";
        db.query(sql, [storename, email, hashedPassword, address], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

const getStore = () => {
    return new Promise((resolve, reject) => {
        const sql = "select *from store";
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    }
    );
};
const getStoreByIdtoUpdate = (id) => {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM store WHERE id = ?";
        db.query(sql, [id], (err, results) => {
            if (err) return reject(err);
            resolve(results[0]);
        });
    });
};
const updateStore = (id, storename, email,hashedPassword, address) => {
    return new Promise((resolve, reject) => {
        const sql = "UPDATE store SET name = ?, email = ?, address = ? ,password =? WHERE id = ?";
        db.query(sql, [storename, email, address,hashedPassword, id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

const getNormalUsers = () => {
    return new Promise((resolve, reject) => {
        const sql = "select *from normal_user";
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

const getUsers=()=>{
    return new Promise((resolve,reject)=>{
        const sql="select * from user";
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};
const getRatingsWithShopName=()=>{
    return new Promise((resolve, reject) => {
        const sql="select u.name,u.address, s.name,s.address,r.rating from store s join ratings r on s.id=r.store_id join normal_user u on u.id=r.user_id";
        db.query(sql,  (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}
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
export { addAdmin, addStore, getStore, getStoreByIdtoUpdate ,
    updateStore, getNormalUsers,getUsers,login,updatePassword,getUserByEmail
,getRatingsWithShopName};