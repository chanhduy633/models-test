const productSchema = {
  _id: ObjectId,           // ID duy nhất do MongoDB tạo
  name: String,            // Tên sản phẩm
  description: String,     // Mô tả sản phẩm
  price: Number,           // Giá bán (phải > 0)
  quantity: Number,        // Số lượng tồn kho hiện tại (>= 0)
  stock: Number,           // Tổng số lượng nhập vào (tùy chọn, có thể gộp với quantity)
  sold: Number,            // Số lượng đã bán
  image_url: String,       // URL hình ảnh đại diện
  createdAt: Date,         // Thời gian tạo (tự động)
  updatedAt: Date          // Thời gian cập nhật gần nhất (tự động)
};