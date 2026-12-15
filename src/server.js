import express from "express";

const app = express();
app.use(express.json());

app.get("/", (request, response) => {
  response.json({ message: "Food Explorer API" });
});

const PORT = 3333;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));