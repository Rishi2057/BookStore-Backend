const mongoose = require("mongoose")

const applicationschema = new mongoose.Schema({
    jobTitle: {
        type: String,
        required: true
    },
    fullname: {
        type: String,
        required: true
    },
    qualification: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    coverletter: {
        type: String,
        required: true
    },
    resume: {
        type: String,
        required: true
    },

})

const applications = mongoose.model("applications", applicationschema)
module.exports = applications
