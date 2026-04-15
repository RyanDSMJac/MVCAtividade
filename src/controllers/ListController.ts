import { Request, Response } from "express";
import { list } from "../models/instances";
import { StructureView } from "../views/StructureView";

export class ListController {
  public add(req: Request, res: Response): void {
    const { item } = req.body;
    if (item === undefined) return StructureView.error(res, "Informe o campo 'item' no corpo da requisição.");

    list.add(item);
    StructureView.renderItemAdded(res, "lista");
  }

  public remove(_req: Request, res: Response): void {
    const removed = list.remove();
    if (removed === undefined) return StructureView.error(res, "A lista está vazia.", 404);

    StructureView.renderRemoved(res, removed);
  }

  public removeAt(req: Request, res: Response): void {
    const index = Number(req.params.index);
    if (Number.isNaN(index)) return StructureView.error(res, "O parâmetro index deve ser um número.");

    const removed = list.removeAt(index);
    if (removed === undefined) return StructureView.error(res, "Índice inválido para remoção.", 404);

    StructureView.renderRemoved(res, removed, index);
  }

  public getAt(req: Request, res: Response): void {
    const index = Number(req.params.index);
    if (Number.isNaN(index)) return StructureView.error(res, "O parâmetro index deve ser um número.");

    const item = list.getAt(index);
    if (item === undefined) return StructureView.error(res, "Índice inválido para consulta.", 404);

    StructureView.renderGetAt(res, index, item);
  }

  public peek(_req: Request, res: Response): void {
    const last = list.peek();
    if (last === undefined) return StructureView.error(res, "A lista está vazia.", 404);

    StructureView.renderPeek(res, last, "ultimo");
  }

  public getAll(_req: Request, res: Response): void {
    StructureView.renderAll(res, list);
  }

  public clear(_req: Request, res: Response): void {
    list.clear();
    StructureView.renderClear(res, "Lista");
  }
}