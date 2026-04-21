import express from "express";
import bcrypt from "bcrypt";
import cors from "cors";

const app = express();
const users = [];

app.use(cors());
app.use(express.json());

app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const exists = users.find((u) => u.email === email);

    if (exists) {
      return res.status(400).send("User already exists");
    }

    const hash = await bcrypt.hash(password, 10);

    users.push({
      email,
      password: hash
    });

    res.send("Registered Successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(400).send("Wrong email or password");
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).send("Wrong email or password");
    }

    res.send("Login Successfully");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(3001, () => {
  console.log("API running on port 3001");
});