import mongoose from 'mongoose';

const technicianSchema = new mongoose.Schema({
      
            name: {
                  type:String,
                  required: true,
            },
            email : {
                  type:String,
                  required:true,
                  unique:true,
            },
            phone:{
                  type:String,
                  required:true,
                  unique:true,
            },
            password:{
                  type:String,
                  required:true,
            },
            skills:[String],
            availability:{
                  type:Boolean,
                  default:true,
            },
            isVerified:{
                  type:Boolean,
                  default:false,
            },
            lastLogin:{
                  type:Date,
                  default:Date.now,
            },
            profilePicture: {
                  type: String,
                  default: 'default.jpg',
            },
            rating: {
                  type: Number,
                  default: 0,
            },
            reviews: [{
                  customerId: {
                        type: mongoose.Schema.Types.ObjectId,
                        ref: 'Customer',
                  },
                  comment: String,
                  rating: Number,
            }],
            location: {
                  type: {
                        type: String,
                        enum: ['Point'],
                        default: 'Point',
                  },
                  coordinates: {
                        type: [Number],
                        index: '2dsphere',
                  },
            },
          verificationToken : String,
          verificationTokenExpire : Date,
          resetPasswordToken: String,
          resetPasswordExpire: Date,
},{timestamps: true});

technicianSchema.pre('save',async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = bycrypt.genSaltSync(10);
  this.password = await bycrypt.hash(this.password);
  next();
});

export const Techinician = mongoose.model('Technician', technicianSchema);