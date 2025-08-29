const mongooses = require('mongoose');
const noteSchema = new mongooses.Schema({
    title:
    {
        type: String,
        required: true,
    }
    ,
    content: {
        type: String,
        Required: true,
    }
})
const noteModel = mongooses.model('noteModel', noteSchema)


module.exports = noteModel;
