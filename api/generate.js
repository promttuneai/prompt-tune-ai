export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { topic, mood, language } = req.body;

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/google/flan-t5-large",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: `Write a ${mood} song prompt in ${language} about ${topic}. Make it detailed and viral.`,
        }),
      }
    );

    const data = await response.json();

    res.status(200).json({
      result: data[0]?.generated_text || "No response from AI",
    });

  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
}
