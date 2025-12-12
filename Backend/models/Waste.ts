import mongoose, { Document, Schema } from "mongoose";

export interface IWaste extends Document {
  type: string;
  amount: number; // e.g., kg
  location: string;
  user: mongoose.Types.ObjectId;
  date: Date;
}

const WasteSchema: Schema = new Schema({
  type: { type: String, required: true },
  amount: { type: Number, required: true },
  location: { type: String },
  user: { type: Schema.Types.ObjectId, ref: "User" },
  date: { type: Date, default: Date.now },
});

export default mongoose.model<IWaste>("Waste", WasteSchema);
