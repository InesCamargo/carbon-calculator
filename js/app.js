import { routesData } from "./routes-data.js";
import { calculateEmission, calculateCalories, calculateTime } from "./calculator.js";
import { updateUI } from "./ui.js";

// Seletores
const originInput = document.getElementById("origin");
const destinationInput = document.getElementById("destination");
const distanceInput = document.getElementById("distance");
const transportOptions = document.querySelectorAll("input[name='transport']");
const form = document.querySelector("form");
const datalist = document.getElementById("cities-list");

// 👉 Filtro de destinos baseado na origem
originInput.addEventListener("input", updateDestinationOptions);

// Preenche o datalist com todas as cidades
function populateDatalist() {
    const cities = new Set();

    routesData.forEach(route => {
        cities.add(route.origin);
        cities.add(route.destination);
    });

    cities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        datalist.appendChild(option);
    });
}

// 👉 Função que filtra destinos possíveis conforme a origem
function updateDestinationOptions() {
    const selectedOrigin = originInput.value.trim().toLowerCase();

    // Limpa o datalist
    datalist.innerHTML = "";

    // Filtra rotas que começam na origem escolhida
    const possibleRoutes = routesData.filter(route =>
        route.origin.toLowerCase() === selectedOrigin
    );

    // Preenche o datalist com os destinos válidos
    possibleRoutes.forEach(route => {
        const option = document.createElement("option");
        option.value = route.destination;
        datalist.appendChild(option);
    });
}

// Busca a distância entre origem e destino
function findDistance(origin, destination) {
    const normalizedOrigin = origin.trim().toLowerCase();
    const normalizedDestination = destination.trim().toLowerCase();

    const route = routesData.find(
        r => r.origin.toLowerCase() === normalizedOrigin &&
             r.destination.toLowerCase() === normalizedDestination
    );

    return route ? route.distance : null;
}

// Evento principal do formulário
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const origin = originInput.value;
    const destination = destinationInput.value;

    const distance = findDistance(origin, destination);
    console.log("Origem:", origin);
    console.log("Destino:", destination);
    console.log("Distância encontrada:", distance);

    if (!distance) {
        alert("Rota não encontrada. Verifique origem e destino.");
        return;
    }

    distanceInput.value = distance + " km";

    // Transporte selecionado
    const transport = [...transportOptions].find(opt => opt.checked)?.value;

    if (!transport) {
        alert("Selecione um meio de transporte.");
        return;
    }

    // Cálculos
    const emission = calculateEmission(distance, transport);
    const calories = calculateCalories(distance, transport);
    const time = calculateTime(distance, transport);

    // Atualiza a interface
    updateUI({ emission, calories, time });
});

// Inicializa o app
populateDatalist();
updateDestinationOptions


