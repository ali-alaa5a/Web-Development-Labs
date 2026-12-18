
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const courseRoutes = require("./routes/courses");

const app = express();

app.use(express.json());
app.use("/courses", courseRoutes);

app.get("/", (req, res) => {
    res.send("Course Management API - Ali Alaa Ayad - 23p0296");
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(3001, () => {
            console.log("Server running on http://localhost:3001");
        });
    })
    .catch(err => console.log(err.message));
