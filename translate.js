import 'dotenv/config'; 
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

import { ChatPromptTemplate } from "@langchain/core/prompts";
const systemTemplate = "Write a list of instructions to solve {problem}. Provide your response in a standard format, such as a JSON formatted object, or using markdown";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  temperature: 0,
  apiKey: process.env.GOOGLE_API_KEY
});



const promptTemplate = ChatPromptTemplate.fromMessages([
  ["system", systemTemplate],
  ["user", "{text}"],
]);

const promptValue = await promptTemplate.invoke({
  problem: "I need a girlfriend",
  text: "help me",
});

promptValue;

promptValue.toChatMessages();
const response = await model.invoke(promptValue);
console.log(`${response.content}`);

const messages = [
  new SystemMessage("Find something wrong with this list of instructions. Provide your response in a standard format, such as a JSON formatted object, or using markdown"),
  new HumanMessage(`${response.content}`),
];

await model.invoke(messages);

const stream = await model.stream(messages);

const chunks = [];
for await (const chunk of stream) {
  chunks.push(chunk);
  console.log(`${chunk.content}|`);
}
