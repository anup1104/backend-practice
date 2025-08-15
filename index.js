const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const {limiter} = require("./config/rate-limiter")

const app = express();
app.use(limiter);
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(helmet());
// app.use(cors({
//     methods:["GET","PUT"],
//     origin:["http://localhost:5173"],
//     credentials:true,//This is for the credentials that when you are passing cookie
// }))

const m1 = (req, res, next)=>{
    console.log("midddle");
    next();
}
app.use(m1)
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "You got it!",
    });
});
app.use(express.static('public'))

app.listen(5000, () => {
	console.log("The server started on 5000 port");
});
