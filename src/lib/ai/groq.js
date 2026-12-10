import { GroqProvider } from "../../pkg/ai/groq.js";
import config from "../config/config.js";

const groqProvider = new GroqProvider({ apiKey: config.groq.apiKey });

export default groqProvider
