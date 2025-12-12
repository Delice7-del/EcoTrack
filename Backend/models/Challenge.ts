import { Schema, model, Document, Types } from "mongoose";

export interface IChallenge extends Document {
title: string;
description: string;
points: number;
participants: Types.ObjectId[];   // Array of User ObjectIds
}

const ChallengeSchema = new Schema<IChallenge>(
{
title: { type: String, required: true },
description: { type: String, required: true },
points: { type: Number, default: 0 },

participants: [
  {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
],


},
{ timestamps: true }
);

export default model<IChallenge>("Challenge", ChallengeSchema);
