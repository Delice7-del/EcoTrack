import { Request, Response } from "express";
import Activity, { IActivity } from "../models/Activity";

// Get all activities
export const getActivities = async (req: Request, res: Response) => {
  try {
    const activities: IActivity[] = await Activity.find().populate("user", "-password");
    res.json(activities);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Create activity
export const createActivity = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: 'Not authorized' });

    // `req.user` is a Mongoose document; cast to any to access `_id` safely.
    const userId = (req.user as any)._id ?? (req.user as any).id;
    const activity = new Activity({ ...req.body, user: userId });
    await activity.save();
    res.status(201).json(activity);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Update activity
export const updateActivity = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const activity = await Activity.findByIdAndUpdate(id, req.body, { new: true });
    if (!activity) return res.status(404).json({ message: "Activity not found" });
    res.json(activity);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Delete activity
export const deleteActivity = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const activity = await Activity.findByIdAndDelete(id);
    if (!activity) return res.status(404).json({ message: "Activity not found" });
    res.json({ message: "Activity deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
