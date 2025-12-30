
import { GoogleGenAI } from "@google/genai";

export const getAutomationAdvice = async (userInput: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an AI Assistant for Farhad Naseer's Automation Portfolio. 
      Farhad is an expert in Business Workflow Automation, CRM integrations, and AI-powered workflows.
      
      The user is asking: "${userInput}"
      
      Respond professionally as a representative of Farhad's services. Keep it concise, helpful, and encourage them to book a consultation if they have complex needs.`,
      config: {
        systemInstruction: "You are a professional, helpful assistant for Farhad Naseer, an automation expert. Use clear, simple English.",
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to Farhad's neural network right now. Please try again or email him directly!";
  }
};
