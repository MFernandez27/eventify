import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Gemini AI content generation
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const { prompt, systemInstruction } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "El prompt es requerido." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          warning: "La clave de la API de Gemini (GEMINI_API_KEY) no está configurada en la sección Settings > Secrets. Se muestra una respuesta simulada premium.",
          text: getSimulatedGeminiResponse(prompt, systemInstruction)
        });
      }

      console.log(`Generando contenido con Gemini 3.5 para prompt: "${prompt}"`);
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction || "Eres un asistente experto de Eventify en diseño estético y planificación de eventos exclusivos.",
          temperature: 0.7,
        }
      });

      return res.json({
        text: response.text
      });
    } catch (error: any) {
      console.error("Error calling Gemini API:", error);
      return res.json({
        warning: `Error de API de Gemini: ${error.message || error}. Mostrando respuesta simulada premium.`,
        text: getSimulatedGeminiResponse(req.body?.prompt || "", req.body?.systemInstruction || "")
      });
    }
  });

  // A helper function to return realistic and beautifully structured event responses when Gemini key is missing
  function getSimulatedGeminiResponse(prompt: string, systemInstruction?: string): string {
    const p = prompt.toLowerCase();
    if (p.includes("safari") || p.includes("selva") || p.includes("animal")) {
      return `### 🌿 Propuesta Curada: "Selva Chic"
Análisis del planificador para un ambiente natural, fino y distinguido.

*   **Identidad Visual**: Estilo silvestre sofisticado. Reemplazamos la decoración infantil ruidosa por follaje real de costilla de Adán, mantas de lino washed color arena y cuerdas de yute pulido.
*   **Armonía Cromática Recomendada**:
    *   🟩 Verde Bosque (#065F46)
    *   🟫 Beige Arena (#E8DCCB)
    *   🟨 Dorado Sutil (#C8A86B)
*   **Gastronomía (Catering Premium)**:
    *   Crostinis rústicos con higos andinos, queso de cabra estacionado y miel de tilo.
    *   Mini tarta de frutos del bosque frescos y chips de coco tostados.
    *   Cupcakes húmedos de vainilla orgánica con hojas botánicas dibujadas a pincel en fondant.
*   **Actividades**:
    *   Taller de prensado de hojas naturales y confección de coronas florales de estación.`;
    }

    if (p.includes("astronauta") || p.includes("espacio") || p.includes("galaxia") || p.includes("estrella")) {
      return `### 🚀 Propuesta Estelar: "Aventura Cósmica"
Exclusivo viaje sensorial para tus seres queridos.

*   **Identidad Visual**: Escenografía minimalista que simula el cosmos. Globos pastel satinados en tonos profundos, constelaciones grabadas sobre vajilla ecológica e iluminación indirecta microled cálida dimerizada.
*   **Armonía Cromática Recomendada**:
    *   🟦 Azul Profundo (#1E3A8A)
    *   🟪 Lila Eléctrico (#8B5CF6)
    *   🟨 Blanco Cálido (#FAF7F2)
*   **Gastronomía (Catering Premium)**:
    *   Macarons cósmicos rellenos de cacao belga de origen único y destellos de polvo de oro.
    *   Brochetas mediterráneas templadas con dips ahumados.
    *   Tartas poligonales de limón y merengue tostado al soplete.
*   **Actividades**:
    *   Taller de microscopio estelar o búsqueda de meteoritos con señales lumínicas cálidas de bajo impacto auditivo.`;
    }

    if (p.includes("princesa") || p.includes("reina") || p.includes("castillo") || p.includes("corona")) {
      return `### 👑 Propuesta Estética: "Cuento de Hadas Vintage"
Una velada real cuidada minuciosamente.

*   **Identidad Visual**: Romance y sofisticación campestre. Vajilla de cartolina entelada con corona floreada de oro, servilletas de gasa de algodón de autor, capullos naturales y mantelería pálida arrugada.
*   **Armonía Cromática Recomendada**:
    *   🟪 Rosado Pastel (#FBCFE8)
    *   🟩 Verde Menta (#A7F3D0)
    *   🟫 Blanco Cálido (#FAF7F2)
*   **Gastronomía (Catering Premium)**:
    *   Sándwiches imperiales cortados a cuchillo con quesos curados y brotes.
    *   Scones ingleses tibios con mermelada orgánica casera de frambuesas y crema.
    *   Buttercream velvet cake con pétalos naturales comestibles.
*   **Actividades**:
    *   Taller interactivo de trenzado de flores de estación y títeres rústicos de tela de lino.`;
    }

    return `### ✨ Planificación Inteligente para tu Celebración

He elaborado un esquema impecable optimizado para el tipo de fiesta seleccionado:

1.  **Directivas de Interiorismo**: Diseño descontracturado basado en maderas pulidas, arreglos secos silvestres, y lámparas colgantes de filamento dimerizadas para un ambiente de prestigiosa calidez.
2.  **Sintonía de Colores**:
    *   🌾 Beige Arena (#E8DCCB) -> Color base
    *   🎋 Dorado Apagado (#C8A86B) -> Color estético
    *   ⚪ Blanco Cálido (#FAF7F2) -> Fondo amplio
3.  **Bocados Sugeridos**:
    *   Pinchos caprese gourmet con mozzarella de búfala hilada e hilos de pesto fresco de oliva.
    *   Mini sliders de cordero patagónico con ajo asado caramelizado.
    *   Trufas de puro cacao amargo rebozadas en frutos secos triturados.
4.  **Entretenimiento de Prestigio**:
    *   Música ambiental de Jazz vintage en vivo con saxofonista o sets analógicos seleccionados a juego con bodas o veladas íntimas.`;
  }

  // API Route for OpenAI Image Generation
  app.post("/api/generate-image", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "El prompt es requerido." });
      }

      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey) {
        // Return a clearly informative message but also provide a fallback image so the app is always fully functional!
        return res.json({
          warning: "La clave de la API de OpenAI (OPENAI_API_KEY) no está configurada en la sección Settings > Secrets. Se muestra una imagen de ambientación representativa.",
          imageUrl: getFallbackImageByPrompt(prompt)
        });
      }

      console.log(`Generando imagen para prompt: "${prompt}" usando OpenAI gpt-image-2`);
      const response = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-image-2",
          prompt: prompt,
          n: 1,
          size: "1024x1024"
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error("OpenAI API Error details:", errText);
        // Fallback gracefully instead of failing, but return warning
        return res.json({
          warning: `La llamada a OpenAI falló (${response.status}). Mostrando imagen representativa. Detalle: ${errText}`,
          imageUrl: getFallbackImageByPrompt(prompt)
        });
      }

      const data = await response.json();
      if (data && data.data && data.data[0] && data.data[0].url) {
        return res.json({ imageUrl: data.data[0].url });
      } else {
        return res.json({
          warning: "No se recibió una URL de imagen válida en la respuesta de OpenAI.",
          imageUrl: getFallbackImageByPrompt(prompt)
        });
      }
    } catch (error: any) {
      console.error("Error generating image:", error);
      return res.json({
        warning: `Error interno al contactar con la API del servidor: ${error.message || error}`,
        imageUrl: getFallbackImageByPrompt(req.body?.prompt || "")
      });
    }
  });

  // A helper function to return gorgeous realistic images when API key is missing or failed
  function getFallbackImageByPrompt(prompt: string): string {
    const p = prompt.toLowerCase();
    if (p.includes("jardin") || p.includes("jardín") || p.includes("campestre")) {
      return "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=1200";
    }
    if (p.includes("living") || p.includes("íntimo") || p.includes("casa")) {
      return "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200";
    }
    if (p.includes("terraza") || p.includes("gala") || p.includes("ciudad")) {
      return "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200";
    }
    if (p.includes("salon") || p.includes("salón") || p.includes("elegante")) {
      return "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200";
    }
    if (p.includes("mesa") || p.includes("dulce") || p.includes("torta")) {
      return "https://images.unsplash.com/photo-1517263904008-797480d25147?auto=format&fit=crop&q=80&w=1200";
    }
    // general fallback
    return "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=1200";
  }

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
