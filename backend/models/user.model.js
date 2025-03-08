import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type: String,
        required: true,
    },
    name:{
        type:String,
        required:true,
    },
    lastLogin:{
        type:Date,
        default: Date.now,
    },
    isVerified:{
        type:Boolean,
        default:false,
    },
    resetPasswordToken: String,
    resetPasswordExpiresAt: Date,
    verificationToken: String,
    verificationTokenExpiresAt: Date,
}, {timestamps: true});

// Middleware to delete trips when a user is deleted
userSchema.pre("findOneAndDelete", async function (next) {
    const user = await this.model.findOne(this.getQuery());
    if (user) {
      await Trip.deleteMany({ userId: user._id }); // Delete all trips linked to this user
    }
    next();
});

export const User = mongoose.model('User', userSchema);
