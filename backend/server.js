import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from "./config/db.js";
import productRoutes from './routes/product.route.js';
import path from "path";

const app = express();

dotenv.config();

const __dirname = path.resolve();

app.use(express.json()); //allows us to accept Json data in the req.body)

app.use("/api/products", productRoutes);

if (process.env.NODE_ENV == "development") {
    app.get("/", async (req, res)=> { res.send(
        `<div style="height: 100%;  display: flex; flex-direction: column; align-items: center; justify-content: center; font-family:system-ui">
            <h1 style="font-size:60px; color:#5f5; padding-bottom:20px; border-bottom:1px solid #bbb"> API is activated ! </h1>
            <div style="font-size:30px; color:#777;">
                <p><span style="color:#bbb; margin-right:30px">GET</span>/api/products</p>
                <p><span style="color:#bbb; margin-right:30px">POST</span>/api/products</p>
                <p><span style="color:#bbb; margin-right:30px">PUT</span>/api/products/:id</p>
                <p><span style="color:#bbb; margin-right:30px">DELETE</span>/api/products/:id</p>
            </div>
        <div/>`
    )})
} else {
	app.use(express.static(path.join(__dirname, "/frontend/dist")));
	app.get("*", (req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
	});
}

app.listen(5000, () => {
    connectDB();
    console.log('Server started at http://localhost:5000');
});