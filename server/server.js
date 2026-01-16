import express from 'express'
import cors from 'cors'

import 'dotenv/config'
import connectDB from './src/config/db.js';
import { clerkMiddleware} from '@clerk/express'
import { serve } from "inngest/express";
import { inngest, functions } from "./src/inngest/index.js"

const app = express();
const PORT = 3000;

await connectDB()

app.use(express.json())
app.use(cors())
app.use(clerkMiddleware())

// Set up the "/api/inngest" (recommended) routes with the serve handler
app.use("/api/inngest", serve({ client: inngest, functions }));

app.get('/', (req, res) => res.send(`server is live on ${PORT}`))

app.listen(PORT, () => {
  console.log(`server is live on ${PORT}`)
})
