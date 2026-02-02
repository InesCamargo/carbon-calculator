import { emissionFactors, calorieBurn, averageSpeed } from "./config.js";

// Cálculo de emissão de CO₂
export function calculateEmission(distance, transport) {
    const factor = emissionFactors[transport] || 0;
    return distance * factor; // resultado em kg de CO₂
}

// Cálculo de calorias gastas
export function calculateCalories(distance, transport) {
    const burnRate = calorieBurn[transport] || 0;
    return distance * burnRate; // resultado em calorias
}

// Cálculo de tempo estimado
export function calculateTime(distance, transport) {
    const speed = averageSpeed[transport] || 0;
    if (speed === 0) return 0;
    return distance / speed; // resultado em horas
}
