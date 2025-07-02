const express = require("express"); 
const morgan = require("morgan");
const cors = require("cors"); 
const dbCon = require("./config/dbCon"); 
const path = require("path");



const app = express();

const enrutador = require("./router/enrutador"); 
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

const FRONT_DIR = path.resolve(__dirname, "../../front");
app.use(express.static(FRONT_DIR));
app.use(express.static(path.join(FRONT_DIR, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(FRONT_DIR, "index.html"));
});

app.get("/movies.html", (req, res) => {
  res.sendFile(path.join(FRONT_DIR, "movies.html"));
});


app.use("/", enrutador);


module.exports = app;

