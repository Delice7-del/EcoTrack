import mongoose, { Document, Schema } from "mongoose";

// Define an interface for TypeScript
export interface IRecyclingPoint extends Document {
  name: string;
  location: string;
  type: "plastic" | "paper" | "metal" | "organic";
  capacity: number;
  status: "active" | "full" | "inactive";
  createdAt: Date;
}

// Define the schema
const RecyclingPointSchema: Schema = new Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ["plastic", "paper", "metal", "organic"], required: true },
  capacity: { type: Number, default: 0 },
  status: { type: String, enum: ["active", "full", "inactive"], default: "active" },
  createdAt: { type: Date, default: Date.now }
});

// Export the model
export default mongoose.model<IRecyclingPoint>("RecyclingPoint", RecyclingPointSchema);
