import {createContext} from "react";

export const ModoVideo = createContext(false);

// Troca o texto da legenda fixa (só aparece no storyboard, em imagem parada).
export type LegendaTexto = {antes?: string; destaque: string; depois?: string};
export const LegendaCtx = createContext<LegendaTexto | null>(null);
