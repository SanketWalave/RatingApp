import e from "express";
import express from "express";
import { Router } from 'express';
const adminRouter = Router();
// import * as adminController from "../controler/AdminController.js";
import *as adminController from "../controler/AdminControler.js";
import { verifyToken } from "../middleware/auth.js";

adminRouter.get("/adminDashboard", verifyToken, (req, res) => {
  res.json({ message: "Welcome Admin", user: req.user });
});


adminRouter.post("/addAdmin", adminController.addAdmin);
adminRouter.post("/addStore", adminController.addStore);
adminRouter.get("/getStore", adminController.getStore);
adminRouter.post("/login",adminController.login)
adminRouter.get("/getStoreByIdtoUpdate", adminController.getStoreByIdtoUpdate);
adminRouter.post("/updateStore", adminController.updateStore);
adminRouter.get("/getNormalUsers", adminController.getNormalUsers);
adminRouter.get("/getUsers",adminController.getUsers)
adminRouter.get("/getRatingsWithShopName",adminController.getRatingsWithShopName)
// adminRouter.get("/getRatingsWithUserAndStore", adminController.getRatingsWithUserAndStore);
export default adminRouter;