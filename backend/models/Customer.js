import mongoose from 'mongoose';
const customerSchema=new mongoose.Schema({name:{type:String,required:true,trim:true},phone:{type:String,required:true},email:String,address:String},{timestamps:true});
export default mongoose.model('Customer',customerSchema);
