import { Request, Response } from "express";
import Waste, { IWaste } from "../models/Waste";

// Get all waste entries
export const getWaste = async (req: Request, res: Response) => {
  try {
    const wastes: IWaste[] = await Waste.find().populate("user", "-password");
    res.json(wastes);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Create waste entry
export const createWaste = async (req: Request, res: Response) => {
  try {
    const waste = new Waste({ ...req.body, user: req.user?._id });
    await waste.save();
    res.status(201).json(waste);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Update waste entry
export const updateWaste = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const waste = await Waste.findByIdAndUpdate(id, req.body, { new: true });
    if (!waste) return res.status(404).json({ message: "Waste entry not found" });
    res.json(waste);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Delete waste entry
export const deleteWaste = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const waste = await Waste.findByIdAndDelete(id);
    if (!waste) return res.status(404).json({ message: "Waste entry not found" });
    res.json({ message: "Waste entry deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
