"use client";

import { Portal } from "@/components/ui/Portal";
import { useHubShortcuts } from "@/features/hub/hooks/use-hub-shortcuts";
import { trackCommandPaletteActionSelected, trackCommandPaletteOpened } from "@/lib/analytics";
import { Keyboard, ListTodo, MapPin, MapPinCheck, Plus, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type CommandAction = {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  keywords: string[];
  isLastUsed?: boolean;
};

const COMMANDS: CommandAction[] = [
  {
    id: "mapa",
    label: "Abrir Mapa",
    description: "Visualizar endereços e rotas no mapa",
    href: "/mapa",
    icon: <MapPin className="size-5" strokeWidth={2.25} />,
    keywords: ["mapa", "map", "rotas", "endereços", "gps", "localização"],
  },
  {
    id: "cards",
    label: "Meus Cards",
    description: "Ver cards atribuídos a você",
    href: "/cards",
    icon: <ListTodo className="size-5" strokeWidth={2.25} />,
    keywords: ["cards", "cartões", "atribuídos", "minhas", "tarefas"],
  },
  {
    id: "levantamento",
    label: "Levantamento",
    description: "Mapa colaborativo de pins de visita",
    href: "/levantamento",
    icon: <MapPinCheck className="size-5" strokeWidth={2.25} />,
    keywords: ["levantamento", "pins", "visitas", "colaborativo", "survey"],
  },
  {
    id: "nova-visita",
    label: "Nova Visita",
    description: "Cadastrar novo endereço visitado",
    href: "/enderecos/novo",
    icon: <Plus className="size-5" strokeWidth={2.25} />,
    keywords: ["nova", "novo", "visita", "endereço", "cadastrar", "adicionar", "criar"],
  },
];

export function CommandPaletteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const { lastShortcut } = useHubShortcuts();

  const filteredCommands = useMemo(() => {
    if (!query.trim()) {
      // Sem query: mostrar último usado primeiro (se houver), depois os demais
      if (lastShortcut) {
        const last = COMMANDS.find((c) => c.id === lastShortcut.type);
        const others = COMMANDS.filter((c) => c.id !== lastShortcut.type);
        return last ? [{ ...last, isLastUsed: true }, ...others] : COMMANDS;
      }
      return COMMANDS;
    }

    const q = query.toLowerCase();
    return COMMANDS.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.keywords.some((k) => k.includes(q)),
    );
  }, [query, lastShortcut]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filteredCommands.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const cmd = filteredCommands[selectedIndex];
        if (cmd) {
          selectCommand(cmd);
        }
        return;
      }
    },
    [filteredCommands, selectedIndex],
  );

  const open = useCallback(() => {
    setIsOpen(true);
    setQuery("");
    setSelectedIndex(0);
    trackCommandPaletteOpened();
    // Focus no próximo tick para garantir que o portal já montou
    setTimeout(() => inputRef.current?.focus(), 0);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, []);

  const selectCommand = useCallback(
    (cmd: CommandAction) => {
      trackCommandPaletteActionSelected(cmd.id);
      close();
      window.location.href = cmd.href;
    },
    [close],
  );

  // Global shortcut: Cmd/Ctrl + K
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      if (modifier && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          close();
        } else {
          open();
        }
      }
      if (e.key === "Escape" && isOpen) {
        close();
      }
    };

    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => document.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isOpen, open, close]);

  if (!isOpen) return <>{children}</>;

  return (
    <>
      {children}
      <Portal>
        <CommandPaletteRoot
          query={query}
          setQuery={setQuery}
          filteredCommands={filteredCommands}
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
          onSelect={selectCommand}
          onClose={close}
          inputRef={inputRef}
          handleKeyDown={handleKeyDown}
        />
      </Portal>
    </>
  );
}

function CommandPaletteRoot({
  query,
  setQuery,
  filteredCommands,
  selectedIndex,
  setSelectedIndex,
  onSelect,
  onClose,
  inputRef,
  handleKeyDown,
}: {
  query: string;
  setQuery: (q: string) => void;
  filteredCommands: CommandAction[];
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  onSelect: (cmd: CommandAction) => void;
  onClose: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  handleKeyDown: (e: React.KeyboardEvent) => void;
}) {
  const overlayRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (overlayRef.current && !overlayRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <dialog
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] sheet-rise border-0 bg-transparent p-0"
      aria-modal="true"
      aria-label="Paleta de comandos"
      onKeyDown={handleKeyDown}
    >
      <div className="w-full max-w-md mx-4 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
        <div className="relative flex items-center gap-2 px-4 py-3 border-b border-border">
          <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite um comando ou procure uma ação…"
            className="flex-1 bg-transparent text-foreground text-[15px] font-medium outline-none placeholder:text-muted-foreground"
            autoComplete="off"
            spellCheck={false}
            aria-label="Buscar comandos"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="press p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              aria-label="Limpar busca"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[12px] font-mono text-muted-foreground bg-muted rounded">
            <Keyboard className="size-3 shrink-0" aria-hidden="true" />
            <span>Enter</span>
          </kbd>
        </div>

        <div className="max-h-[50vh] overflow-auto" aria-label="Comandos disponíveis">
          {filteredCommands.length === 0 ? (
            <div className="px-4 py-8 text-center text-muted-foreground" aria-hidden="true">
              <p className="font-medium">Nenhum comando encontrado</p>
              <p className="text-[13px] mt-1">Tente termos diferentes</p>
            </div>
          ) : (
            <div>
              {filteredCommands.map((cmd, index) => (
                <button
                  key={cmd.id}
                  type="button"
                  className={`press w-full text-left flex items-center gap-3 px-4 py-3 ${
                    index === selectedIndex ? "bg-muted/50" : "hover:bg-muted/30"
                  } ${cmd.isLastUsed ? "ring-1 ring-brand ring-inset" : ""}`}
                  onClick={() => onSelect(cmd)}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  {cmd.isLastUsed && (
                    <span className="flex items-center gap-1 text-[12px] font-medium text-brand px-2 py-0.5 rounded bg-brand/10">
                      <span className="size-3" aria-hidden="true">
                        ⟲
                      </span>
                      Continuar
                    </span>
                  )}
                  <span className="size-10 shrink-0 flex items-center justify-center rounded-xl bg-secondary text-foreground">
                    {cmd.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground truncate">{cmd.label}</p>
                    <p className="text-[12px] text-muted-foreground truncate">{cmd.description}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-3 py-2 border-t border-border text-right">
          <kbd className="inline-flex items-center gap-1 px-2 py-1 text-[13px] font-mono text-muted-foreground bg-muted rounded">
            <Keyboard className="size-3 shrink-0" aria-hidden="true" />
            <span>Esc</span> para fechar
          </kbd>
        </div>
      </div>
    </dialog>
  );
}
