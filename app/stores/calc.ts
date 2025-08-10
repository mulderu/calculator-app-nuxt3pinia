// stores/calc.ts
import { defineStore } from "pinia";
import { evaluateExpression } from "~/utils/parser";
import { useHistoryStore } from "./history";

export const useCalcStore = defineStore("calc", {
  state: () => ({
    expr: "" as string,
    output: "" as string,
    error: "" as string,
  }),
  actions: {
    reset() {
      this.expr = "";
      this.output = "";
      this.error = "";
    },
    input(token: string) {
      // Basic sanitation: collapse spaces and handle implicit ops where sensible
      this.error = "";
      if (token === "CLR") return this.reset();
      if (token === "BK") {
        this.expr = this.expr.slice(0, -1);
        return;
      }
      // prevent two operators in a row (except minus for negatives after '(' or start)
      const ops = ["+", "-", "×", "÷", "*", "/", "%"];
      const last = this.expr.slice(-1);
      if (ops.includes(token)) {
        if (this.expr === "" && token !== "-") return;
        if (ops.includes(last)) {
          // replace the last op
          this.expr =
            this.expr.slice(0, -1) +
            (token === "×" ? "*" : token === "÷" ? "/" : token);
          return;
        }
      }
      // Normalize × ÷ to * /
      const normalized = token === "×" ? "*" : token === "÷" ? "/" : token;
      this.expr += normalized;
    },
    evaluate() {
      this.error = "";
      try {
        const result = evaluateExpression(this.expr);
        this.output = String(result);
        const history = useHistoryStore();
        history.add({ expression: this.expr, result: this.output });
      } catch (e: any) {
        this.error = e?.message || "Invalid expression";
        this.output = "";
      }
    },
    useHistoryExpression(expression: string) {
      this.expr = expression;
      this.output = "";
      this.error = "";
    },
    useHistoryResult(result: string) {
      // Insert the result at the end or replace if empty
      if (!this.expr || /[+\-*/%(]$/.test(this.expr)) {
        this.expr += result;
      } else {
        this.expr = result;
      }
      this.output = "";
      this.error = "";
    },
  },
});
