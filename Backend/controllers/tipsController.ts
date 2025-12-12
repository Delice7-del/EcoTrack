import { Request, Response } from "express";
import Tip, { ITip } from "../models/Tip";

// Get all tips
export const getTips = async (req: Request, res: Response) => {
  try {
    const tips: ITip[] = await Tip.find();
    res.json(tips);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Create tip
export const createTip = async (req: Request, res: Response) => {
  try {
    const tip = new Tip(req.body);
    await tip.save();
    res.status(201).json(tip);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Update tip
export const updateTip = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const tip = await Tip.findByIdAndUpdate(id, req.body, { new: true });
    if (!tip) return res.status(404).json({ message: "Tip not found" });
    res.json(tip);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Delete tip
export const deleteTip = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const tip = await Tip.findByIdAndDelete(id);
    if (!tip) return res.status(404).json({ message: "Tip not found" });
    res.json({ message: "Tip deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
