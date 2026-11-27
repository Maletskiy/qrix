/**
 * Параметры демонстрационного кода на страницах-гайдах.
 *
 * Нужны обеим сторонам: сборка страниц рисует из них статический SVG,
 * а браузерный скрипт — живую сцену на canvas с тем же видом. Если менять
 * оформление демо, менять нужно только здесь.
 */
import type { RenderOptions } from "../lib/render";

export function demoOptions(matrix: boolean[][], index: number, logo: string | null): RenderOptions {
  // у страницы с логотипом — H и вырезанная область, как в самом генераторе
  const withLogo = index === 1;

  return {
    matrix,
    size: 512,
    margin: 4,
    dotStyle: "rounded",
    eyeFrame: "rounded",
    eyeBall: "rounded",
    fillMode: "solid",
    gradientKind: "vertical",
    color1: "#0b0c0e",
    color2: "#0b0c0e",
    bgColor: "#ffffff",
    bgTransparent: false,
    logo: withLogo ? logo : null,
    logoPlateColor: "#ffffff",
    logoRatio: 0.26,
    logoPadding: 0.12,
    logoRadius: 0.24,
    caption: { enabled: false, text: "", color: "#000000", font: "", scale: 1 },
    shapeScale: 1,
    dotRadius: 0.5,
  };
}

/** Уровень коррекции демо: у кода с логотипом выше, чтобы дырка не мешала. */
export function demoEcc(index: number): "Q" | "H" {
  return index === 1 ? "H" : "Q";
}
