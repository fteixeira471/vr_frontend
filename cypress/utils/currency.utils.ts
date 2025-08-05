/**
 * Formata um número inteiro em uma string no formato de moeda brasileira (R$).
 * @param value - Número inteiro (em centavos) a ser formatado.
 * @returns String formatada, ex.: "R$ 1.234,56"
 */
export function formatToBRL(value: number): string {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(value / 100);
}

/**
 * Gera uma quantidade aleatória entre min e max (inclusive).
 * @param min - Valor mínimo.
 * @param max - Valor máximo.
 * @returns Número inteiro aleatório.
 */
export function getRandomQuantity(min: number = 1, max: number = 10): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Gera um valor de crédito aleatório em centavos entre min e max (inclusive).
 * @param min - Valor mínimo em centavos.
 * @param max - Valor máximo em centavos.
 * @returns Número inteiro em centavos.
 */
export function getRandomCreditValue(
    min: number = 10000,
    max: number = 100000
): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
