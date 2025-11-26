import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: { type: String, required: true }, // Example: "1BHK for rent in Ameerpet"
    description: { type: String },

    city: { type: String, required: true },
    state: { type: String, required: true },
    locality: { type: String },
    pincode: { type: String },

    rent: { type: Number, required: true },
    deposit: { type: Number, default: 0 },

    propertyType: {
      type: String,
      enum: ["entire_floor", "private_room", "shared_room"],
      required: true,
    },

    furnishing: {
      type: String,
      enum: ["unfurnished", "semi", "fully"],
      default: "unfurnished",
    },

    preferredTenants: {
      type: String,
      enum: ["any", "family", "bachelors", "students"],
      default: "any",
    },

    amenities: {
      wifi: { type: Boolean, default: false },
      parking: { type: Boolean, default: false },
      water24x7: { type: Boolean, default: false },
      powerBackup: { type: Boolean, default: false },
      lift: { type: Boolean, default: false }
    },

    images: [{ type: String }],

    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);
