const userSchema = {
  _id: ObjectId,       
  email: String,        
  password: String,     
  full_name: String,       
  phone: String,         
  address: {            
    street: String,        
    city: String,         
    district: String,   
    ward: String          
  },
  role: String,         
  createdAt: Date,       
  updatedAt: Date      
};