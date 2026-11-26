/**
 * Клиентский роутер на три страницы.
 *
 * Приложение — не одна страница: генератор QR, динамические коды и
 * штрихкоды живут по своим адресам. Библиотеку не тянем: нужна только
 * история браузера и один слушатель `popstate`.
 *
 * Адреса без завершающего слэша намеренно: сборка отдаёт ассеты по
 * относительным путям, и `/dynamic/` сломал бы их загрузку.
 */

import { useSyncExternalStore } from "react";

export type Route = "qr" | "dynamic" | "barcode";

const PATHS: Record<Route, string> = {
  qr: "/",
  dynamic: "/dynamic",
  barcode: "/barcode",
};

/** Определяет страницу по адресу. Неизвестный путь — генератор QR. */
export function routeFromPath(pathname: string): Route {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === PATHS.dynamic) return "dynamic";
  if (path === PATHS.barcode) return "barcode";
  return "qr";
}

export function pathOf(route: Route): string {
  return PATHS[route];
}

/** Переход без полной перезагрузки; язык и настройки остаются как были. */
export function navigate(route: Route): void {
  const path = pathOf(route);
  if (window.location.pathname === path) return;
  window.history.pushState({ route }, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

/** Переход без новой записи в истории: для служебных редиректов. */
export function replace(route: Route): void {
  const path = pathOf(route);
  if (window.location.pathname === path) return;
  window.history.replaceState({ route }, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

/** Ссылка для <a>: работает и с модификаторами (новая вкладка, копирование). */
export function hrefOf(route: Route): string {
  return pathOf(route);
}

/** Текущая страница как состояние React: обновляется на popstate. */
export function useRoute(): Route {
  return useSyncExternalStore(subscribe, readRoute, readRoute);
}

function readRoute(): Route {
  return routeFromPath(window.location.pathname);
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}
