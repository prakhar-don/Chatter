const express= require('express');
const app= express();
const cors= require('cors');
import dotenv from 'dotenv';
import authRoute from './Routes/AuthRoute.js';
import messageRoute from './Routes/MessageRoutes.js';

dotenv.config();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoute);
app.use("/api/messages",messageRoute);

const PORT= process.env.PORT || 3000;



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});

