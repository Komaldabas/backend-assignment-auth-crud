const mongoose= require("mongoose");

const UserSchema = new mongoose.Schema({
username :{
    type: String,
    require: true,
    unique: true,

},
email:{
    type: String,
    required: true,
    unique: true,

},
password: {
    type: String,
    requires: true,
},
role:{
    type: String,
    enum : ["user","admin"],
    default: "user",
},
},{ timestamps: true});

module.exports=mongoose.model("User",UserSchema);