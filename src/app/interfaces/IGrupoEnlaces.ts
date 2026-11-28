import { IEnlaceMenuLateral } from "./IEnlaceMenuLateral";

export interface IGrupoEnlaces {
  id: number
  titulo?: string;
  enlaces: IEnlaceMenuLateral[];
}