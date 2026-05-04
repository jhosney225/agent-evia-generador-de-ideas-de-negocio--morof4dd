
```javascript
const Anthropic = require("@anthropic-ai/sdk");
const readline = require("readline");

const client = new Anthropic();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer);
    });
  });
}

async function generateBusinessIdeas(niche, investment, targetAudience) {
  console.log("\n🚀 Generando ideas de negocio...\n");

  const prompt = `Eres un experto en emprendimiento y generación de ideas de negocio. 
  
Genera 3 ideas de negocio innovadoras basadas en estos parámetros:
- Nicho: ${niche}
- Inversión disponible: ${investment}
- Audiencia objetivo: ${targetAudience}

Para cada idea, proporciona:
1. Nombre de la idea
2. Descripción breve (2-3 líneas)
3. Viabilidad (Alto/Medio/Bajo)
4. Inversión estimada
5. Potencial de ganancia (Alto/Medio/Bajo)
6. Principales desafíos
7. Estrategia de validación inicial

Formatea la respuesta de manera clara y estructurada.`;

  try {
    const message = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return message.content[0].type === "text" ? message.content[0].text : "";
  } catch (error) {
    console.error("Error generando ideas:", error);
    throw error;
  }
}

async function validateBusinessIdea(ideaDescription) {
  console.log("\n✅ Validando idea de negocio...\n");

  const validationPrompt = `Analiza y valida esta idea de negocio desde múltiples perspectivas:

"${ideaDescription}"

Proporciona un análisis de validación que incluya:
1. Análisis FODA (Fortalezas, Oportunidades, Debilidades, Amenazas)
2. Viabilidad técnica
3. Demanda de mercado estimada
4. Competencia existente
5. Barreras de entrada
6. Sostenibilidad a largo plazo
7. Score de viabilidad (0-10)
8. Recomendaciones para mejorar

Sé crítico pero constructivo en tu análisis.`;

  try {
    const message = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: validationPrompt,
        },
      ],
    });

    return message.content[0].type === "text" ? message.content[0].text : "";
  } catch (error) {
    console.error("Error validando idea:", error);
    throw error;
  }
}

async function refineBusiness(ideaDescription, feedback) {
  console.log("\n🔧 Refinando idea de negocio...\n");

  const refinePrompt = `Basándote en esta idea de negocio original:

"${ideaDescription}"

Y considerando este feedback:
"${feedback}"

Proporciona una versión mejorada y refinada de la idea que incluya:
1. Propuesta de valor revisada
2. Modelo de negocio optimizado
3. Plan de acción inicial (primeros 3 meses)
4. Métricas clave para seguimiento
5. Próximos pasos concretos
6. Recursos necesarios
7. Timeline estimado para viabilidad

Enfócate en hacerla más práctica y ejecutable.`;

  try {
    const message = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: refinePrompt,
        },
      ],
    });

    return message.content[0].type === "text" ? message.content[0].text : "";
  } catch (error) {
    console.error("Error refinando idea:", error);
    throw error;
  }
}

async function main() {
  console.log("╔════════════════════════════════════════════════════════════╗");
  console.log("║      GENERADOR DE IDEAS DE NEGOCIO CON VALIDACIÓN          ║");
  console.log("╚════════════════════════════════════════════════════════════╝");

  let continuar = true;

  while (continuar) {
    console.log("\n📋 Opciones disponibles:");
    console.log("1. Generar nuevas ideas de negocio");
    console.log("2. Validar una idea específica");
    console.log("3. Refinar una idea existente");
    console.log("4. Salir");

    const opcion = await question("\nSelecciona una opción (1-4): ");

    switch (opcion) {
      case "1":
        await handleGenerateIdeas();
        break;
      case "2":
        await handleValidateIdea();
        break;
      case "3":
        await handleRefineIdea();
        break;
      case "4":
        continuar = false;
        console.log(
          "\n👋 ¡Gracias por usar el generador de ideas de negocio!"
        );
        break;
      default:
        console.log("❌ Opción no válida. Intenta de nuevo.");
    }
  }

  rl.close();