const express = require("express");
const cors = require("cors");
const app = express();
const port = 5000;

app.use(cors());              // lar frontend snakke med backend
app.use(express.json());      // lar backend lese JSON i POST requests


// produkter
let products = [
  { id: 1, name: "Heklet veske", price: 300 },
  { id: 2, name: "Bucket hat", price: 200 },
  { id: 3, name: "Tote bag", price: 250 }
];

// GET: hent alle produkter
app.get("/products", (req, res) => {
  res.json(products);
});

// POST: legg til nytt produkt
app.post("/products", (req, res) => {
  const newProduct = req.body;
  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.status(201).json(newProduct);
});

/* Legge til nye produkter:
POST http://localhost:5000/products
body: { "name": "Lue", "price": 150 }
*/

// starte serveren
app.listen(port, () => {
  console.log(`✅ Backend kjører på http://localhost:${port}`);
});