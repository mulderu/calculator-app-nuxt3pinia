<template>
    <div class="container">
        <h1 style="margin: 8px 0 16px">Nuxt 3 Calculator</h1>
        <div
            class="grid"
            :style="{ gridTemplateColumns: narrow ? '1fr' : '1.5fr 1fr' }"
        >
            <div class="grid" style="align-content: start">
                <Display
                    :expression="calc.expr"
                    :result="calc.output"
                    :error="calc.error"
                    subtitle="Expression"
                />
                <div class="card" style="padding: 16px">
                    <CalculatorPad
                        @input="calc.input"
                        @equals="calc.evaluate"
                    />
                    <div style="display: flex; gap: 8px; margin-top: 12px">
                        <button
                            class="btn btn-outline"
                            @click="calc.input('+')"
                        >
                            Add
                        </button>
                        <button
                            class="btn btn-outline"
                            @click="calc.input('-')"
                        >
                            Subtract
                        </button>
                        <button
                            class="btn btn-outline"
                            @click="calc.input('×')"
                        >
                            Multiply
                        </button>
                        <button
                            class="btn btn-outline"
                            @click="calc.input('÷')"
                        >
                            Divide
                        </button>
                        <button class="btn btn-accent" @click="calc.evaluate()">
                            Evaluate =
                        </button>
                    </div>
                    <div class="small" style="margin-top: 10px; opacity: 0.8">
                        Keyboard: 0–9, + - * / % ( ) . , Enter (=), Backspace
                        (⌫), Esc/Delete (clear), X (×)
                    </div>
                </div>
            </div>
            <HistoryList />
        </div>
    </div>
</template>

<script setup lang="ts">
import Display from "~/components/Display.vue";
import CalculatorPad from "~/components/CalculatorPad.vue";
import HistoryList from "~/components/HistoryList.vue";
import { useCalcStore } from "~/stores/calc";

const calc = useCalcStore();
const narrow = ref(false);

function handleKey(e: KeyboardEvent) {
    const k = e.key;
    // digits (numpad digits produce same keys)
    if (/^[0-9]$/.test(k)) {
        calc.input(k);
        e.preventDefault();
        return;
    }

    // Enter or '=' performs evaluate
    if (k === "Enter" || k === "=") {
        calc.evaluate();
        e.preventDefault();
        return;
    }

    // Basic operators & punctuation
    if (
        k === "+" ||
        k === "-" ||
        k === "%" ||
        k === "(" ||
        k === ")" ||
        k === "."
    ) {
        calc.input(k);
        e.preventDefault();
        return;
    }
    if (k === "*" || k.toLowerCase() === "x") {
        calc.input("×");
        e.preventDefault();
        return;
    }
    if (k === "/") {
        calc.input("÷");
        e.preventDefault();
        return;
    }

    // Backspace deletes last token/char, Esc/Delete clears
    if (k === "Backspace") {
        calc.input("BK");
        e.preventDefault();
        return;
    }
    if (k === "Escape" || k === "Delete") {
        calc.input("CLR");
        e.preventDefault();
        return;
    }
}

onMounted(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const handler = () => {
        narrow.value = mq.matches;
    };
    handler();
    mq.addEventListener("change", handler);

    window.addEventListener("keydown", handleKey, { capture: true });
});

onBeforeUnmount(() => {
    window.removeEventListener("keydown", handleKey, { capture: true } as any);
});
</script>
