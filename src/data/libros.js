const libros = [
    {
        id: 1,
        titulo: "El Hobbit",
        autor: "J.R.R. Tolkien",
        genero: "Fantasía",
        anio: 1937,
        disponible: true,
        imagen: "https://www.r7a.cl/web/wp-content/uploads/2013/01/hobbit2.jpg"
    },
    {
        id: 2,
        titulo: "1984",
        autor: "George Orwell",
        genero: "Distopía",
        anio: 1949,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg"
    },
    {
        id: 3,
        titulo: "Dune",
        autor: "Frank Herbert",
        genero: "Ciencia ficción",
        anio: 1965,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg"
    },
    {
        id: 4,
        titulo: "Harry Potter y la piedra filosofal",
        autor: "J.K. Rowling",
        genero: "Fantasía",
        anio: 1997,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg"
    },
    {
        id: 5,
        titulo: "El nombre del viento",
        autor: "Patrick Rothfuss",
        genero: "Fantasía",
        anio: 2007,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg"
    },
    {
        id: 6,
        titulo: "Crónica de una muerte anunciada",
        autor: "Gabriel García Márquez",
        genero: "Novela",
        anio: 1981,
        disponible: true,
        imagen: "https://www.penguinlibros.com/ar/1598875-large_default/cronica-de-una-muerte-anunciada.webp"
    },
    {
        id: 7,
        titulo: "Don Quijote de la Mancha",
        autor: "Miguel de Cervantes",
        genero: "Clásico",
        anio: 1605,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780060934347-L.jpg"
    },
    {
        id: 8,
        titulo: "Fahrenheit 451",
        autor: "Ray Bradbury",
        genero: "Ciencia ficción",
        anio: 1953,
        disponible: true,
        imagen: "https://www.penguinlibros.com/ar/7611795-large_default/fahrenheit-451.webp"
    },
    {
        id: 9,
        titulo: "Drácula",
        autor: "Bram Stoker",
        genero: "Terror",
        anio: 1897,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780486411095-L.jpg"
    },
    {
        id: 10,
        titulo: "Sherlock Holmes",
        autor: "Arthur Conan Doyle",
        genero: "Misterio",
        anio: 1887,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780553328257-L.jpg"
    },
    {
        id: 11,
        titulo: "El principito",
        autor: "Antoine de Saint-Exupéry",
        genero: "Fábula",
        anio: 1943,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg"
    },
    {
        id: 12,
        titulo: "Orgullo y prejuicio",
        autor: "Jane Austen",
        genero: "Romance",
        anio: 1813,
        disponible: true,
        imagen: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg"
    },
    {
    id: 13,
    titulo: "Frankenstein",
    autor: "Mary Shelley",
    anio: 1818,
    genero: "Terror",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9780486282114-L.jpg"
  },
  {
    id: 14,
    titulo: "El retrato de Dorian Gray",
    autor: "Oscar Wilde",
    anio: 1890,
    genero: "Novela",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9780141439570-L.jpg"
  },
  {
    id: 15,
    titulo: "La metamorfosis",
    autor: "Franz Kafka",
    anio: 1915,
    genero: "Ficción",
    disponible: false,
    imagen: "https://covers.openlibrary.org/b/isbn/9780553213690-L.jpg"
  },
  {
    id: 16,
    titulo: "Moby Dick",
    autor: "Herman Melville",
    anio: 1851,
    genero: "Aventura",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9780142437247-L.jpg"
  },
  {
    id: 17,
    titulo: "Los miserables",
    autor: "Victor Hugo",
    anio: 1862,
    genero: "Drama",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9780451419439-L.jpg"
  },
  {
    id: 18,
    titulo: "El extranjero",
    autor: "Albert Camus",
    anio: 1942,
    genero: "Filosofía",
    disponible: false,
    imagen: "https://covers.openlibrary.org/b/isbn/9780679720201-L.jpg"
  },
  {
    id: 19,
    titulo: "Rayuela",
    autor: "Julio Cortázar",
    anio: 1963,
    genero: "Novela",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9788437602456-L.jpg"
  },
  {
    id: 20,
    titulo: "La casa de los espíritus",
    autor: "Isabel Allende",
    anio: 1982,
    genero: "Realismo mágico",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9781501117015-L.jpg"
  },
  {
    id: 21,
    titulo: "El túnel",
    autor: "Ernesto Sabato",
    anio: 1948,
    genero: "Novela",
    disponible: false,
    imagen: "https://covers.openlibrary.org/b/isbn/9788432248147-L.jpg"
  },
  {
    id: 22,
    titulo: "Pedro Páramo",
    autor: "Juan Rulfo",
    anio: 1955,
    genero: "Realismo mágico",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9780802133908-L.jpg"
  },
  {
    id: 23,
    titulo: "La Odisea",
    autor: "Homero",
    anio: -700,
    genero: "Épica",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9780140268867-L.jpg"
  },
  {
    id: 24,
    titulo: "La Ilíada",
    autor: "Homero",
    anio: -750,
    genero: "Épica",
    disponible: false,
    imagen: "https://covers.openlibrary.org/b/isbn/9780140275360-L.jpg"
  },
  {
    id: 25,
    titulo: "El nombre de la rosa",
    autor: "Umberto Eco",
    anio: 1980,
    genero: "Misterio",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9780156001311-L.jpg"
  },
  {
  id: 26,
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  anio: 1967,
  genero: "Realismo mágico",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780307474728-L.jpg"
},
{
  id: 27,
  titulo: "El amor en los tiempos del cólera",
  autor: "Gabriel García Márquez",
  anio: 1985,
  genero: "Romance",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780307389732-L.jpg"
},
{
  id: 28,
  titulo: "Crimen y castigo",
  autor: "Fiódor Dostoyevski",
  anio: 1866,
  genero: "Novela",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780143058144-L.jpg"
},
{
  id: 29,
  titulo: "Anna Karenina",
  autor: "León Tolstói",
  anio: 1878,
  genero: "Romance",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780143035008-L.jpg"
},
{
  id: 30,
  titulo: "Guerra y paz",
  autor: "León Tolstói",
  anio: 1869,
  genero: "Histórica",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780199232765-L.jpg"
},
{
  id: 31,
  titulo: "El gran Gatsby",
  autor: "F. Scott Fitzgerald",
  anio: 1925,
  genero: "Novela",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg"
},
{
  id: 32,
  titulo: "Las aventuras de Sherlock Holmes",
  autor: "Arthur Conan Doyle",
  anio: 1892,
  genero: "Misterio",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780140437713-L.jpg"
},
{
  id: 33,
  titulo: "Alicia en el país de las maravillas",
  autor: "Lewis Carroll",
  anio: 1865,
  genero: "Fantasía",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9781503222687-L.jpg"
},
{
  id: 34,
  titulo: "El conde de Montecristo",
  autor: "Alexandre Dumas",
  anio: 1844,
  genero: "Aventura",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780140449266-L.jpg"
},
{
  id: 35,
  titulo: "La isla del tesoro",
  autor: "Robert Louis Stevenson",
  anio: 1883,
  genero: "Aventura",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780141321004-L.jpg"
},
{
  id: 36,
  titulo: "Viaje al centro de la Tierra",
  autor: "Julio Verne",
  anio: 1864,
  genero: "Aventura",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780486440880-L.jpg"
},
{
  id: 37,
  titulo: "Veinte mil leguas de viaje submarino",
  autor: "Julio Verne",
  anio: 1870,
  genero: "Aventura",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780486440880-L.jpg"
},
{
  id: 38,
  titulo: "El viejo y el mar",
  autor: "Ernest Hemingway",
  anio: 1952,
  genero: "Novela",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780684830490-L.jpg"
},
{
  id: 39,
  titulo: "Matar a un ruiseñor",
  autor: "Harper Lee",
  anio: 1960,
  genero: "Drama",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg"
},
{
  id: 40,
  titulo: "El señor de las moscas",
  autor: "William Golding",
  anio: 1954,
  genero: "Novela",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780399501487-L.jpg"
},
{
  id: 41,
  titulo: "Dune",
  autor: "Frank Herbert",
  anio: 1965,
  genero: "Ciencia ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg"
},
{
  id: 42,
  titulo: "El juego de Ender",
  autor: "Orson Scott Card",
  anio: 1985,
  genero: "Ciencia ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780812550702-L.jpg"
},
{
  id: 43,
  titulo: "El resplandor",
  autor: "Stephen King",
  anio: 1977,
  genero: "Terror",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780307743657-L.jpg"
},
{
  id: 44,
  titulo: "Misery",
  autor: "Stephen King",
  anio: 1987,
  genero: "Terror",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9781501143106-L.jpg"
},
{
  id: 45,
  titulo: "El psicoanalista",
  autor: "John Katzenbach",
  anio: 2002,
  genero: "Thriller",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780425197038-L.jpg"
},
{
  id: 46,
  titulo: "El alquimista",
  autor: "Paulo Coelho",
  anio: 1988,
  genero: "Ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg"
},
{
  id: 47,
  titulo: "Siddhartha",
  autor: "Hermann Hesse",
  anio: 1922,
  genero: "Filosofía",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780553208849-L.jpg"
},
{
  id: 48,
  titulo: "El lobo estepario",
  autor: "Hermann Hesse",
  anio: 1927,
  genero: "Ficción",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780060916574-L.jpg"
},
{
  id: 49,
  titulo: "Demian",
  autor: "Hermann Hesse",
  anio: 1919,
  genero: "Ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780553208467-L.jpg"
},
{
  id: 50,
  titulo: "El proceso",
  autor: "Franz Kafka",
  anio: 1925,
  genero: "Ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780805209990-L.jpg"
},
{
  id: 51,
  titulo: "El castillo",
  autor: "Franz Kafka",
  anio: 1926,
  genero: "Ficción",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780805209990-L.jpg"
},
{
  id: 52,
  titulo: "Madame Bovary",
  autor: "Gustave Flaubert",
  anio: 1857,
  genero: "Romance",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780199535655-L.jpg"
},
{
  id: 53,
  titulo: "Los hermanos Karamázov",
  autor: "Fiódor Dostoyevski",
  anio: 1880,
  genero: "Novela",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780374528379-L.jpg"
},
{
  id: 54,
  titulo: "El idiota",
  autor: "Fiódor Dostoyevski",
  anio: 1869,
  genero: "Novela",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780553214550-L.jpg"
},
{
  id: 55,
  titulo: "Robinson Crusoe",
  autor: "Daniel Defoe",
  anio: 1719,
  genero: "Aventura",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780141439822-L.jpg"
},
{
  id: 56,
  titulo: "El principito",
  autor: "Antoine de Saint-Exupéry",
  anio: 1943,
  genero: "Fantasía",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg"
},
{
  id: 57,
  titulo: "La máquina del tiempo",
  autor: "H. G. Wells",
  anio: 1895,
  genero: "Ciencia ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780553213515-L.jpg"
},
{
  id: 58,
  titulo: "La guerra de los mundos",
  autor: "H. G. Wells",
  anio: 1898,
  genero: "Ciencia ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780553212339-L.jpg"
},
{
  id: 59,
  titulo: "1984",
  autor: "George Orwell",
  anio: 1949,
  genero: "Ciencia ficción",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg"
},
{
  id: 60,
  titulo: "Rebelión en la granja",
  autor: "George Orwell",
  anio: 1945,
  genero: "Fábula",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg"
},
{
  id: 61,
  titulo: "La naranja mecánica",
  autor: "Anthony Burgess",
  anio: 1962,
  genero: "Ciencia ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780393341768-L.jpg"
},
{
  id: 62,
  titulo: "El perfume",
  autor: "Patrick Süskind",
  anio: 1985,
  genero: "Misterio",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780375725845-L.jpg"
},
{
  id: 63,
  titulo: "Ensayo sobre la ceguera",
  autor: "José Saramago",
  anio: 1995,
  genero: "Ficción",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780156007757-L.jpg"
},
{
  id: 64,
  titulo: "El guardián entre el centeno",
  autor: "J. D. Salinger",
  anio: 1951,
  genero: "Novela",
  disponible: true,
  imagen: "https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg"
},
{
  id: 65,
  titulo: "La sombra del viento",
  autor: "Carlos Ruiz Zafón",
  anio: 2001,
  genero: "Misterio",
  disponible: false,
  imagen: "https://covers.openlibrary.org/b/isbn/9780143126393-L.jpg"
},
{
    id: 66,
    titulo: "It",
    autor: "Stephen King",
    anio: 1986,
    genero: "Terror",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9781501142970-L.jpg"
  },
  {
    id: 67,
    titulo: "El código Da Vinci",
    autor: "Dan Brown",
    anio: 2003,
    genero: "Misterio",
    disponible: false,
    imagen: "https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg"
  },
  {
    id: 68,
    titulo: "Los juegos del hambre",
    autor: "Suzanne Collins",
    anio: 2008,
    genero: "Ciencia ficción",
    disponible: true,
    imagen: "https://covers.openlibrary.org/b/isbn/9780439023481-L.jpg"
  },
];

// Precios de ejemplo (cámbialos por los reales cuando quieras)
const librosConPrecio = libros.map((l) => ({
  ...l,
  precio: 10 + ((l.id * 7) % 20),
}));

export default librosConPrecio;