const mongoose = require('mongoose')

const brandSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Brand Required'],
        unique: [true, 'Brand must be unique'],
        minlength: [3, 'Too short Brand name'],
        maxlength: [30, 'Too long Brand name'],
    },
    slug: {
        type: String,
        lowercase: true,
    }

},
    { timestamps: true }
);

module.exports = mongoose.model('Brand', brandSchema);
