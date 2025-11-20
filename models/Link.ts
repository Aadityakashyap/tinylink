import mongoose, { Schema, Document } from "mongoose";

export interface ILink extends Document {
  code: string;
  url: string;
  createdAt: Date;
  totalClicks: number;
  lastClicked?: Date;
}

const LinkSchema = new Schema<ILink>({
  code: { type: String, required: true, unique: true },
  url: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  totalClicks: { type: Number, default: 0 },
  lastClicked: { type: Date },
});

export default mongoose.models.Link || mongoose.model<ILink>("Link", LinkSchema);
