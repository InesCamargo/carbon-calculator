// Seletores dos elementos da interface
const resultSection = document.querySelector(".result");
const resultText = document.querySelector(".result__text");

// Função para formatar números
function formatNumber(value) {
    return value.toFixed(2).replace(".", ",");
}

// Atualiza a interface com os resultados
export function updateUI({ emission, calories, time }) {
    let message = "";

    message += `Emissão de CO₂: <strong>${formatNumber(emission)} kg</strong><br>`;
    message += `Calorias gastas: <strong>${formatNumber(calories)} kcal</strong><br>`;
    message += `Tempo estimado: <strong>${formatNumber(time)} h</strong>`;

    resultText.innerHTML = message;

    // Exibe a seção de resultados
    resultSection.classList.remove("result--hidden");
}
