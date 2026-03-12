import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Clock, Delete } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

type CalcButton = {
  label: string;
  value: string;
  ocid: string;
  variant?: "default" | "operator" | "special" | "equals" | "clear";
};

const BUTTONS: CalcButton[] = [
  { label: "sin", value: "sin(", ocid: "calc.sin_button", variant: "special" },
  { label: "cos", value: "cos(", ocid: "calc.cos_button", variant: "special" },
  { label: "tan", value: "tan(", ocid: "calc.tan_button", variant: "special" },
  { label: "log", value: "log(", ocid: "calc.log_button", variant: "special" },
  { label: "ln", value: "ln(", ocid: "calc.ln_button", variant: "special" },
  { label: "√", value: "sqrt(", ocid: "calc.sqrt_button", variant: "special" },
  { label: "x²", value: "^2", ocid: "calc.square_button", variant: "special" },
  { label: "xʸ", value: "^", ocid: "calc.power_button", variant: "special" },
  { label: "π", value: "π", ocid: "calc.pi_button", variant: "special" },
  { label: "e", value: "e", ocid: "calc.e_button", variant: "special" },
  { label: "(", value: "(", ocid: "calc.lparen_button", variant: "operator" },
  { label: ")", value: ")", ocid: "calc.rparen_button", variant: "operator" },
  { label: "C", value: "C", ocid: "calc.clear_button", variant: "clear" },
  { label: "⌫", value: "DEL", ocid: "calc.delete_button", variant: "clear" },
  { label: "%", value: "%", ocid: "calc.percent_button", variant: "operator" },
  { label: "÷", value: "/", ocid: "calc.divide_button", variant: "operator" },
  { label: "7", value: "7", ocid: "calc.7_button" },
  { label: "8", value: "8", ocid: "calc.8_button" },
  { label: "9", value: "9", ocid: "calc.9_button" },
  { label: "×", value: "*", ocid: "calc.multiply_button", variant: "operator" },
  { label: "4", value: "4", ocid: "calc.4_button" },
  { label: "5", value: "5", ocid: "calc.5_button" },
  { label: "6", value: "6", ocid: "calc.6_button" },
  { label: "−", value: "-", ocid: "calc.subtract_button", variant: "operator" },
  { label: "1", value: "1", ocid: "calc.1_button" },
  { label: "2", value: "2", ocid: "calc.2_button" },
  { label: "3", value: "3", ocid: "calc.3_button" },
  { label: "+", value: "+", ocid: "calc.add_button", variant: "operator" },
  { label: "±", value: "NEG", ocid: "calc.negate_button" },
  { label: "0", value: "0", ocid: "calc.0_button" },
  { label: ".", value: ".", ocid: "calc.decimal_button" },
  { label: "=", value: "=", ocid: "calc.equals_button", variant: "equals" },
];

function safeMath(expr: string): string {
  try {
    let e = expr
      .replace(/π/g, String(Math.PI))
      .replace(/e(?![0-9])/g, String(Math.E))
      .replace(/sin\(/g, "Math.sin(")
      .replace(/cos\(/g, "Math.cos(")
      .replace(/tan\(/g, "Math.tan(")
      .replace(/sqrt\(/g, "Math.sqrt(")
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(")
      .replace(/\^/g, "**");

    e = e.replace(/(\d+\.?\d*)%/g, "($1/100)");

    if (!/^[0-9+\-*/().,\s_A-Za-z.]*$/.test(e)) {
      return "Error";
    }
    const result = new Function(`"use strict"; return (${e})`)();
    if (typeof result !== "number" || !Number.isFinite(result)) return "Error";
    const rounded = Number.parseFloat(result.toPrecision(12));
    return String(rounded);
  } catch {
    return "Error";
  }
}

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState<string[]>([]);

  const handleButton = (btn: CalcButton) => {
    const { value } = btn;

    if (value === "C") {
      setDisplay("0");
      return;
    }
    if (value === "DEL") {
      setDisplay((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
      return;
    }
    if (value === "NEG") {
      setDisplay((prev) => {
        if (prev === "0") return "0";
        if (prev.startsWith("-")) return prev.slice(1);
        return `-${prev}`;
      });
      return;
    }
    if (value === "=") {
      const result = safeMath(display);
      if (result !== "Error") {
        setHistory((prev) => [`${display} = ${result}`, ...prev].slice(0, 10));
      }
      setDisplay(result);
      return;
    }

    setDisplay((prev) => {
      if (prev === "0" && /^[0-9]$/.test(value)) return value;
      if (prev === "Error") return value;
      return `${prev}${value}`;
    });
  };

  const variantStyles: Record<string, string> = {
    default:
      "bg-white hover:bg-gray-50 text-foreground border border-border shadow-xs",
    operator:
      "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200",
    special:
      "bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 text-sm",
    equals: "bg-primary hover:bg-primary/90 text-primary-foreground",
    clear: "bg-red-50 hover:bg-red-100 text-red-600 border border-red-200",
  };

  return (
    <div className="pb-8">
      <div className="max-w-sm mx-auto space-y-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Calculator
          </h1>
          <p className="text-sm text-muted-foreground">
            Scientific calculator for all your math needs
          </p>
        </div>

        {/* Display */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 shadow-lg">
          <div className="text-slate-400 text-xs mb-1 h-4 truncate text-right font-mono">
            {display !== "0" && display !== "Error" ? display : ""}
          </div>
          <div
            data-ocid="calc.input"
            className="text-white font-mono font-bold text-right leading-none"
            style={{
              fontSize:
                display.length > 14
                  ? "1.2rem"
                  : display.length > 10
                    ? "1.6rem"
                    : "2.2rem",
            }}
          >
            {display}
          </div>
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-2">
          {BUTTONS.map((btn) => (
            <motion.div key={btn.ocid} whileTap={{ scale: 0.93 }}>
              <button
                type="button"
                data-ocid={btn.ocid}
                onClick={() => handleButton(btn)}
                className={`w-full h-12 rounded-xl font-medium text-sm transition-colors active:scale-95 ${
                  variantStyles[btn.variant || "default"]
                }`}
              >
                {btn.label === "⌫" ? (
                  <Delete className="h-4 w-4 mx-auto" />
                ) : (
                  btn.label
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">
                History
              </span>
              <Badge variant="secondary" className="text-xs">
                {history.length}
              </Badge>
            </div>
            <ScrollArea className="h-40">
              <div className="space-y-1.5">
                {history.map((h) => (
                  <button
                    type="button"
                    key={h}
                    className="w-full text-left bg-white rounded-lg px-3 py-2 text-sm font-mono text-foreground border border-border cursor-pointer hover:bg-secondary transition-colors"
                    onClick={() => {
                      const result = h.split(" = ")[1];
                      if (result) setDisplay(result);
                    }}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </div>
    </div>
  );
}
