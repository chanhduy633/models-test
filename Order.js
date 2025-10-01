const orderSchema = {
  _id: ObjectId,
  orderNumber: String,     
  userId: ObjectId,      
  items: [{             
    productId: ObjectId,
    name: String,         
    price: Number,         
    quantity: Number,
    image: String        
  }],
  totalAmount: Number,     
  shippingFee: Number,     
  finalAmount: Number,     
  shippingAddress: {      
    name: String,          // Người nhận
    phone: String,
    street: String,
    city: String,
    district: String,
    ward: String
  },
  status: String,          // Trạng thái đơn: 'pending', 'confirmed', 'shipping', 'delivered', 'cancelled'
  paymentId: ObjectId,     // Liên kết với bản ghi thanh toán
  paymentStatus: String,   // Trạng thái thanh toán riêng
  notes: String,           // Ghi chú của khách (ví dụ: "Giao sau 6h tối")
  createdAt: Date,
  updatedAt: Date
};