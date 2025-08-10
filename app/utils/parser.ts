// utils/parser.ts
// Lightweight arithmetic parser with shunting-yard -> RPN -> eval
// Supports: integers/decimals, + - * / % and parentheses. No exponent yet.

const precedence: Record<string, number> = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "%": 2,
};
const leftAssoc: Record<string, boolean> = {
  "+": true,
  "-": true,
  "*": true,
  "/": true,
  "%": true,
};

export function evaluateExpression(expr: string): number {
  if (!expr) throw new Error("Empty expression");
  const tokens = tokenize(expr);
  const rpn = toRPN(tokens);
  return evalRPN(rpn);
}

function tokenize(input: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  const isDigit = (c: string) => c >= "0" && c <= "9";

  while (i < input.length) {
    const c = input[i];
    if (c === " ") {
      i++;
      continue;
    }

    if (isDigit(c) || c === ".") {
      let num = c;
      i++;
      while (i < input.length && (isDigit(input[i]) || input[i] === ".")) {
        num += input[i];
        i++;
      }
      tokens.push(num);
      continue;
    }

    // numbers like 10,100,1000 may arrive as contiguous digits; handled above

    if ("+-*/()%".includes(c)) {
      // Handle unary minus
      if (
        c === "-" &&
        (tokens.length === 0 ||
          ["(", "+", "-", "*", "/", "%"].includes(tokens[tokens.length - 1]))
      ) {
        // negative number indicator; attach to following number if possible
        // convert to (0 - x)
        tokens.push("(");
        tokens.push("0");
        tokens.push("-");
        i++;
        // read the rest normally; a closing ')' will be added later when we end the number/term
        // We'll place the closing ')' when we next hit a boundary
        // To do this simply, we scan ahead to parse the immediate number
        let j = i;
        let num = "";
        if (j < input.length && (isDigit(input[j]) || input[j] === ".")) {
          while (j < input.length && (isDigit(input[j]) || input[j] === ".")) {
            num += input[j];
            j++;
          }
          tokens.push(num);
          tokens.push(")");
          i = j;
          continue;
        }
        // if not a direct number, fall back to just pushing unary minus symbol
        tokens.pop(); // remove '-'
        tokens.pop(); // remove '0'
        tokens.pop(); // remove '('
        tokens.push("_"); // mark unary minus (will treat in RPN)
        continue;
      }
      tokens.push(c);
      i++;
      continue;
    }

    throw new Error(`Unexpected token: ${c}`);
  }
  return tokens;
}

function toRPN(tokens: string[]): string[] {
  const out: string[] = [];
  const ops: string[] = [];

  for (const t of tokens) {
    if (isNumber(t)) {
      out.push(t);
      continue;
    }
    if (t === "_") {
      // unary minus marker
      ops.push(t);
      continue;
    }
    if (t in precedence) {
      while (ops.length) {
        const top = ops[ops.length - 1];
        if (
          top in precedence &&
          ((leftAssoc[t] && precedence[t] <= precedence[top]) ||
            (!leftAssoc[t] && precedence[t] < precedence[top]))
        ) {
          out.push(ops.pop() as string);
        } else break;
      }
      ops.push(t);
      continue;
    }
    if (t === "(") {
      ops.push(t);
      continue;
    }
    if (t === ")") {
      while (ops.length && ops[ops.length - 1] !== "(")
        out.push(ops.pop() as string);
      if (!ops.length) throw new Error("Mismatched parentheses");
      ops.pop(); // remove '('
      // if there was a pending unary minus before '(', move it after the group
      if (ops[ops.length - 1] === "_") out.push(ops.pop() as string);
      continue;
    }
    throw new Error(`Bad token: ${t}`);
  }
  while (ops.length) {
    const op = ops.pop() as string;
    if (op === "(" || op === ")") throw new Error("Mismatched parentheses");
    out.push(op);
  }
  return out;
}

function evalRPN(rpn: string[]): number {
  const st: number[] = [];
  for (const t of rpn) {
    if (isNumber(t)) {
      st.push(parseFloat(t));
      continue;
    }
    if (t === "_") {
      const a = st.pop();
      if (a === undefined) throw new Error("Unary error");
      st.push(-a);
      continue;
    }
    const b = st.pop(),
      a = st.pop();
    if (a === undefined || b === undefined)
      throw new Error("Malformed expression");
    switch (t) {
      case "+":
        st.push(a + b);
        break;
      case "-":
        st.push(a - b);
        break;
      case "*":
        st.push(a * b);
        break;
      case "/":
        st.push(b === 0 ? NaN : a / b);
        break;
      case "%":
        st.push(a % b);
        break;
      default:
        throw new Error(`Unknown op ${t}`);
    }
  }
  if (st.length !== 1) throw new Error("Malformed expression");
  const res = st[0];
  if (!Number.isFinite(res)) throw new Error("Math error");
  return Number(Number(res.toFixed(12)));
}

function isNumber(s: string) {
  return /^\d*\.?\d+$/.test(s);
}
