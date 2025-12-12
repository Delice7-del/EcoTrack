import { Request, Response } from "express";
import Challenge, { IChallenge } from "../models/Challenge";

// Get all challenges
export const getChallenges = async (req: Request, res: Response) => {
  try {
    const challenges: IChallenge[] = await Challenge.find();
    res.json(challenges);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// Create challenge
export const createChallenge = async (req: Request, res: Response) => {
  try {
    const challenge = new Challenge(req.body);
    await challenge.save();
    res.status(201).json(challenge);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Update challenge
export const updateChallenge = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const challenge = await Challenge.findByIdAndUpdate(id, req.body, { new: true });
    if (!challenge) return res.status(404).json({ message: "Challenge not found" });
    res.json(challenge);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// Delete challenge
export const deleteChallenge = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const challenge = await Challenge.findByIdAndDelete(id);
    if (!challenge) return res.status(404).json({ message: "Challenge not found" });
    res.json({ message: "Challenge deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
