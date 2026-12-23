import mongoose from 'mongoose';
const s=new mongoose.Schema({project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',required:true},student:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},status:{type:String,enum:['pending','approved','rejected'],default:'pending'}},{timestamps:true});s.index({project:1,student:1},{unique:true});export default mongoose.model('Application',s);
