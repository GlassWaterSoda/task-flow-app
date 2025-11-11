const mongoose = require('mongoose')
const bcrypt = require('bcrypt')


const userSchema = new mongoose.Schema({
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    createdAt: {type: Date, default:Date.now}
});

//Hash Password before saving(automatic)
// userSchema.pre('save', async function(next) {
//     if(!this.isModified('password')) return next();
//     this.password = await bcrypt.hash(this.password, 10);
//     next();
// })

//hash password: Manually:
userSchema.methods.setPassword = async function (plainPassword){
    this.password = await bcrypt.hash(plainPassword, 10)
}


//Compare password
userSchema.methods.comparePassword = async function(canditate){
    return bcrypt.compare(canditate, this.password)
}

module.exports = mongoose.model('User', userSchema)