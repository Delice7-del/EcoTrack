import mongoose, { Document, Schema } from "mongoose";

export interface ITip extends Document {
  title: string;
  content: string;
}

const TipSchema: Schema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<ITip>("Tip", TipSchema);
