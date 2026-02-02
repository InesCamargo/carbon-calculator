export const emissionFactors = {
    car: 0.192,        // kg CO₂ por km
    motorcycle: 0.103, // kg CO₂ por km
    bicycle: 0,        // emissão zero
    walking: 0         // emissão zero
};

export const calorieBurn = {
    walking: 50,       // calorias por km
    bicycle: 35        // calorias por km
};

export const averageSpeed = {
    walking: 5,        // km/h
    bicycle: 15,       // km/h
    motorcycle: 40,    // km/h
    car: 60            // km/h
};
