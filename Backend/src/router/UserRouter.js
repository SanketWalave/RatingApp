// src/router/Router.js
// const express = require("express");
import express from "express";
const router = express.Router();
import *as userControler from "../controler/UserControler.js";
import e from "express";
router.get("/", (req, res) => {
  res.send("Router working ✅");
});

router.post("/login",userControler.login)
router.post("/register",userControler.register); 
router.post("/changePassword",userControler.changePassword);
router.get("/getDatatoupdateUser",userControler.getDatatoupdateUser)
router.post("/updateUser",userControler.updateUser)
router.post("/deleteUser",userControler.deleteUser)
router.post("/addShopRating",userControler.addShopRating); 
router.get("/getShops",userControler.getShops);
router.get("/getRatingToUpdate",userControler.getRatingToUpdate);
router.post("/updateRating",userControler.updateRating);
router.get("/getUSerRatingsWithStore",userControler.getUSerRatingsWithStore);
export default router;
