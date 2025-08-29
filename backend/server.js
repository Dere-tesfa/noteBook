const express = require('express');
const mongooses = require('mongoose');
const app = express();
const cors = require('cors');
const router = require("./routes/noteRoutes")

//middleware
app.use(cors());

app.use(express.json());
app.use("/users", router);

const db = 'mongodb://localhost:27017/Logo';
mongooses.connect(db)
try {
    console.log('mongodb is conneected!')

}
catch (err) {
    console.log('error', err.message);

}

//server start
app.listen(8181, () => {
    console.log('server port  is running http://localhost:8181');

})

