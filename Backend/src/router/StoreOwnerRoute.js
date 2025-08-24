import e from "express";
import express from "express";
import { Router } from 'express';
const storeRouter = Router();
// import * as adminController from "../controler/AdminController.js";
import *as storeController from "../controler/StoreOwnerControler.js";

storeRouter.post("/login",storeController.login);
storeRouter.post("/changePassword",storeController.changePassword);
storeRouter.get("/viewRatings",storeController.viewRatings);
storeRouter.post("/deleteStore",storeController.deleteStore)

export default storeRouter;
 