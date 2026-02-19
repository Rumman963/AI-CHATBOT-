import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import chatbotRoutes from './routes/chatbot.routes.js'
import cors from 'cors';
const app = express()

dotenv.config()
const port =process.env.PORT || 3000

//MiddleWare
app.use(express.json());
app.use(cors())


//Database connection code
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log('Connected to MongoDB')
})
.catch((error) => {
  console.log('Error connecting to MongoDB:', error)
})

//defining routes
app.use('/bot/v1',chatbotRoutes)

app.listen(port, () => {
  console.log(`Server is Running on port ${port}`)
})
