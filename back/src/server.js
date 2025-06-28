const express = require("express"); 
const morgan = require("morgan");
const cors = require("cors"); 


const app = express();

const enrutador = require("./router/enrutador"); 
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.use("/", enrutador); 

module.exports = app;

