/**
 * Штрихкод для статических страниц.
 *
 * JsBarcode умеет рисовать SVG, но рассчитан на браузер: ему нужен DOM.
 * Здесь подставляется крошечная заглушка с теми методами, которые он
 * действительно вызывает, — поэтому на сборке получается тот же SVG, что
 * и в приложении, без второй реализации кодирования.
 */
import JsBarcode from "jsbarcode";

type Node = {
  tagName: string;
  nodeName: string;
  attrs: Record<string, string>;
  children: Node[];
  textContent: string;
  setAttribute(name: string, value: unknown): void;
  getAttribute(name: string): string | undefined;
  hasAttribute(name: string): boolean;
  removeAttribute(name: string): void;
  appendChild(child: Node): Node;
  toString(): string;
};

class FakeNode implements Node {
  readonly nodeName: string;
  attrs: Record<string, string> = {};
  children: Node[] = [];
  textContent = "";

  constructor(readonly tagName: string) {
    this.nodeName = tagName.toUpperCase();
  }

  setAttribute(name: string, value: unknown): void {
    this.attrs[name] = String(value);
  }

  getAttribute(name: string): string | undefined {
    return this.attrs[name];
  }

  hasAttribute(name: string): boolean {
    return name in this.attrs;
  }

  removeAttribute(name: string): void {
    delete this.attrs[name];
  }

  appendChild(child: Node): Node {
    this.children.push(child);
    return child;
  }

  toString(): string {
    const attrs = Object.entries(this.attrs)
      .map(([name, value]) => ` ${name}="${String(value).replace(/"/g, "&quot;")}"`)
      .join("");
    const inner =
      this.children.map((child) => child.toString()).join("") + (this.textContent || "");
    return `<${this.tagName}${attrs}>${inner}</${this.tagName}>`;
  }
}

const documentShim = {
  createElementNS: (_ns: string, tag: string) => new FakeNode(tag),
  createElement: (tag: string) => new FakeNode(tag),
  createTextNode: (text: string) => ({
    toString: () => text,
  }),
};

export type BarcodeSvgOptions = {
  /** Толщина модуля в пикселях: 2 даёт читаемый код при печати. */
  width?: number;
  /** Высота полос без подписи. */
  height?: number;
  /** Показывать цифры под полосами. */
  displayValue?: boolean;
  margin?: number;
};

/** SVG штрихкода строкой: тот же кодек, что в приложении. */
export function renderBarcodeSvg(
  format: string,
  value: string,
  options: BarcodeSvgOptions = {}
): string {
  const svg = new FakeNode("svg");
  JsBarcode(svg as unknown as SVGElement, value, {
    format,
    // JsBarcode ждёт полноценный Document; для сборки хватает этих методов
    xmlDocument: documentShim as unknown as XMLDocument,
    displayValue: options.displayValue ?? true,
    width: options.width ?? 2,
    height: options.height ?? 96,
    margin: options.margin ?? 10,
    background: "#ffffff",
    lineColor: "#0b0c0e",
    font: "monospace",
    fontSize: 18,
    textMargin: 4,
  });

  // карточка страницы масштабирует картинку по ширине
  return svg.toString().replace(/\swidth="[^"]*px"/, ' width="100%"').replace(/\sheight="[^"]*px"/, "");
}
