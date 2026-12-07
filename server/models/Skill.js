const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    icon: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      // CUSTOMIZE: Must exactly match the categories array in
      // Skills.jsx and AdminSkills.jsx.
      // Skills added with a category not in this list will be rejected by MongoDB.
      enum: [
        "Generative / Agentic AI",
        "Languages & Core",
        "ML / DL",
        "Backend & APIs",
        "Cloud & DevOps",
        "Databases & Systems",
      ],
      required: true,
    },
    visible: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Skill", skillSchema);
