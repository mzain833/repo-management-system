import mongoose from 'mongoose';
const s=new mongoose.Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},password:{type:String,required:true,select:false},phone:String,city:String,skills:[String],profilePicture:String,role:{type:String,enum:['student','manager','admin'],default:'student'},points:{type:Number,default:0},isSuspended:{type:Boolean,default:false},resetPasswordToken:String,resetPasswordExpires:Date},{timestamps:true});
export default mongoose.model('User',s);
