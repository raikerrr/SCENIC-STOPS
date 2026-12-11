import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function generateScenicRouteTrip({
  origin,
  destination,
  days,
  budget,
  travelers,
  vibe,
}) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json" },
  });

  const prompt = `
    You are an expert scenic road-trip and travel route architect.
    Plan a ${days}-day trip starting from "${origin}" to "${destination}" for "${travelers}" with a "${budget}" budget.
    Preferred vibe: "${vibe}".

    CRITICAL REQUIREMENT:
    Order all stops chronologically along the actual driving/travel route from ${origin} to ${destination} (and around ${destination}) so travelers cover scenic viewpoints, waterfalls, ghats, cafes, and heritage spots ON THE WAY without backtracking.
    Provide accurate real-world latitude and longitude coordinates for every stop.

    Return strictly valid JSON matching this exact schema:
    {
      "tripTitle": "string",
      "routeSummary": "string",
      "totalDistanceKm": "string",
      "estimatedTotalCost": "string",
      "hotels": [
        {
          "name": "string",
          "address": "string",
          "pricePerNight": "string",
          "rating": "string",
          "highlight": "string",
          "lat": 0.0,
          "lng": 0.0
        }
      ],
      "itinerary": [
        {
          "day": 1,
          "routeSegment": "e.g., Bengaluru -> Jog Falls -> Honnavar",
          "stops": [
            {
              "stopNumber": 1,
              "time": "08:30 AM",
              "placeName": "string",
              "category": "Viewpoint | Waterfall | Cafe | Heritage | Beach",
              "description": "string",
              "scenicTip": "string",
              "detourMinutes": "e.g., 10 mins off highway",
              "ticketPricing": "string",
              "lat": 0.0,
              "lng": 0.0
            }
          ]
        }
      ]
    }
  `;

  const result = await model.generateContent(prompt);
  return JSON.parse(result.response.text());
}
