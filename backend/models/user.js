const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true,
             lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6,
                select: false },
    title: { type: String, default: 'Utilisateur', trim: true },
  },
  {
    timestamps: true, 
    toJSON: {
      transform(doc, ret) {
        ret.id = ret._id.toString(); // _id -> id pour Angular
        delete ret._id;
        delete ret.__v;
        delete ret.password; 
        return ret;
      },
    },
  },
);


userSchema.pre('save', async function () {
  if (!this.isModified('password')) return; // inchangé : rien à faire
  this.password = await bcrypt.hash(this.password, 10);
});


userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model('User', userSchema);
