/**
 * Живой QR на страницах-гайдах.
 *
 * Страницы статические: HTML собирается заранее, React там нет. Этот скрипт
 * находит карточку с демо-кодом, строит ту же сцену, что и генератор, и
 * включает canvas-превью с эффектом курсора — код на гайде ведёт себя так
 * же, как на главной.
 *
 * Подключается только к страницам с демо-кодом и только когда браузер
 * поддерживает всё нужное; при отсутствии скрипта остаётся статический SVG.
 */
import { encodeMatrix } from "./lib/qr";
import { buildScene } from "./lib/render";
import { mountQrCanvas } from "./lib/mountQrCanvas";
import { demoEcc, demoOptions } from "./landing/demo-qr";

const BRAND_ACCENT = "#d1fe17";

function boot(): void {
  const hosts = document.querySelectorAll<HTMLElement>(".card__qr[data-demo]");

  for (const host of hosts) {
    const value = host.dataset.demo;
    if (!value) continue;

    const index = Number(host.dataset.index ?? "0") || 0;
    const encoded = encodeMatrix(value, demoEcc(index));
    if (!encoded.ok) continue;

    // логотип грузим по адресу и ждём: canvas рисует картинку, а не разметку
    const scene = buildScene(
      demoOptions(encoded.matrix, index, index === 1 ? "/qrix-badge.svg" : null)
    );

    const canvas = document.createElement("canvas");
    canvas.className = "qr-canvas__surface";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", host.dataset.label ?? "");

    // сцена с перспективой и скруглением: код наклоняется и не обрезается рамкой
    const stage = document.createElement("div");
    stage.className = "qr-canvas";
    stage.appendChild(canvas);

    host.replaceChildren(stage);
    host.classList.add("card__qr--live");

    mountQrCanvas(stage, canvas, scene, BRAND_ACCENT);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
