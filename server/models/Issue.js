import mongoose from "mongoose";

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: "General",
    },
     ward: { 
      type: String, 
      required: true 
    },
    location: { 
      type: String, 
      required: true 
    },   
    image: { 
      type: String, 
      default: null 
    },

    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    assignedTo: {
      type: String,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Issue", issueSchema);