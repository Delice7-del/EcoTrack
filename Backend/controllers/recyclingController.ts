import { Request, Response } from "express";
import RecyclingPoint, { IRecyclingPoint } from "../models/RecyclingPoint";
import { calculatePoints } from "../utils/calculatePoints";

// Get all recycling points
export const getRecyclingPoints = async (req: Request, res: Response) => {
  try {
    const points: IRecyclingPoint[] = await RecyclingPoint.find();
    res.json(points);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new recycling point
export const createRecyclingPoint = async (req: Request, res: Response) => {
  const { name, location, type, capacity, status } = req.body;

  try {
    const point = new RecyclingPoint({ name, location, type, capacity, status });
    await point.save();

    // Optional: calculate points (for mobile app)
    const pointsAwarded = calculatePoints(type, capacity);

    res.status(201).json({ point, pointsAwarded });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Update recycling point
export const updateRecyclingPoint = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const point = await RecyclingPoint.findByIdAndUpdate(id, updates, { new: true });
    if (!point) return res.status(404).json({ message: "Recycling point not found" });

    res.json(point);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Delete recycling point
export const deleteRecyclingPoint = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const point = await RecyclingPoint.findByIdAndDelete(id);
    if (!point) return res.status(404).json({ message: "Recycling point not found" });

    res.json({ message: "Recycling point deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
