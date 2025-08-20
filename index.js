import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bookRouter from "./router/book.router.js";
import userRouter from "./router/user.router.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const URL = process.env.URL;
app.use(cors());


// DB connection function
const connectDB = async () => {
  try {
    await mongoose.connect(URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ DB connection failed:", error);
    process.exit(1); // Stop the app
  }
};

connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/book", bookRouter);
app.use('/user', userRouter);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});




// import express from "express";
// import dotenv from "dotenv";
// import mongoose from "mongoose";
// import bookRouter from "./router/book.router.js";
// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 4000;
// const URL = process.env.URL;

// // code for mongodb connection
// try{
//        mongoose.connect(URL, {
//         useNewUrlParser: true,
//         useUnifiedTopology:true
//        });
//        console.log("DB connected123")
// }catch(error){
//      console.log("error:", error)
// }
// // app.get('/', (req, res)=>{
// //     res.send('Hello from Express!');
// // });

// // defining routes
// app.use("/book", bookRouter);

// app.listen(PORT, ()=>{
//     console.log(`Server is running on ${PORT}`);
// })