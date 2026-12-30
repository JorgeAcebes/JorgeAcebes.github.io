// Trayectos habituales por defecto de Cercanías Renfe.
// El orden aquí es el orden inicial; después se puede cambiar desde la propia app.
// Los textos van en claro (con tildes); la app los codifica al abrir Renfe.
window.RENFE_DEFAULT_ROUTES = {
    "r1": {
        name: "Coslada → Vicálvaro",
        originText: "Coslada",
        originValue: "100070108",
        destinationText: "Vicálvaro",
        destinationValue: "100070100"
    },
    "r2": {
        name: "Vicálvaro → Coslada",
        originText: "Vicálvaro",
        originValue: "100070100",
        destinationText: "Coslada",
        destinationValue: "100070108"
    },
    "r3": {
        name: "Atocha → Chamartín",
        originText: "Madrid-Atocha Cercanías",
        originValue: "100060000",
        destinationText: "Madrid-Chamartín-Clara Campoamor",
        destinationValue: "100070000"
    }
};
