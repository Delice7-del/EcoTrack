import mongoose, { Document, Schema } from "mongoose";

export interface IActivity extends Document {
  user: mongoose.Types.ObjectId;
  type: string;
  description: string;
  date: Date;
}

const ActivitySchema: Schema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, required: true },
  description: { type: String },
  date: { type: Date, default: Date.now },
});

export default mongoose.model<IActivity>("Activity", ActivitySchema);
