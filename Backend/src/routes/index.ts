import { Router } from "express";
import studentTrackerRoutes from "./studentTracker";

const router = Router();


/**
 * @route /api/studentTracker
 * @description Route level middleware for studentTracking features 
 */ 

router.use("/studentTracker", studentTrackerRoutes);




export default router;