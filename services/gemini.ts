import { GoogleGenAI } from "@google/genai";

// Helper to check for Veo Key
export const checkApiKey = async (): Promise<boolean> => {
  if (window.aistudio && window.aistudio.hasSelectedApiKey) {
    return await window.aistudio.hasSelectedApiKey();
  }
  return false;
};

export const requestApiKey = async (): Promise<void> => {
  if (window.aistudio && window.aistudio.openSelectKey) {
    await window.aistudio.openSelectKey();
  }
};

const getClient = () => {
  // Always create a new client to ensure the latest key from aistudio is used
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const enhancePromptWithGemini = async (
  topic: string,
  style: string,
  lighting: string,
  camera: string,
  mood: string
): Promise<string> => {
  const ai = getClient();
  
  const systemInstruction = `Anda adalah ahli sinematografi dan prompt engineer untuk video AI. 
  Tugas anda adalah mengubah ide pengguna menjadi prompt video bahasa Inggris yang sangat detail dan deskriptif yang dioptimalkan untuk model Google Veo.
  Gabungkan elemen gaya, pencahayaan, kamera, dan suasana hati yang diberikan.
  Output hanya prompt bahasa Inggris final tanpa teks pembuka atau penutup.`;

  const userContent = `Konsep: ${topic}
  Gaya: ${style}
  Pencahayaan: ${lighting}
  Kamera: ${camera}
  Mood: ${mood}
  
  Buatkan satu paragraf prompt yang deskriptif.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userContent,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text || "Gagal menghasilkan prompt.";
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    throw error;
  }
};

export const generateVeoVideo = async (prompt: string): Promise<string> => {
  const ai = getClient();

  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p', 
        aspectRatio: '16:9'
      }
    });

    // Polling loop
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
      operation = await ai.operations.getVideosOperation({operation: operation});
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    
    if (!videoUri) {
      throw new Error("No video URI returned from operation.");
    }

    // Append API key for access
    return `${videoUri}&key=${process.env.API_KEY}`;
  } catch (error: any) {
    // Handle specific API key missing errors or resource not found
    if (error.message?.includes("Requested entity was not found") || error.message?.includes("404")) {
       // This often happens if the key selection session is lost or invalid
       throw new Error("KEY_ERROR");
    }
    console.error("Video generation failed:", error);
    throw error;
  }
};
