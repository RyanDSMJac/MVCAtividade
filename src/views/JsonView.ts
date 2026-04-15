import { Response } from "express";

export abstract class JsonView {
  protected static send(res: Response, statusCode: number, data: object): void {
    res.status(statusCode).json(data);
  }

  public static error(res: Response, message: string, statusCode = 400): void {
    this.send(res, statusCode, { erro: message });
  }
}