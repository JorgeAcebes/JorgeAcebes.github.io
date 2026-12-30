// Categorías y tiempo por defecto de Heads Up.
// Puedes añadir nuevas categorías o editar sus listas de palabras aquí.
window.HEADSUP_DATA = {
    defaultTimer: 60,
    categories: [
        {
            name: "Animales",
            words: [
                "Perro", "Gato", "Elefante", "León", "Tigre", "Jirafa", "Mono", "Cebra", "Oso", "Lobo",
                "Zorro", "Conejo", "Caballo", "Vaca", "Cerdo", "Gallina", "Pato", "Águila", "Búho", "Paloma",
                "Tiburón", "Delfín", "Ballena", "Pulpo", "Medusa", "Serpiente", "Cocodrilo", "Tortuga", "Rana", "Sapo",
                "Abeja", "Mariposa", "Hormiga", "Escorpión", "Caracol", "Foca", "Pingüino", "Koala", "Canguro", "Camello",
                "Llama", "Pavo Real", "Cisne", "Gorila", "Chimpancé", "Hipopótamo", "Rinoceronte", "Murciélago", "Tejón"
            ].join("\n")
        },
        {
            name: "Deportes",
            words: [
                "Fútbol", "Baloncesto", "Tenis", "Golf", "Natación", "Ciclismo", "Boxeo", "Atletismo", "Voleibol", "Rugby",
                "Hockey", "Esquí", "Snowboard", "Surf", "Pádel", "Bádminton", "Judo", "Karate", "Taekwondo", "Gimnasia",
                "Hípica", "Automovilismo", "Motociclismo", "Piragüismo", "Vela", "Remo", "Triatlón", "Maratón", "Senderismo",
                "Escalada", "Parapente", "Puenting", "Balonmano", "Waterpolo", "Lucha Libre", "Patinaje", "Esgrima",
                "Tiro con Arco", "Tiro Olímpico", "Billar", "Dardos", "Ajedrez", "Frontón", "Fútbol Sala", "Cricket", "Béisbol"
            ].join("\n")
        },
        {
            name: "Objetos cotidianos",
            words: [
                "Silla", "Mesa", "Cama", "Sofá", "Lámpara", "Teléfono", "Libro", "Vaso", "Plato", "Tenedor",
                "Cuchillo", "Cuchara", "Botella", "Bolígrafo", "Cuaderno", "Televisión", "Radio", "Nevera", "Horno", "Microondas",
                "Lavadora", "Secadora", "Espejo", "Cepillo", "Peine", "Toalla", "Jabón", "Champú", "Crema", "Paraguas",
                "Bolso", "Mochila", "Gafas", "Sombrero", "Bufanda", "Guantes", "Zapatos", "Camisa", "Pantalón", "Vestido",
                "Falda", "Calcetines", "Corbata", "Collar", "Pulsera", "Reloj", "Llaves", "Monedero", "Gorra", "Cartera"
            ].join("\n")
        },
        {
            name: "Profesiones",
            words: [
                "Médico", "Enfermero", "Bombero", "Policía", "Profesor", "Cocinero", "Camarero", "Fontanero", "Electricista",
                "Carpintero", "Pescador", "Agricultor", "Ganadero", "Panadero", "Carnicero", "Peluquero", "Barbero", "Taxista",
                "Conductor", "Piloto", "Azafata", "Ingeniero", "Arquitecto", "Abogado", "Juez", "Periodista", "Escritor",
                "Actor", "Cantante", "Músico", "Pintor", "Escultor", "Fotógrafo", "Diseñador", "Programador", "Veterinario",
                "Contable", "Banquero", "Comerciante", "Vendedor", "Dependiente", "Cajero", "Recepcionista", "Secretario",
                "Limpiador", "Jardinero", "Mecánico", "Soldado", "Marinero", "Monja"
            ].join("\n")
        },
        {
            name: "Acciones",
            words: [
                "Correr", "Saltar", "Bailar", "Cantar", "Reír", "Llorar", "Dormir", "Comer", "Beber", "Nadar",
                "Volar", "Conducir", "Escribir", "Leer", "Dibujar", "Pintar", "Cocinar", "Limpiar", "Lavar", "Planchar",
                "Comprar", "Vender", "Regalar", "Abrir", "Cerrar", "Subir", "Bajar", "Empujar", "Tirar", "Jugar",
                "Trabajar", "Estudiar", "Enseñar", "Aprender", "Escuchar", "Hablar", "Gritar", "Susurrar", "Soñar", "Pensar",
                "Recordar", "Olvidar", "Amar", "Odiar", "Besar", "Abrazar", "Saludar", "Despedir", "Ganar", "Perder"
            ].join("\n")
        },
        {
            name: "Países o Ciudades",
            words: [
                "España", "Francia", "Italia", "Portugal", "Grecia", "Marruecos", "Turquía", "Egipto", "Argentina", "México",
                "Brasil", "Colombia", "Perú", "Chile", "Venezuela", "Estados Unidos", "Canadá", "Reino Unido", "Alemania", "Rusia",
                "China", "Japón", "India", "Australia", "Sudáfrica", "Madrid", "Barcelona", "Valencia", "Sevilla", "Bilbao",
                "Lisboa", "Oporto", "París", "Roma", "Milán", "Venecia", "Londres", "Atenas", "Estambul", "El Cairo",
                "Nueva York", "Los Ángeles", "Buenos Aires", "Río de Janeiro", "Santiago", "Lima", "Bogotá", "Caracas", "Sídney",
                "Tokio", "Pekín"
            ].join("\n")
        },
        {
            name: "Comidas y Bebidas",
            words: [
                "Paella", "Tortilla de patatas", "Hummus", "Gazpacho", "Salmorejo", "Fabada", "Cocido", "Churros", "Tapas", "Pisto",
                "Bocadillo", "Lentejas", "Croquetas", "Patatas bravas", "Empanada", "Migas", "Pan con tomate", "Flan", "Pizza",
                "Hamburguesa", "Pasta", "Sushi", "Tacos", "Croissant", "Helado", "Chocolate", "Arroz con leche", "Ensalada",
                "Brócoli", "Coliflor", "Berenjena", "Calabacín", "Calabaza", "Pimiento", "Tomate", "Pepino", "Cebolla", "Ajo",
                "Zanahoria", "Lechuga", "Tarta de Santiago", "Turrón", "Polvorones", "Vino tinto", "Vino blanco", "Cerveza",
                "Tinto de verano", "Agua", "Café", "Té", "Zumo", "Champiñón", "Setas", "Naranja", "Manzana", "Pera",
                "Plátano", "Uva", "Melón", "Sandía", "Fresa", "Cereza", "Ciruela", "Melocotón", "Sidra"
            ].join("\n")
        },
        {
            name: "Inventos",
            words: [
                "Rueda", "Imprenta", "Electricidad", "Bombilla", "Teléfono", "Radio", "Televisión", "Computadora", "Internet",
                "Teléfono móvil", "GPS", "Aviones", "Automóvil", "Tren", "Barco de vapor", "Bicicleta", "Motor", "Refrigerador",
                "Microondas", "Lavadora", "Aspiradora", "Aire acondicionado", "Calefacción", "Vacunas", "Penicilina", "Rayos X",
                "Anestesia", "Marcapasos", "Prótesis", "Lentes", "Telescopio", "Microscopio", "Cámara de fotos", "Cámara de video",
                "Reloj", "Calendario", "Brújula", "Mapa", "Papel", "Plástico", "Vidrio", "Cemento", "Hormigón", "Acero",
                "Aluminio", "Petróleo", "Gas natural", "Energía nuclear", "Energía solar", "Energía eólica"
            ].join("\n")
        }
    ]
};
