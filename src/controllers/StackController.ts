import { Request, Response } from "express";
import { stack } from "../models/instances";
import { StructureView } from "../views/StructureView";

export class StackController {
  public add(req: Request, res: Response): void {
    const { item } = req.body;
    if (item === undefined) return StructureView.error(res, "Informe o campo 'item' no corpo da requisição.");
    
    stack.add(item);
    StructureView.renderItemAdded(res, "pilha");
  }

  public remove(_req: Request, res: Response): void {
    const removed = stack.remove();
    if (removed === undefined) return StructureView.error(res, "A pilha está vazia.", 404);
    
    StructureView.renderRemoved(res, removed);
  }

  public peek(_req: Request, res: Response): void {
    const top = stack.peek();
    if (top === undefined) return StructureView.error(res, "A pilha está vazia.", 404);
    
    StructureView.renderPeek(res, top, "topo");
  }

  public getAll(_req: Request, res: Response): void {
    StructureView.renderAll(res, stack);
  }

  public clear(_req: Request, res: Response): void {
    stack.clear();
    StructureView.renderClear(res, "Pilha");
  }
}