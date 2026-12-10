import { fileTypeFromFile } from "file-type";
import fs from "node:fs/promises";
import AppError from "../pkg/error/error.js";

export function validateBody(dto) {
  return (req, res, next) => {
    const result = dto.safeParse(req.body);
    if (result.success === false) {
      const errMsgs = result.error.issues
        .map((issue) => `${issue.path[0]} : ${issue.message}`)
        .join(", ");
      return next(new AppError(errMsgs, 400));
    }
    req.body = result.data;
    next();
  };
}

export function validateParams(dto) {
  return (req, res, next) => {
    const result = dto.safeParse(req.params);
    if (result.success === false) {
      const errMsgs = result.error.issues
        .map((issue) => `${issue.path[0]} : ${issue.message}`)
        .join(", ");
      return next(new AppError(errMsgs, 400));
    }
    req.params = result.data;
    next();
  };
}

export function fileValidationMiddleWare(allowedTypes) {
  return async (req, res, next) => {
    const filePath = req.file?.path;

    if (!filePath) {
      return next(new AppError("File is required", 400));
    }

    try {
      const type = await fileTypeFromFile(filePath);

      if (!type || !allowedTypes.includes(type.mime)) {
        await fs.unlink(filePath);
        return next(new AppError("Invalid file type", 400));
      }

      return next();
    } catch (error) {
      await fs.unlink(filePath);
      return next(error);
    }
  };
}
