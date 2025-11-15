// backend/models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name for this product."],
    },
    price: {
      type: Number,
      required: [true, "Please provide a price for this product."],
    },
    desc: {
      type: String,
      required: [true, "Please provide a short description for this product."],
    },
    fullDesc: {
      type: String,
      required: [true, "Please provide a full description for this product."],
    },
    category: {
      type: String,
      enum: ["Streaming", "Gaming", "Software", "Other"],
      required: [true, "Please specify the product category."],
    },
    productType: {
      type: String,
      enum: ["account", "subscription", "license", "gift-card"],
      required: [true, "Please specify the product type."],
    },
    platform: {
      type: String,
      required: [true, "Please specify the platform (e.g., Netflix, PlayStation, Windows)."],
    },
    subscriptionDuration: {
      type: String,
      enum: ["1-month", "3-months", "6-months", "1-year", "lifetime", "N/A"],
      default: "N/A",
    },
    deliveryMethod: {
      type: String,
      enum: ["email", "instant", "manual"],
      default: "email",
    },
    views: {
      type: Number,
      default: 0,
    },
    stars: {
      type: Number,
      default: 0,
    },
    sold: {
      type: Number,
      default: 0,
    },
    pictures: {
      type: [String],
      required: [true, "Please provide at least one image for this product."],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Reuse existing model if already compiled (important in serverless)
const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
