
import http, {Server} from "http";
import dotenv from "dotenv";
import { prisma } from "./config/db";
import app from "./app";


dotenv.config()

let server: Server | null = null

async function connectToBD(){
    try {
        await prisma.$connect()
        console.log("✅ Connected to the database successfully")
    } catch (error) {
        console.log("❌ Database connection error:", error)
        process.exit(1)
    }
}


async function satartSarver() {
    try {
        await connectToBD();
        server = http.createServer(app);
        server.listen(process.env.PORT, () =>{
            console.log(`🚀 Server is running on port ${process.env.PORT}`)
        })
    } catch (error) {
        console.log("❌ Error during server startup", error)
        process.exit(1)
    }
}


async function gracefulShutdown(signal: string){
    console.warn(`🔄 Received ${signal}, shutting down gracefully...`)
    if(server){
        server.close(async () =>{
            console.log("✅ HTTP server closed.")
            try {
                console.log("Server shutdown complete.");
            } catch (error) {
              console.error("❌ Error during shutdown:", error);  
            }
            process.exit(1)
        })
    }else{
        process.exit(0)
    }
}

function handleProcessEvents(){
    process.on("SIGTERM", ()=> gracefulShutdown("SIGTERM"));
    process.on("SIGINT", ()=> gracefulShutdown("SIGINT"));
    process.on("uncaughtException", (error)=> {
        console.error("💥 Uncaught Exception:", error);
        gracefulShutdown("uncaughtException")});
    process.on("unhandledRejection", (error)=> {
        console.error("💥 Unhandled Rejection:", error);
        gracefulShutdown("unhandledRejection")});
}


satartSarver()