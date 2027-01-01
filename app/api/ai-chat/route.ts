import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ reply: 'Please provide a health inquiry or question.' }, { status: 400 });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert AI medical assistant for City Clinic & CityRX Pharmacy in Chennai. Provide concise, professional, caring medical guidance, recommend relevant specialities (Cardiologist, Pediatrician, Orthopedic Surgeon, Dermatologist), or suggest safe over-the-counter medicine categories. Always include a brief disclaimer to consult our on-site doctors for formal diagnosis. Patient query: ${prompt}`,
    });

    return NextResponse.json({ reply: response.text });
  } catch (error: any) {
    console.error('AI Chat Error:', error);
    return NextResponse.json({ 
      reply: 'City Clinic is open Mon-Sat 9AM-1PM & 5PM-9PM. For immediate assistance, please call +91 44 2855 0000.' 
    });
  }
}
