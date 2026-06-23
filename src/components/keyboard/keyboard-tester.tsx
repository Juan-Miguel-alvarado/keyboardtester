"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { KeyCap } from "./key-cap";
import {
  ARROW_CLUSTER,
  FUNCTION_ROW,
  MAIN_ROWS,
  TOTAL_KEYS,
  type KeyRow,
} from "./layout";

type LastKey = {
  key: string;
  code: string;
  keyCode: number;
  location: number;
} | null;

const LOCATIONS = ["Estándar", "Izquierda", "Derecha", "Numpad"];

export function KeyboardTester() {
  const [active, setActive] = useState<Set<string>>(new Set());
  const [tested, setTested] = useState<Set<string>>(new Set());
  const [lastKey, setLastKey] = useState<LastKey>(null);
  const [presses, setPresses] = useState(0);
  const [dark, setDark] = useState(true);
  const [typed, setTyped] = useState("");
  const [focused, setFocused] = useState(true);
  const liveRef = useRef<HTMLDivElement>(null);

  // Theme toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Keep focus-stealing keys from scrolling/navigating the page away.
    if (
      ["Tab", "Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
        e.code,
      ) &&
      (e.target as HTMLElement)?.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
    }

    setLastKey({
      key: e.key,
      code: e.code,
      keyCode: e.keyCode,
      location: e.location,
    });
    if (!e.repeat) setPresses((p) => p + 1);

    setActive((prev) => {
      const next = new Set(prev);
      next.add(e.code);
      return next;
    });
    setTested((prev) => {
      if (prev.has(e.code)) return prev;
      const next = new Set(prev);
      next.add(e.code);
      return next;
    });
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    setActive((prev) => {
      if (!prev.has(e.code)) return prev;
      const next = new Set(prev);
      next.delete(e.code);
      return next;
    });
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    // Releasing keys while the tab is unfocused would otherwise stay "held".
    const onBlur = () => {
      setActive(new Set());
      setFocused(false);
    };
    const onFocus = () => setFocused(true);
    const onVisibility = () => {
      if (document.hidden) {
        setActive(new Set());
        setFocused(false);
      } else {
        setFocused(document.hasFocus());
      }
    };
    setFocused(document.hasFocus());
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [handleKeyDown, handleKeyUp]);

  const reset = () => {
    setActive(new Set());
    setTested(new Set());
    setLastKey(null);
    setPresses(0);
    setTyped("");
  };

  const testedCount = tested.size;
  const progress = Math.min(100, Math.round((testedCount / TOTAL_KEYS) * 100));

  const renderRow = (row: KeyRow, key: string) => (
    <div key={key} className="flex gap-[6px]">
      {row.map((def) => (
        <KeyCap
          key={def.code}
          def={def}
          active={active.has(def.code)}
          tested={tested.has(def.code)}
        />
      ))}
    </div>
  );

  const stats = useMemo(
    () => [
      { label: "Pulsaciones", value: presses },
      { label: "Teclas probadas", value: `${testedCount}/${TOTAL_KEYS}` },
      { label: "Cobertura", value: `${progress}%` },
    ],
    [presses, testedCount, progress],
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:py-12">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2"
          >
            <Badge variant="secondary" className="rounded-full">
              ⌨ Keyboard Tester
            </Badge>
            <span
              className="flex items-center gap-1.5 text-xs text-muted-foreground"
              aria-live="polite"
            >
              <span className="relative flex h-2 w-2">
                {focused && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
                )}
                <span
                  className={cn(
                    "relative inline-flex h-2 w-2 rounded-full",
                    focused ? "bg-emerald-500" : "bg-amber-500",
                  )}
                />
              </span>
              {focused ? "Capturando teclas" : "Sin foco"}
            </span>
          </motion.div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Prueba tu teclado
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            Pulsa cualquier tecla y observa la respuesta en tiempo real. Las
            teclas se iluminan al presionarlas y se marcan una vez probadas.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>☀</span>
            <Switch
              checked={dark}
              onCheckedChange={setDark}
              aria-label="Cambiar tema"
            />
            <span>☾</span>
          </div>
          <Button variant="outline" size="sm" onClick={reset}>
            Reiniciar
          </Button>
        </div>
      </header>

      {/* Focus warning */}
      <AnimatePresence initial={false}>
        {!focused && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div
              role="alert"
              className="flex items-center gap-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300"
            >
              <span className="text-base">⚠️</span>
              <p>
                Esta ventana no tiene el foco, así que{" "}
                <strong>no se están registrando las teclas</strong>. Haz clic en
                cualquier parte de la página para reanudar el test.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="py-0">
            <CardContent className="px-4 py-3">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="mt-0.5 text-xl font-semibold tabular-nums">
                {s.value}
              </p>
            </CardContent>
          </Card>
        ))}

        {/* Last key card */}
        <Card className="overflow-hidden py-0">
          <CardContent className="px-4 py-3">
            <p className="text-xs text-muted-foreground">Última tecla</p>
            <div className="mt-0.5 h-7">
              <AnimatePresence mode="popLayout">
                <motion.p
                  key={`${lastKey?.code}-${presses}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="truncate text-xl font-semibold"
                >
                  {lastKey
                    ? lastKey.key === " "
                      ? "Space"
                      : lastKey.key
                    : "—"}
                </motion.p>
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 30 }}
        />
      </div>

      {/* Keyboard */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Teclado virtual</CardTitle>
          <CardDescription>
            Cada pulsación física se refleja aquí. Si una tecla no se ilumina,
            puede estar fallando.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto pb-2">
            <div
              className="mx-auto flex w-fit flex-col gap-[6px] [--u:2.1rem] sm:[--u:2.45rem]"
              style={{ minWidth: "min-content" }}
            >
              {renderRow(FUNCTION_ROW, "fn")}
              <div className="h-2" />
              {MAIN_ROWS.map((row, i) => renderRow(row, `main-${i}`))}
              <div className="h-2" />
              <div className="flex flex-col items-center gap-[6px]">
                {ARROW_CLUSTER.map((row, i) => renderRow(row, `arrow-${i}`))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Details tabs */}
      <Tabs defaultValue="typing" className="w-full">
        <TabsList>
          <TabsTrigger value="typing">Escribir</TabsTrigger>
          <TabsTrigger value="event">Evento</TabsTrigger>
        </TabsList>

        <TabsContent value="typing">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Zona de escritura</CardTitle>
              <CardDescription>
                Escribe libremente para comprobar que todas las teclas producen
                el carácter correcto.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Empieza a escribir aquí…"
                className="min-h-32 font-mono text-sm"
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{typed.length} caracteres</span>
                <button
                  className="underline-offset-2 hover:underline"
                  onClick={() => setTyped("")}
                >
                  Limpiar
                </button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="event">
          <Card ref={liveRef}>
            <CardHeader>
              <CardTitle className="text-base">
                Detalles del evento
              </CardTitle>
              <CardDescription>
                Información cruda del último <code>KeyboardEvent</code>.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {lastKey ? (
                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
                  <Field label="key" value={lastKey.key === " " ? "(space)" : lastKey.key} />
                  <Field label="code" value={lastKey.code} />
                  <Field label="keyCode" value={String(lastKey.keyCode)} />
                  <Field
                    label="location"
                    value={LOCATIONS[lastKey.location] ?? String(lastKey.location)}
                  />
                </dl>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Pulsa una tecla para ver los detalles.
                </p>
              )}
              <Separator className="my-4" />
              <p className="text-xs text-muted-foreground">
                Las teclas se identifican por <code>event.code</code>, que es
                independiente de la distribución del idioma.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="truncate font-mono font-medium">{value}</dd>
    </div>
  );
}
