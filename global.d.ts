declare module "*.css";

declare const HTMLRewriter: {
  new (): {
    on(selector: string, handler: ElementHandler): HTMLRewriterInstance;
    onDocument(handler: DocumentHandler): HTMLRewriterInstance;
    transform(response: Response): Response;
  };
};

interface HTMLRewriterInstance {
  on(selector: string, handler: ElementHandler): HTMLRewriterInstance;
  onDocument(handler: DocumentHandler): HTMLRewriterInstance;
  transform(response: Response): Response;
}

interface ElementHandler {
  element?(element: Element): void;
  comments?(comments: Comment): void;
  text?(text: Text): void;
}

interface DocumentHandler {
  doctype?(doctype: Doctype): void;
  comment?(comment: Comment): void;
  text?(text: Text): void;
  end?(end: End): void;
}

interface Element {
  tagName: string;
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): void;
  removeAttribute(name: string): void;
}

interface Comment {
  text: string;
}

interface Text {
  text: string;
}

interface Doctype {
  name: string;
  publicId: string;
  systemId: string;
}

type End = {};
