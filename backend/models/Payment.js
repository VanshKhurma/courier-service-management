import mongoose from 'mongoose';
const paymentSchema=new mongoose.Schema({customer:{type:mongoose.Schema.Types.ObjectId,ref:'Customer',required:true},amount:{type:Number,required:true,min:0.01},method:{type:String,enum:['Cash','UPI','Card','Bank Transfer','Other'],default:'Cash'},reference:String,receivedAt:{type:Date,default:Date.now},notes:String},{timestamps:true});
export default mongoose.model('Payment',paymentSchema);
