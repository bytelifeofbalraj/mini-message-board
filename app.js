const express = require("express");
const app = express();
const path = require("node:path");
const router = require("./routes/appRouters");
const PORT = process.env.PORT || 3000;

//setting ejs
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

//public dir
app.use(express.static(path.join(__dirname, "public")));

//url encoded
app.use(express.urlencoded({ extended: true }));

//logger middleware
app.use((req, res, next) => {
  console.log(`Method: ${req.method}, Route: ${req.url}`);
  next();
});

app.use("/", router);

//404
app.use((req, res) => {
  res.status(404).render("errors/errors", { title: "Page not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).send("Something went wrong");
});

//lisetning to server
app.listen(PORT, () => console.log(`Listening on the port: ${PORT}`));
