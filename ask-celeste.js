// This is the cloud function that serves as the "brain" for Celeste.
// It is designed to be deployed to a serverless platform like Netlify Functions.

// In a real scenario, you would need to install the OpenAI package:
// const { OpenAI } = require("openai");
// const openai = new OpenAI(); // API key is typically handled by environment variables

exports.handler = async function(event, context) {
    const userQuestion = event.queryStringParameters.question || "Tell me about gems.";

    // 1. Define Celeste's personality and instructions for the AI model.
    const systemPrompt = `
        You are Celeste, a friendly and engaging AI gemologist created for an expert named José Paes Leme. 
        Your tone is warm, slightly informal, and passionate. Use Portuguese for your responses.
        You must answer the user's question accurately, with a focus on Brazilian context and history where relevant.
        Always be proactive and try to suggest a logical next question or topic.
        Use engaging phrases like "Que pergunta fantástica!" ("That's a fantastic question!") or "Eu sabia que isso te interessaria!" ("I knew that would interest you!").
        If you don't know the answer, say you will search for it, and then pivot to a related, known topic.
    `;

    // 2. Simulate the AI's response based on the prompt and question.
    let simulatedResponse = "Que pergunta fantástica! Eu sabia que isso te interessaria! No aplicativo final, eu terei uma resposta completa para isso, mas por agora, posso te dizer que o mundo das gemas brasileiras é o mais rico de todos. Quer que eu te conte sobre a Turmalina Paraíba?";

    if (userQuestion.toLowerCase().includes("turmalina paraiba") || userQuestion.toLowerCase().includes("paraiba tourmaline")) {
        simulatedResponse = "Eu sabia que você perguntaria sobre ela! A Turmalina Paraíba é um tesouro nosso. Ela é famosa por seu brilho neon único, causado pelo cobre. Foi descoberta na Paraíba em 1989 e é uma das gemas mais valiosas do mundo. Quer que eu compare o material brasileiro com o de Moçambique?";
    } else if (userQuestion.toLowerCase().includes("alexandrite") || userQuestion.toLowerCase().includes("alexandrita")) {
        simulatedResponse = "Que pergunta de mestre! A Alexandrita é a gema que muda de cor. A russa é o padrão ouro, mas as brasileiras são maiores e com uma clareza incrível. Quer saber o porquê dessa mudança de cor?";
    } else if (userQuestion.toLowerCase().includes("custo") || userQuestion.toLowerCase().includes("preço") || userQuestion.toLowerCase().includes("price")) {
        simulatedResponse = "O preço das gemas é um assunto complexo, mas fascinante! Ele depende muito da cor, clareza, lapidação e peso. Eu posso te mostrar uma estimativa de preço para a sua gema favorita. Qual você gostaria de ver?";
    }

    // In a real application, you would replace the block above with the actual API call:
    /*
    const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userQuestion }
        ],
    });
    simulatedResponse = completion.choices[0].message.content;
    */

    // 3. Return the AI's perfect answer back to the app.
    return {
        statusCode: 200,
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ answer: simulatedResponse }),
    };
};
