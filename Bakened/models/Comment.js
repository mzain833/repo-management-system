import mongoose from 'mongoose';
const s=new mongoose.Schema({project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',required:true},user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},text:{type:String,required:true},parent:{type:mongoose.Schema.Types.ObjectId,ref:'Comment',default:null}},{timestamps:true});export default mongoose.model('Comment',s);
