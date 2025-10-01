const cartSchema = {
  _id: ObjectId,
  userId: ObjectId,        // Mỗi user có 1 giỏ hàng
  items: [{
    productId: ObjectId,
    quantity: Number,
    addedAt: Date          // Thời gian thêm vào giỏ
  }],
  updatedAt: Date          // Cập nhật khi có thay đổi
};