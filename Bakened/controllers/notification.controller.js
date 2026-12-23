import Notification from '../models/Notification.js';
export const list=async(req,res)=>res.json(await Notification.find({user:req.user._id}).sort('-createdAt').limit(100));
export const read=async(req,res)=>res.json(await Notification.findOneAndUpdate({_id:req.params.id,user:req.user._id},{read:true},{new:true}));
export const readAll=async(req,res)=>{await Notification.updateMany({user:req.user._id,read:false},{read:true});res.json({message:'All notifications marked read'})};
