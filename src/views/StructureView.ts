import { Response } from "express";
import { JsonView } from "./JsonView";

export class StructureView extends JsonView {
  public static renderItemAdded(res: Response, type: string): void {
    this.send(res, 201, { mensagem: `Item adicionado na ${type}.` });
  }

  public static renderRemoved(res: Response, removed: any, index?: number): void {
    const response = index !== undefined ? { removido: removed, indice: index } : { removido: removed };
    this.send(res, 200, response);
  }

  public static renderPeek(res: Response, item: any, label: string): void {
    this.send(res, 200, { [label]: item });
  }

  public static renderGetAt(res: Response, index: number, item: any): void {
    this.send(res, 200, { indice: index, item });
  }

  public static renderAll(res: Response, structure: any): void {
    this.send(res, 200, {
      estrutura: { id: structure.getId(), name: structure.name },
      tamanho: structure.getSize(),
      itens: structure.getItems(),
    });
  }

  public static renderClear(res: Response, type: string): void {
    this.send(res, 200, { mensagem: `${type} limpa com sucesso.` });
  }

  public static renderStats(res: Response, total: number, details: any[]): void {
    this.send(res, 200, { totalEstruturasCriadas: total, estruturas: details });
  }
}