import { Request, Response } from "express";
import { queue } from "../models/instances";
import { StructureView } from "../views/StructureView";

export class QueueController {
  public add(req: Request, res: Response): void {
    const { item } = req.body;
    if (item === undefined) return StructureView.error(res, "Informe o campo 'item' no corpo da requisição.");

    queue.add(item);
    StructureView.renderItemAdded(res, "fila");
  }

  public remove(_req: Request, res: Response): void {
    const removed = queue.remove();
    if (removed === undefined) return StructureView.error(res, "A fila está vazia.", 404);

    StructureView.renderRemoved(res, removed);
  }

  public peek(_req: Request, res: Response): void {
    const front = queue.peek();
    if (front === undefined) return StructureView.error(res, "A fila está vazia.", 404);

    StructureView.renderPeek(res, front, "frente");
  }

  public getAll(_req: Request, res: Response): void {
    StructureView.renderAll(res, queue);
  }

  public clear(_req: Request, res: Response): void {
    queue.clear();
    StructureView.renderClear(res, "Fila");
  }
}