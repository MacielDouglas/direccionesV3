type GreetingProps = {
  /** Texto já traduzido, no formato "Bom dia, {nome}". */
  text: string;
};

/**
 * Saudação com entrada única — sem stagger decorativo por palavra.
 * O escalonamento palavra-por-palavra adicionava latência desnecessária
 * em uma tela de uso diário (Operate mode).
 */
export function Greeting({ text }: GreetingProps) {
  return (
    <h1 className="entrance-fade-up font-display text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-pretty">
      {text}
    </h1>
  );
}
