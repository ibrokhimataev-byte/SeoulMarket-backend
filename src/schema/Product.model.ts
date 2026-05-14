import mongoose, { Schema } from "mongoose";
import {
  ProductStatus,
  ProductCollection,
  ProductSize,
  ProductVolume,
} from "../libs/enums/product.enum";

const productSchema = new Schema(
  {
    productStatus: {
      type: String,
      enum: ProductStatus,
      default: ProductStatus.DRAFT,
    },

    productCollection: {
      type: String,
      enum: ProductCollection,
      required: true,
    },

    productName: {
      type: String,
      required: true,
    },

    productPrice: {
      type: Number,
      required: true,
    },

    productLeftCount: {
      type: Number,
      required: true,
    },

    productSize: {
      type: String,
      enum: ProductSize,
      default: ProductSize.STANDARD,
    },

    productVolume: {
      type: Number,
      enum: ProductVolume,
      default: ProductVolume.ML_50,
    },

    productDesc: {
      type: String,
    },

    productImages: {
      type: [String],
      default: [],
      required: true,
    },

    productViews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

productSchema.index(
  { productName: 1, productSize: 1, productVolume: 1 },
  { unique: true },
);
export default mongoose.model("Product", productSchema);
