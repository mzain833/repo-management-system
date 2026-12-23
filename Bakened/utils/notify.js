import Notification from '../models/Notification.js';
export async function notify(io,userId,title,message,type='info',link=''){const n=await Notification.create({user:userId,title,message,type,link});if(io)io.to(`user:${userId}`).emit('notification',n);return n}
