const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: [true, "id is required"],
      unique: true,
      index: true,
      minlength: [1, "id must be at least 1 character"],
      maxlength: [50, "id must be at most 50 characters"],
    },
    title: {
      type: String,
      required: [true, "title is required"],
      minlength: [1, "title must be at least 1 character"],
      maxlength: [200, "title must be at most 200 characters"],
    },
    author: {
      type: String,
      required: [true, "author is required"],
      minlength: [2, "author must be at least 2 characters"],
      maxlength: [100, "author must be at most 100 characters"],
    },
    year: {
      type: Number,
      required: [true, "year is required"],
      min: [1000, "year must be 1000 or later"],
      max: [new Date().getFullYear(), `year cannot be in the future`],
      validate: {
        validator: Number.isInteger,
        message: "year must be an integer",
      },
    },
    genre: {
      type: String,
      required: [true, "genre is required"],
      minlength: [2, "genre must be at least 2 characters"],
      maxlength: [50, "genre must be at most 50 characters"],
    },
    summary: {
      type: String,
      required: [true, "summary is required"],
      minlength: [20, "summary must be at least 20 characters"],
      maxlength: [1000, "summary must be at most 1000 characters"],
    },
    price: {
      type: mongoose.Decimal128,
      required: [true, "price is required"],
      get: (v) => v?.toString(),
      validate: {
        validator: (v) => parseFloat(v.toString()) > 0,
        message: "price must be greater than 0",
      },
    },
  },
  {
    toJSON: {
      getters: true,
      virtuals: false,
      transform(_doc, ret) {
        delete ret.__v;
        delete ret._id;
        return ret;
      },
    },
    toObject: { getters: true, virtuals: false },
  }
);

module.exports = mongoose.model("Book", bookSchema);
