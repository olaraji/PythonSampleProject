const mongoose = require('mongoose');

// Show Schema 
const showSchema = mongoose.Schema({
     _id: mongoose.Schema.Types.ObjectId,
    name: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    network: {
        type: String,
        required: true
    },
    episodes: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    cast: {
        type: Array,
        required: true
    }  
});

module.exports = mongoose.model('Show', showSchema);



