import mongoose from "mongoose";
import Challenge from "../models/Challenge";

export const getChallenges = async () => {
  return Challenge.find();
};

export const joinChallenge = async (challengeId: string, userId: string) => {
  const challenge = await Challenge.findById(challengeId);
  if (!challenge) throw new Error("Challenge not found");

  // Check if user is already in participants
  const alreadyJoined = challenge.participants.some(
    (id) => id.toString() === userId
  );

  if (!alreadyJoined) {
    challenge.participants.push(new mongoose.Types.ObjectId(userId));
    await challenge.save();
  }

  return challenge;
};
