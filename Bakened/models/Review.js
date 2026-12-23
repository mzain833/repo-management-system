import mongoose from 'mongoose';
const s=new mongoose.Schema({project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',required:true},user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},rating:{type:Number,min:1,max:5,required:true},comment:String},{timestamps:true});s.index({project:1,user:1},{unique:true});export default mongoose.model('Review',s);
