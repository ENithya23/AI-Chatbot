import express from 'express';
import { Message } from '../controllers/chatbot.message.js';

const router = express.Router();
console.log("Chatbot router file loaded");

router.post("/message",Message)

export default router;