import express from "express";
import bodyParser from "body-parser";

const app = express();

app.use(bodyParser.json());
// query parameter
app.get("/add", (req, res) => {
  const a = parseInt(req.query.a);
  const b = parseInt(req.query.b);
  res.send(`the value of a and b is =${a + b}`);
});

// path parameter
app.get("/sum/:a/:b", (req, res) => {
  const a = parseInt(req.params.a);
  const b = parseInt(req.params.b);
  // res.send(`the value of a and b is =${a + b}`);
  res.status(200).send(`the value of a and b is =${a + b}`);
});

app.post("/login", (req, res) => {
  console.log(req.body);
  const name = req.body.name;
  const password = req.body.password;
  res.send(`user is login and is ${name} and ${password}`);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server is ready on ${PORT}`);
});
