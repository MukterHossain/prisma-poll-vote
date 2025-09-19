import express from 'express';
import compression from 'compression';
import cors from 'cors';
import { UserRouter } from './modules/user/user.routes';


const app = express()

app.use(compression());
app.use(cors());
app.use(express.json())
app.use(cors({
    origin: "http://localhost:3000",
    credentials:true
}))



app.use("/api/v1/user", UserRouter)






app.get('/', async(_req, res) =>{
    res.send("Next Blog Starter Test!!!!")
})


app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Rout Not Found"
    })
})







export default app;