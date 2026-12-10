import groqProvider from "../lib/ai/groq.js";
import AppError from "../pkg/error/error.js";

export async function moderate(req, res, next) {
  try {
    const result = await groqProvider.moderate(req.body.content);
    console.log(result);

    if (!result.safe) {
      return next(new AppError("Message was flagged as inappropriate", 400));
    }

    return next();
  } catch (err) {
    return next(err);
  }
}
