import Groq from "groq-sdk";

export class GroqProvider {
  client;
  constructor(config) {
    this.client = new Groq({ apiKey: config.apiKey });
  }

  async moderate(message) {
    const completion = await this.client.chat.completions.create({
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "moderation_result",
          strict: true,
          schema: {
            type: "object",
            properties: {
              safe: {
                type: "boolean",
              },
              reason: {
                type: "string",
              },
            },
            required: ["safe", "reason"],
            additionalProperties: false,
          },
        },
      },
      messages: [
        {
          role: "system",
          content:
            "Inspect the message for abuse, harassment, hate, threats, or sexual content. " +
            'Return JSON only: {"safe": boolean, "reason": string}',
        },
        {
          role: "user",
          content: message,
        },
      ],
      model: "openai/gpt-oss-safeguard-20b",
    });
    console.log(completion.choices[0]);
    
    return JSON.parse(completion.choices[0].message.content);
  }
}
