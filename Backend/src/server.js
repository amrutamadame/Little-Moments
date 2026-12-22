const express = require("express");
const path = require("path");
const cardsRouter = require("./routes/cards");

const app = express();
const PORT = 3000;

app.use("/api/cards", cardsRouter);
app.use(express.static(path.join(__dirname, "../../Frontend")));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
