import express from 'express';
import productRoutes from './routes/productRoutes.js';
import cors from 'cors';

const app = express();
const PORT = 7000;

app.get('/',(req,res)=>{
    res.send("Welcome to zeerostock backend");
});

app.use(cors({

    //Local
    // origin: "http://localhost:62449"

    //Production
    origin: "https://zeerostock-a-frontend.vercel.app/"
}));

app.use('/api/products',productRoutes);

app.listen(PORT, ()=>{
    console.log("App is running on 7000");
});