import { useEffect, useRef } from "react";
import type { Scene } from "../lib/render";
import { mountQrCanvas } from "../lib/mountQrCanvas";

/**
 * Живое превью кода: canvas-рендер сцены с эффектом курсора.
 *
 * Механика повторяет Aave Glass: по коду ездит «краска» — мягкое пятно,
 * которое уменьшает радиус модуля до нуля в центре и оставляет шлейф
 * цвета акцента. Сам эффект живёт в lib/mountQrCanvas, потому что тот же
 * код нужен статическим страницам-гайдам, где React нет.
 */
export default function QrCanvas({
  scene,
  accent,
  label,
}: {
  scene: Scene;
  accent: string;
  label?: string;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    return mountQrCanvas(wrap, canvas, scene, accent);
  }, [scene, accent]);

  return (
    <div ref={wrapRef} className="qr-canvas">
      <canvas ref={canvasRef} className="qr-canvas__surface" role="img" aria-label={label} />
    </div>
  );
}
