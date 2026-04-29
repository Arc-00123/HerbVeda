import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini with the provided API Key
const apiKey = "AIzaSyASA1L4SXZsimfLyJ5xPsgN92EmAScpqgo";
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export interface NLPResult {
    category: string;
    product: string;
    sentiment: 'Positive' | 'Neutral' | 'Negative';
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    keyIssues: string[];
}

export async function analyzeComplaint(description: string, source: string): Promise<NLPResult> {
    const prompt = `
You are an expert customer support AI. Analyze the following customer complaint received via ${source}.
Provide a JSON object containing the exact following keys:
- "category": The general category of the complaint (e.g. "Billing", "Technical Support", "Product Quality", "Customer Service").
- "product": The specific product or service mentioned (or "Unknown" if not mentioned).
- "sentiment": Exactly one of ["Positive", "Neutral", "Negative"].
- "severity": Exactly one of ["Low", "Medium", "High", "Critical"] based on urgency or impact.
- "keyIssues": An array of short string phrases describing the main problems.

Complaint: "${description}"
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse the JSON block from the text response
        const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
        const jsonString = jsonMatch ? jsonMatch[1] : text;

        const parsed = JSON.parse(jsonString) as NLPResult;
        return parsed;
    } catch (error) {
        console.error("Gemini AI Analysis Error:", error);
        // Fallback if AI fails
        return {
            category: "Uncategorized",
            product: "Unknown",
            sentiment: "Neutral",
            severity: "Medium",
            keyIssues: ["Could not process AI analysis"]
        };
    }
}

export async function generateDraftResponse(complaintDetails: any, actionType: 'apology' | 'resolution' | 'info_request'): Promise<string> {
    const prompt = `
You are an empathetic, professional customer support agent. 
Draft a response to the following customer based on the complaint details and the action requested.
Keep it concise, polite, and helpful. Use a premium, professional tone.

Complaint context:
Customer Name: ${complaintDetails.customerName || 'Customer'}
Issue: ${complaintDetails.description}
Severity: ${complaintDetails.severity}
Action Type Requested: ${actionType}

Response format: Plain text, ready to be sent in an email or chat.
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini AI Draft Error:", error);
        return "We apologize for the inconvenience. Our team is looking into this further and will respond shortly.";
    }
}
