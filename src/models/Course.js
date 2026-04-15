import mongoose, { Schema } from "mongoose";

const courseSchema = new Schema(
  {
    id: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    instructor: { type: String, required: true },
    price: { type: Number, required: true },
    seats: { type: Number, required: true },
    image: { type: String, required: true },
    catId: { type: Number, required: true },
    category: { type: String, required: true }
  },
  {
    timestamps: true,
  }
);

const Course = mongoose.models.Course || mongoose.model("Course", courseSchema);

export default Course;
