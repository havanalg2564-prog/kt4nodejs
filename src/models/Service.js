import mongoose from "mongoose"

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Название товара не может быть пустой"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Описание товара не может быть пустой"],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, "Цена товара не может быть пустой"],
    min: 0,
  },
  category: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  images: {
    type: Array,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  }
})

export default mongoose.model("Service", serviceSchema)