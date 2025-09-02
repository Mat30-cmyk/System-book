// ================================
// 0. Importar readline para entrada de datos
// ================================
const readline = require("readline");

// ================================
// 1. Declaración de variables (let y const)
// ================================
const libros = [
  {
    "ID": 1,
    "titulo": "El Señor de los Anillos: La Comunidad del Anillo",
    "autor": "J.R.R. Tolkien",
    "genero": "Fantasía épica",
    "idioma": "Inglés",
    "precio": 25.5,
    "formato": "Tapa blanda",
    "isbn": "978-0-618-05326-7",
    "descripcion": "Primer volumen de la trilogía de El Señor de los Anillos, donde Frodo Bolsón emprende una peligrosa misión para destruir el Anillo Único.",
    "estado": "Nuevo",
    "ubicacion": "Librería Central, Nueva York",
    "fecha_publicacion": "1954-07-29",
    "editorial": "Minotauro",
    "paginas": 423,
    "dimensiones": "13.5 x 2.8 x 20.3 cm"
  },
  {
    "ID": 2,
    "titulo": "1984",
    "autor": "George Orwell",
    "genero": "Distopía",
    "idioma": "Inglés",
    "precio": 15,
    "formato": "Ebook",
    "isbn": "978-0-452-28423-4",
    "descripcion": "Clásico de la literatura distópica que describe un futuro totalitario bajo la vigilancia del Gran Hermano.",
    "estado": "Como nuevo",
    "ubicacion": "Tienda Online de Ebooks",
    "fecha_publicacion": "1949-06-08",
    "editorial": "Debolsillo",
    "paginas": 328,
    "dimensiones": "N/A"
  },
  {
    "ID": 3,
    "titulo": "Cien años de soledad",
    "autor": "Gabriel García Márquez",
    "genero": "Realismo mágico",
    "idioma": "Español",
    "precio": 35.75,
    "formato": "Tapa dura",
    "isbn": "978-0-307-35047-9",
    "descripcion": "Una de las obras más importantes de la literatura latinoamericana, que narra la historia de la familia Buendía a lo largo de siete generaciones.",
    "estado": "Usado",
    "ubicacion": "Biblioteca Nacional, Bogotá",
    "fecha_publicacion": "1967-05-30",
    "editorial": "Penguin Random House",
    "paginas": 417,
    "dimensiones": "15.2 x 3.2 x 22.9 cm"
  },
  {
    "ID": 4,
    "titulo": "Don Quijote de la Mancha",
    "autor": "Miguel de Cervantes",
    "genero": "Novela de caballerías",
    "idioma": "Español",
    "precio": 20.25,
    "formato": "Tapa blanda",
    "isbn": "978-84-204-1214-7",
    "descripcion": "Considerada la obra cumbre de la literatura española, un caballero hidalgo se lanza en una aventura para revivir los valores de la caballería andante.",
    "estado": "Nuevo",
    "ubicacion": "Tienda de Libros Antiguos, Madrid",
    "fecha_publicacion": "1605-01-16",
    "editorial": "Alianza Editorial",
    "paginas": 1040,
    "dimensiones": "14.0 x 4.5 x 21.0 cm"
  },
  {
    "ID": 5,
    "titulo": "Los miserables",
    "autor": "Victor Hugo",
    "genero": "Novela histórica",
    "idioma": "Francés",
    "precio": 55,
    "formato": "Tapa dura",
    "isbn": "978-0-140-44430-8",
    "descripcion": "Épica novela que sigue la vida de varios personajes en París y Francia del siglo XIX, centrándose en el exconvicto Jean Valjean.",
    "estado": "Como nuevo",
    "ubicacion": "Librería Europa, París",
    "fecha_publicacion": "1862-03-30",
    "editorial": "Austral",
    "paginas": 1463,
    "dimensiones": "16.0 x 5.5 x 24.0 cm"
  },
  {
    "ID": 6,
    "titulo": "Harry Potter y la piedra filosofal",
    "autor": "J.K. Rowling",
    "genero": "Fantasía",
    "idioma": "Inglés",
    "precio": 18.99,
    "formato": "Ebook",
    "isbn": "978-0-7475-3269-9",
    "descripcion": "Primer libro de la saga de Harry Potter, un niño huérfano que descubre que es un mago y asiste a la escuela de magia y hechicería de Hogwarts.",
    "estado": "Nuevo",
    "ubicacion": "Tienda Online de Ebooks",
    "fecha_publicacion": "1997-06-26",
    "editorial": "Salamandra",
    "paginas": 223,
    "dimensiones": "N/A"
  },
  {
    "ID": 7,
    "titulo": "El Hobbit",
    "autor": "J.R.R. Tolkien",
    "genero": "Fantasía",
    "idioma": "Inglés",
    "precio": 22.75,
    "formato": "Tapa blanda",
    "isbn": "978-0-345-33968-3",
    "descripcion": "Un hobbit llamado Bilbo Bolsón se embarca en una aventura con un grupo de enanos para reclamar un tesoro guardado por el dragón Smaug.",
    "estado": "Usado",
    "ubicacion": "Librería Antigua, Londres",
    "fecha_publicacion": "1937-09-21",
    "editorial": "Minotauro",
    "paginas": 310,
    "dimensiones": "12.9 x 1.9 x 19.8 cm"
  },
  {
    "ID": 8,
    "titulo": "El nombre del viento",
    "autor": "Patrick Rothfuss",
    "genero": "Fantasía épica",
    "idioma": "Español",
    "precio": 29.99,
    "formato": "Tapa dura",
    "isbn": "978-84-01-33720-0",
    "descripcion": "Primer libro de la saga El Asesino de Reyes, que narra la vida del legendario Kvothe.",
    "estado": "Nuevo",
    "ubicacion": "Librería Fantasía, Barcelona",
    "fecha_publicacion": "2007-03-27",
    "editorial": "Plaza & Janés",
    "paginas": 880,
    "dimensiones": "16.0 x 4.5 x 24.0 cm"
  },
  {
    "ID": 9,
    "titulo": "Los juegos del hambre",
    "autor": "Suzanne Collins",
    "genero": "Ciencia ficción",
    "idioma": "Inglés",
    "precio": 16.5,
    "formato": "Ebook",
    "isbn": "978-0-439-02348-9",
    "descripcion": "En un futuro distópico, los jóvenes son obligados a participar en un brutal juego de supervivencia televisado.",
    "estado": "Nuevo",
    "ubicacion": "Tienda Online de Ebooks",
    "fecha_publicacion": "2008-09-14",
    "editorial": "Molino",
    "paginas": 374,
    "dimensiones": "N/A"
  },
  {
    "ID": 10,
    "titulo": "Fahrenheit 451",
    "autor": "Ray Bradbury",
    "genero": "Ciencia ficción",
    "idioma": "Inglés",
    "precio": 20,
    "formato": "Audiolibro",
    "isbn": "978-1-4165-2469-5",
    "descripcion": "Una sociedad futura donde los bomberos queman libros, ya que el gobierno los considera peligrosos e ilegales.",
    "estado": "Como nuevo",
    "ubicacion": "Tienda de Audiolibros, Los Ángeles",
    "fecha_publicacion": "1953-10-19",
    "editorial": "Minotauro",
    "paginas": 249,
    "dimensiones": "N/A"
  },
  {
    "ID": 11,
    "titulo": "El código Da Vinci",
    "autor": "Dan Brown",
    "genero": "Thriller",
    "idioma": "Español",
    "precio": 14.95,
    "formato": "Tapa blanda",
    "isbn": "978-84-08-05886-2",
    "descripcion": "Un asesinato en el Louvre lleva al simbologista Robert Langdon a una compleja conspiración que se remonta a los orígenes del cristianismo.",
    "estado": "Usado",
    "ubicacion": "Librería de Segunda Mano, Ciudad de México",
    "fecha_publicacion": "2003-03-18",
    "editorial": "Umbriel",
    "paginas": 592,
    "dimensiones": "15.5 x 3.5 x 23.0 cm"
  },
  {
    "ID": 12,
    "titulo": "La sombra del viento",
    "autor": "Carlos Ruiz Zafón",
    "genero": "Novela de misterio",
    "idioma": "Español",
    "precio": 24.5,
    "formato": "Tapa dura",
    "isbn": "978-84-322-1111-9",
    "descripcion": "Un joven barcelonés descubre un libro misterioso que lo sumerge en un laberinto de secretos y traiciones.",
    "estado": "Nuevo",
    "ubicacion": "Librería Barcelona, Barcelona",
    "fecha_publicacion": "2001-05-10",
    "editorial": "Booket",
    "paginas": 575,
    "dimensiones": "16.5 x 3.5 x 24.5 cm"
  },
  {
    "ID": 13,
    "titulo": "El alquimista",
    "autor": "Paulo Coelho",
    "genero": "Novela filosófica",
    "idioma": "Portugués",
    "precio": 12,
    "formato": "Ebook",
    "isbn": "978-0-06-112241-5",
    "descripcion": "Un joven pastor español viaja a Egipto en busca de un tesoro, aprendiendo importantes lecciones sobre la vida y el destino.",
    "estado": "Como nuevo",
    "ubicacion": "Tienda Online de Ebooks",
    "fecha_publicacion": "1988-01-01",
    "editorial": "Planeta",
    "paginas": 208,
    "dimensiones": "N/A"
  },
  {
    "ID": 14,
    "titulo": "El retrato de Dorian Gray",
    "autor": "Oscar Wilde",
    "genero": "Novela gótica",
    "idioma": "Inglés",
    "precio": 17.5,
    "formato": "Tapa blanda",
    "isbn": "978-0-14-143957-0",
    "descripcion": "Un joven cede su alma para que un retrato envejezca en su lugar, mientras él mantiene su eterna juventud y belleza.",
    "estado": "Nuevo",
    "ubicacion": "Librería Clásicos, Dublín",
    "fecha_publicacion": "1890-07-20",
    "editorial": "Alianza Editorial",
    "paginas": 254,
    "dimensiones": "13.0 x 1.5 x 19.8 cm"
  },
  {
    "ID": 15,
    "titulo": "Los pilares de la Tierra",
    "autor": "Ken Follett",
    "genero": "Novela histórica",
    "idioma": "Inglés",
    "precio": 52,
    "formato": "Tapa dura",
    "isbn": "978-0-451-22920-5",
    "descripcion": "Ambientada en la Inglaterra del siglo XII, narra la construcción de una gran catedral gótica y los conflictos que rodean a los personajes.",
    "estado": "Usado",
    "ubicacion": "Librería Histórica, Londres",
    "fecha_publicacion": "1989-09-01",
    "editorial": "Debolsillo",
    "paginas": 973,
    "dimensiones": "16.5 x 5.0 x 24.0 cm"
  },
  {
    "ID": 16,
    "titulo": "El Psicoanalista",
    "autor": "John Katzenbach",
    "genero": "Thriller psicológico",
    "idioma": "Español",
    "precio": 20,
    "formato": "Tapa blanda",
    "isbn": "978-84-01-32943-2",
    "descripcion": "Un psiquiatra recibe una amenaza anónima que le da 15 días para averiguar la identidad de un asesino o perder a sus seres queridos.",
    "estado": "Como nuevo",
    "ubicacion": "Librería de Novedades, Buenos Aires",
    "fecha_publicacion": "2002-05-01",
    "editorial": "Ediciones B",
    "paginas": 592,
    "dimensiones": "14.5 x 3.0 x 22.0 cm"
  },
  {
    "ID": 17,
    "titulo": "Siddhartha",
    "autor": "Hermann Hesse",
    "genero": "Novela filosófica",
    "idioma": "Alemán",
    "precio": 18,
    "formato": "Tapa dura",
    "isbn": "978-0-486-42617-3",
    "descripcion": "Un joven hindú de la época de Buda busca el significado de la vida, explorando diferentes caminos espirituales y terrenales.",
    "estado": "Nuevo",
    "ubicacion": "Librería Clásicos, Frankfurt",
    "fecha_publicacion": "1922-09-01",
    "editorial": "Penguin Clásicos",
    "paginas": 152,
    "dimensiones": "12.0 x 1.0 x 18.0 cm"
  },
  {
    "ID": 18,
    "titulo": "Crimen y castigo",
    "autor": "Fiódor Dostoievski",
    "genero": "Ficción psicológica",
    "idioma": "Ruso",
    "precio": 60.5,
    "formato": "Tapa blanda",
    "isbn": "978-0-14-044913-6",
    "descripcion": "Un joven estudiante en San Petersburgo comete un asesinato y lucha con su conciencia y la culpa.",
    "estado": "Nuevo",
    "ubicacion": "Librería Universal, Moscú",
    "fecha_publicacion": "1866-12-01",
    "editorial": "Austral",
    "paginas": 544,
    "dimensiones": "13.0 x 3.0 x 20.0 cm"
  },
  {
    "ID": 19,
    "titulo": "El principito",
    "autor": "Antoine de Saint-Exupéry",
    "genero": "Fábula",
    "idioma": "Francés",
    "precio": 10.99,
    "formato": "Tapa dura",
    "isbn": "978-0-15-202392-7",
    "descripcion": "Un aviador se encuentra con un pequeño príncipe de otro planeta y aprende lecciones sobre el amor, la amistad y la pérdida.",
    "estado": "Como nuevo",
    "ubicacion": "Librería Infantil, París",
    "fecha_publicacion": "1943-04-06",
    "editorial": "Salamandra",
    "paginas": 96,
    "dimensiones": "10.5 x 1.0 x 15.0 cm"
  },
  {
    "ID": 20,
    "titulo": "Dune",
    "autor": "Frank Herbert",
    "genero": "Ciencia ficción",
    "idioma": "Inglés",
    "precio": 55,
    "formato": "Tapa dura",
    "isbn": "978-0-441-17271-9",
    "descripcion": "En el futuro lejano, las casas nobles compiten por el control del desértico planeta Arrakis, la única fuente de la especia melange.",
    "estado": "Nuevo",
    "ubicacion": "Librería Ficción, Chicago",
    "fecha_publicacion": "1965-08-01",
    "editorial": "Penguin Random House",
    "paginas": 412,
    "dimensiones": "16.5 x 3.0 x 24.0 cm"
  },
]; // Array principal para almacenar los libros
let idCounter = 1; // Contador para asignar IDs únicos

// ================================
// 2. Función para agregar libros (arrow function con push)
// ================================
const agregarLibro = (
  titulo, autor, genero, idioma, precio,
  formato, isbn, descripcion, estado,
  ubicacion, fecha_publicacion, editorial,
  paginas, dimensiones, peso
) => {
  const nuevoLibro = {
    id: idCounter++,
    titulo,
    autor,
    genero,
    idioma,
    precio,
    formato,
    isbn,
    descripcion,
    estado,
    ubicacion,
    fecha_publicacion,
    editorial,
    paginas,
    dimensiones,
    peso
  };

  // Método push
  libros.push(nuevoLibro);
  console.log(`✅ Libro "${titulo}" agregado correctamente.\n`);
};

// ================================
// 3. Función para listar libros (map + forEach)
// ================================
function listarLibros() {
  if (libros.length === 0) {
    console.log("⚠️ No hay libros registrados.\n");
    return;
  }

  const lista = libros.map(libro => ({
    ID: libro.ID,
    Titulo: libro.titulo,
    Autor: libro.autor,
    Genero: libro.genero,
    Estado: libro.estado,
    Precio: `$${libro.precio}`
  }));

  console.table(lista);
}

function QuitarPrimeros5() {
  if (libros.length >= 5) {
    libros.splice(0, 5); // elimina los primeros 5
    console.log("✅ Se eliminaron los primeros 5 libros de la pila.");
  } else {
    console.log("⚠️ No hay suficientes libros para eliminar.");
  }
}

// Guarda una copia de los primeros 20 libros originales
const librosIniciales = libros.slice(0, 20);

function ReinicializarPila() {
  libros.length = 0; // vaciar el array actual
  libros.push(...librosIniciales); // volver a cargar los 20 originales
  console.log("🔄 La pila ha sido reinicializada a los primeros 20 libros originales.");
}

function MostrarEstadisticas() {
  if (libros.length === 0) {
    console.log("⚠️ No hay libros en la pila para mostrar estadísticas.");
    return;
  }

  let total = libros.length;

  // Contar por editorial
  let porEditorial = {};
  libros.forEach(libro => {
    porEditorial[libro.editorial] = (porEditorial[libro.editorial] || 0) + 1;
  });

  // Contar por género
  let porGenero = {};
  libros.forEach(libro => {
    porGenero[libro.genero] = (porGenero[libro.genero] || 0) + 1;
  });

  // Contar por estado (nuevo, usado, etc.)
  let porEstado = {};
  libros.forEach(libro => {
    porEstado[libro.estado] = (porEstado[libro.estado] || 0) + 1;
  });

  console.log("📚 Total de libros:");
  console.table(total)
  console.log("🏢 Por Editorial:");
  console.table(porEditorial)
  console.log("📖 Por Género:");
  console.table(porGenero)
  console.log("✨ Por Estado:");
  console.table(porEstado)

  // console.log("📊 ====== ESTADÍSTICAS ======");
  // console.log(`📚 Total de libros: ${total}`);
  // console.log("🏢 Por Editorial:", porEditorial);
  // console.log("📖 Por Género:", porGenero);
  // console.log("✨ Por Estado:", porEstado);
}

// ================================
// 4. Función para buscar un libro por título (find)
// ================================
const buscarLibro = (titulo) => {
  const libroEncontrado = libros.find(
    libro => libro.titulo.toLowerCase() === titulo.toLowerCase()
  );

  libroEncontrado
    ? console.log("🔎 Libro encontrado:", libroEncontrado, "\n")
    : console.log(`⚠️ No se encontró un libro con el título "${titulo}".\n`);
};

// ================================
// 5. Función para eliminar un libro por ID (filter)
// ================================
function eliminarLibro(ID) {
  const cantidadInicial = libros.length;

  // filter devuelve todos los libros excepto el que coincide
  const librosRestantes = libros.filter(libro => libro.ID !== ID);

  if (librosRestantes.length < cantidadInicial) {
    libros.length = 0;               // Vaciar array original
    libros.push(...librosRestantes); // Reconstruir con filter
    console.log(`🗑️ Libro con ID ${ID} eliminado correctamente.\n`);
  } else {
    console.log(`⚠️ No existe un libro con el ID ${ID}.\n`);
  }
}

// ================================
// 6. Menú interactivo
// ================================
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function PrincipalMenu() {
  console.log("====== 🌐 𝐌𝐄𝐍Ú 𝐃𝐄 𝐋𝐈𝐁𝐑𝐎𝐒 🌐 ======");
  console.log("1. ➕ Agregar 10 libros adicionales");
  console.log("2. ➕ Agregar libro");
  console.log("3. 🔍 Mostrar pila actual de libros");
  console.log("4. 🔍 Buscar libro por título");
  console.log("5. ➖ Quitar 5 libros de la pila");
  console.log("6. ➖ Quitar libro ID");
  console.log("7. 📊 Mostrar estadísticas");
  console.log("8. 🔄 Reinicializar con 20 libros");
  console.log("9. ✎ᝰ. Los resumenes de este segmento");
  console.log("10. ❌ Salir del programa");

  rl.question("👉 Elige una opción (número): ", (opcion) => {
    const numOpcion = parseInt(opcion);

    switch (numOpcion) {
      case 1:
        console.log("📚 Agregando 10 libros adicionales...");

        const librosAdicionales = [
          {
            "ID": 21,
            "titulo": "Neuromante",
            "autor": "William Gibson",
            "genero": "Ciencia ficción (Cyberpunk)",
            "idioma": "Inglés",
            "precio": 21,
            "formato": "Tapa blanda",
            "isbn": "978-0-441-56959-5",
            "descripcion": "Un hacker caído en desgracia es contratado para una última misión que lo sumerge en el mundo de la inteligencia artificial.",
            "estado": "Usado - Aceptable",
            "ubicacion": "Tienda de Cómics y Libros, Tokio",
            "fecha_publicacion": "1984-07-01",
            "editorial": "Minotauro",
            "paginas": 271,
            "dimensiones": "13.0 x 1.8 x 20.0 cm"
          },
          {
            "ID": 22,
            "titulo": "El perfume",
            "autor": "Patrick Süskind",
            "genero": "Ficción histórica",
            "idioma": "Alemán",
            "precio": 19.5,
            "formato": "Ebook",
            "isbn": "978-3-257-21658-0",
            "descripcion": "La vida de un hombre con un sentido del olfato extraordinario que se obsesiona con crear el perfume perfecto.",
            "estado": "Nuevo",
            "ubicacion": "Tienda Online de Ebooks",
            "fecha_publicacion": "1985-03-01",
            "editorial": "Seix Barral",
            "paginas": 255,
            "dimensiones": "N/A"
          },
          {
            "ID": 23,
            "titulo": "El club de la lucha",
            "autor": "Chuck Palahniuk",
            "genero": "Ficción",
            "idioma": "Inglés",
            "precio": 25,
            "formato": "Tapa blanda",
            "isbn": "978-0-393-31580-0",
            "descripcion": "Un oficinista insomne y su carismático amigo Tyler Durden fundan un club de lucha clandestino que se convierte en algo mucho más grande.",
            "estado": "Como nuevo",
            "ubicacion": "Librería Underground, Seattle",
            "fecha_publicacion": "1996-08-17",
            "editorial": "Debolsillo",
            "paginas": 208,
            "dimensiones": "13.5 x 1.5 x 20.3 cm"
          },
          {
            "ID": 24,
            "titulo": "American Gods",
            "autor": "Neil Gaiman",
            "genero": "Fantasía",
            "idioma": "Inglés",
            "precio": 65,
            "formato": "Tapa dura",
            "isbn": "978-0-380-97365-2",
            "descripcion": "Un exconvicto se convierte en guardaespaldas de un dios antiguo en un viaje por los Estados Unidos, mientras una guerra entre dioses se gesta.",
            "estado": "Usado",
            "ubicacion": "Librería Gótica, Edimburgo",
            "fecha_publicacion": "2001-03-01",
            "editorial": "Salamandra",
            "paginas": 465,
            "dimensiones": "15.5 x 3.0 x 23.5 cm"
          },
          {
            "ID": 25,
            "titulo": "El libro de arena",
            "autor": "Jorge Luis Borges",
            "genero": "Cuentos",
            "idioma": "Español",
            "precio": 45,
            "formato": "Tapa blanda",
            "isbn": "978-84-206-3112-2",
            "descripcion": "Una colección de cuentos del maestro de la literatura fantástica, explorando temas como la eternidad y el laberinto.",
            "estado": "Nuevo",
            "ubicacion": "Librería Buenos Aires, Buenos Aires",
            "fecha_publicacion": "1975-10-01",
            "editorial": "Alianza Editorial",
            "paginas": 184,
            "dimensiones": "12.0 x 1.2 x 18.0 cm"
          },
          {
            "ID": 26,
            "titulo": "Pedro Páramo",
            "autor": "Juan Rulfo",
            "genero": "Novela de la Revolución Mexicana",
            "idioma": "Español",
            "precio": 30,
            "formato": "Tapa dura",
            "isbn": "978-968-16-1188-4",
            "descripcion": "Juan Preciado viaja a Comala en busca de su padre, Pedro Páramo, y descubre que el pueblo está habitado por fantasmas.",
            "estado": "Como nuevo",
            "ubicacion": "Librería Clásicos Mexicanos, CDMX",
            "fecha_publicacion": "1955-08-01",
            "editorial": "Planeta",
            "paginas": 124,
            "dimensiones": "14.0 x 1.5 x 21.0 cm"
          },
          {
            "ID": 27,
            "titulo": "Rayuela",
            "autor": "Julio Cortázar",
            "genero": "Novela experimental",
            "idioma": "Español",
            "precio": 58,
            "formato": "Tapa blanda",
            "isbn": "978-84-376-0424-6",
            "descripcion": "Una novela que puede ser leída de varias maneras, explorando la relación entre un intelectual argentino y su vida en París.",
            "estado": "Usado",
            "ubicacion": "Librería Argentina, París",
            "fecha_publicacion": "1963-06-28",
            "editorial": "Penguin Random House",
            "paginas": 656,
            "dimensiones": "14.5 x 3.8 x 22.0 cm"
          },
          {
            "ID": 28,
            "titulo": "La casa de los espíritus",
            "autor": "Isabel Allende",
            "genero": "Realismo mágico",
            "idioma": "Español",
            "precio": 28,
            "formato": "Tapa dura",
            "isbn": "978-0-307-35047-9",
            "descripcion": "Una saga familiar que se extiende por varias generaciones, narrando los acontecimientos políticos y sociales de un país sin nombre en América Latina.",
            "estado": "Como nuevo",
            "ubicacion": "Librería Latina, Santiago",
            "fecha_publicacion": "1982-01-01",
            "editorial": "Penguin Random House",
            "paginas": 432,
            "dimensiones": "16.0 x 3.0 x 24.0 cm"
          },
          {
            "ID": 29,
            "titulo": "Los detectives salvajes",
            "autor": "Roberto Bolaño",
            "genero": "Ficción",
            "idioma": "Español",
            "precio": 54,
            "formato": "Tapa blanda",
            "isbn": "978-84-339-6663-8",
            "descripcion": "Dos poetas mexicanos buscan a una misteriosa escritora en un viaje que abarca décadas y continentes.",
            "estado": "Nuevo",
            "ubicacion": "Librería del Distrito, Ciudad de México",
            "fecha_publicacion": "1998-05-01",
            "editorial": "Anagrama",
            "paginas": 609,
            "dimensiones": "14.5 x 3.5 x 22.5 cm"
          },
          {
            "ID": 30,
            "titulo": "El Gran Gatsby",
            "autor": "F. Scott Fitzgerald",
            "genero": "Clásico de la literatura estadounidense",
            "idioma": "Inglés",
            "precio": 50.5,
            "formato": "Tapa dura",
            "isbn": "978-0-7432-7356-5",
            "descripcion": "La vida de Jay Gatsby, un enigmático millonario en la época de los años 20 en Estados Unidos, obsesionado con la joven Daisy Buchanan.",
            "estado": "Usado",
            "ubicacion": "Librería Vintage, Nueva York",
            "fecha_publicacion": "1925-04-10",
            "editorial": "Alianza Editorial",
            "paginas": 180,
            "dimensiones": "13.0 x 1.5 x 20.0 cm"
          }
        ];

        librosAdicionales.forEach(libro => {
          libros.push(libro);
        });
        console.log("✅ Se agregaron 10 libros adicionales a la pila.");
        PrincipalMenu();
        break;
      case 2:
        rl.question("ID: ", (ID) => {
          rl.question("Título: ", (titulo) => {
            rl.question("Autor: ", (autor) => {
              rl.question("Género: ", (genero) => {
                rl.question("Idioma: ", (idioma) => {
                  rl.question("Precio: ", (precio) => {
                    rl.question("Formato: ", (formato) => {
                      rl.question("ISBN: ", (isbn) => {
                        rl.question("Descripción: ", (descripcion) => {
                          rl.question("Estado: ", (estado) => {
                            rl.question("Ubicación: ", (ubicacion) => {
                              rl.question("Fecha de publicación (AAAA-MM-DD): ", (fecha_publicacion) => {
                                rl.question("Editorial: ", (editorial) => {
                                  rl.question("Páginas: ", (paginas) => {
                                    rl.question("Dimensiones: ", (dimensiones) => {
                                      rl.question("Peso: ", (peso) => {
                                        agregarLibro(
                                          titulo, autor, genero, idioma,
                                          parseFloat(precio), formato, isbn,
                                          descripcion, estado, ubicacion,
                                          fecha_publicacion, editorial,
                                          parseInt(paginas), dimensiones, peso
                                        );
                                        PrincipalMenu();
                                      });
                                    });
                                  });
                                });
                              });
                            });
                          });
                        });
                      });
                    });
                  });
                });
              });
            });
          });
        });
        PrincipalMenu();
        break;
      case 3:
        listarLibros();
        PrincipalMenu();
        break;
      case 4:
        rl.question("Ingrese el título del libro a buscar: ", (titulo) => {
          buscarLibro(titulo);
          PrincipalMenu();
        });
        break;
      case 5:
        QuitarPrimeros5()
        PrincipalMenu();
        break;
      case 6:
        eliminarLibro()
        PrincipalMenu();
        break;
      case 7:
        MostrarEstadisticas()
        PrincipalMenu();
        break;
      case 8:
        ReinicializarPila()
        PrincipalMenu();
        break;
      case 9:
        PrimerSubmenu()
        break;
      case 10:
        console.log("👋 ¡Hasta luego!");
        rl.close();
      default:
        console.log("⚠️ Opción no válida.\n");
        PrincipalMenu();
    }
  });
}

function PrimerSubmenu() {
  console.log("====== 🌐⏬ 𝐒𝐔𝐁-𝐌𝐄𝐍Ú 𝐃𝐄 𝐋𝐈𝐁𝐑𝐎𝐒 𝐑𝐄𝐒𝐔𝐌𝐈𝐃𝐎𝐒 ⏬🌐 ======");
  console.log("1. 📚 Libros Por: Titulo, Autor, Editorial y Precio");
  console.log("2. 📚 Libros Por: Titulo, Idioma, ISBN y Formato");
  console.log("3. 📚 Libros Por: Titulo, Genero, Estado y Paginas");
  console.log("4. 📚 Libros Por: Titulo, Peso, Dimensiones y fecha_publicacion");
  console.log("5. 📚 Libros Por: Titulo, ID, ISBN y Formato");
  console.log("6. 📚 Libros Por: Titulo, Editorial, Paginas y Descripcion");
  console.log("7. 📚 Libros Por: Titulo, Ubicacion, Genero y ID");
  console.log("8. 📚 Libros Por: Titulo, Estado, Peso y Precio");
  console.log("9. 📚 Libros Por: Titulo, Ubicacion, ISBN y Autor");
  console.log("10. 📚 Libros Por: Titulo, Paginas, Idioma y Genero");
  console.log("11. 📚 Libros Por: Titulo, Precio, Formato y Paginas");
  console.log("12. 📜✍️ Resumenes con Descuento (Titulo, Autor, Editorial, Precio y Descuento)");
  console.log("13. 💵 Libros con precios mayores a 50 USD")
  console.log("14. 🗃️ Libros Ordenados de mayor a menor cantidad de paginas")
  console.log("15. 🗃️ Ordenar libros por número de páginas de mayor a menor")
  console.log("16. 📜✍️ Libros Con caracteristicas exactas Resumidas")
  console.log("17. 🔍 Buscador de libros por caracteristica")
  console.log("18. 🔙 Volvel al Menu Principal");

  rl.question("👉 Elige una opción (número): ", (opcion) => {
    const numOpcion = parseInt(opcion);

    switch (numOpcion) {
      case 1: LibrosN1();
        PrimerSubmenu()
        break;
      case 2: LibrosN2();
        PrimerSubmenu()
        break;
      case 3: LibrosN3();
        PrimerSubmenu()
        break;
      case 4: LibrosN4();
        PrimerSubmenu()
        break;
      case 5: LibrosN5();
        PrimerSubmenu()
        break;
      case 6: LibrosN6();
        PrimerSubmenu()
        break;
      case 7: LibrosN7();
        PrimerSubmenu()
        break;
      case 8: LibrosN8();
        PrimerSubmenu()
        break;
      case 9: LibrosN9();
        PrimerSubmenu()
        break;
      case 10: LibrosN10();
        PrimerSubmenu()
        break;
      case 11: LibrosN11();
        PrimerSubmenu()
        break;
      case 12: LibrosConDescuento();
        PrimerSubmenu()
        break;
      case 13: librosCaros50();
        PrimerSubmenu()
        break;
      case 14: librosMasPaginas();
        PrimerSubmenu()
        break;
      case 15: ordenarPorPaginas();
        PrimerSubmenu()
        break;
      case 16: SegundoSubmenu();
        break;
      case 17: TercerSubmenu();
        break;
      case 18: PrincipalMenu(); break;
      default:
        console.log("❌ Opción no válida");
        PrimerSubmenu();
    }
  });

  function LibrosN1() {
    let LibrosFiltro1 = libros.map(libro => ({
      Titulo: libro.titulo,
      Autor: libro.autor,
      Editorial: libro.editorial,
      Precio: `$${libro.precio}`
    }));
    console.table(LibrosFiltro1);
  }

  function LibrosN2() {
    let LibrosFiltro2 = libros.map(libro => ({
      Titulo: libro.titulo,
      Idioma: libro.idioma,
      ISBN: libro.isbn,
      Formato: libro.formato
    }));
    console.table(LibrosFiltro2);
  }

  function LibrosN3() {
    let LibrosFiltro3 = libros.map(libro => ({
      Titulo: libro.titulo,
      Genero: libro.genero,
      Estado: libro.estado,
      Paginas: libro.paginas
    }));
    console.table(LibrosFiltro3);
  }

  function LibrosN4() {
    let LibrosFiltro4 = libros.map(libro => ({
      Titulo: libro.titulo,
      Peso: libro.peso,
      Dimensiones: libro.dimensiones,
      Fecha_Publicacion: libro.fecha_publicacion
    }));
    console.table(LibrosFiltro4);
  }

  function LibrosN5() {
    let LibrosFiltro5 = libros.map(libro => ({
      Titulo: libro.titulo,
      ID: libro.ID,
      ISBN: libro.isbn,
      Formato: libro.formato
    }));
    console.table(LibrosFiltro5);
  }

  function LibrosN6() {
    let LibrosFiltro6 = libros.map(libro => ({
      Titulo: libro.titulo,
      Editorial: libro.editorial,
      Paginas: libro.paginas,
      Descripcion: libro.descripcion
    }));
    console.table(LibrosFiltro6);
  }

  function LibrosN7() {
    let LibrosFiltro7 = libros.map(libro => ({
      Titulo: libro.titulo,
      Ubicacion: libro.ubicacion,
      Genero: libro.genero,
      ID: libro.ID
    }));
    console.table(LibrosFiltro7);
  }

  function LibrosN8() {
    let LibrosFiltro8 = libros.map(libro => ({
      Titulo: libro.titulo,
      Estado: libro.estado,
      Peso: libro.peso,
      Precio: `$${libro.precio}`
    }));
    console.table(LibrosFiltro8);
  }

  function LibrosN9() {
    let LibrosFiltro9 = libros.map(libro => ({
      Titulo: libro.titulo,
      Ubicacion: libro.ubicacion,
      ISBN: libro.isbn,
      Autor: libro.autor
    }));
    console.table(LibrosFiltro9);
  }

  function LibrosN10() {
    let LibrosFiltro10 = libros.map(libro => ({
      Titulo: libro.titulo,
      Paginas: libro.paginas,
      Idioma: libro.idioma,
      Genero: libro.genero
    }));
    console.table(LibrosFiltro10);
  }
  function LibrosN11() {
    let LibrosFiltro10 = libros.map(libro => ({
      Titulo: libro.titulo,
      Precio: `$${libro.precio}`,
      Formato: libro.formato,
      Paginas: libro.paginas
    }));
    console.table(LibrosFiltro10);
  }
  function LibrosConDescuento() {
    let LibrosFiltroDescuento = libros.map(libro => ({
      ...libro,
      descuento: `$${(libro.precio * 0.20).toFixed(2)}` // agrega el 20% de descuento
    }));

    // Mostrar solo los campos pedidos
    let resumen = LibrosFiltroDescuento.map(libro => ({
      ID: libro.ID,
      Titulo: libro.titulo,
      Autor: libro.autor,
      Editorial: libro.editorial,
      Precio: `$${libro.precio}`,
      Descuento: libro.descuento
    }));

    console.table(resumen);
  }
  function librosCaros50() {
    const resultado = libros.filter(libro => libro.precio > 50);
    console.table(resultado.map(l => ({
      Titulo: l.titulo,
      Autor: l.autor,
      Precio: `$${l.precio}`
    })));
  }
  function librosMasPaginas() {
    const resultado = libros
      .filter(l => l.paginas > 0) // validación
      .sort((a, b) => b.paginas - a.paginas);
    console.table(resultado.map(l => ({
      Titulo: l.titulo,
      Autor: l.autor,
      Editorial: l.editorial,
      Paginas: l.paginas
    })));
  }
  function ordenarPorPaginas() {
    const resultado = [...libros].sort((a, b) => b.paginas - a.paginas);
    console.table(resultado.map(l => ({
      Titulo: l.titulo,
      Paginas: l.paginas
    })));
  }
}

function SegundoSubmenu() {
  console.log("====== 🌐⏬ 𝐋𝐈𝐁𝐑𝐎𝐒 𝐑𝐄𝐒𝐔𝐌𝐈𝐃𝐎𝐒 ⏬🌐 ======");
  console.log("1. 💲📚 Libros Caros (+11 USD) → Resumen por: 🏷️ Título, ✍️ Autor, 💵 Precio");
  console.log("2. 📖📚 Libros Cortos (<100 páginas) → Resumen por: 🏷️ Título, ✍️ Autor, 🏢 Editorial, 📄 Páginas");
  console.log("3. 💎📚 Libros Caros (+20 USD) → Ordenados ↓ Mayor a Menor → Resumen por: 🏷️ Título, ✍️ Autor, 💵 Precio");
  console.log("4. 📚🔢 Libros por Más Páginas → Ordenados ↓ Mayor a Menor → Resumen por: 🏷️ Título, ✍️ Autor, 🏢 Editorial, 📄 Páginas");
  console.log("5. 🔙📂 Volver al Sub-Menu");
  console.log("6. 🔝🏠 Volver al Menú Principal");

  rl.question("👉 Elige una opción (número): ", (opcion) => {
    const numOpcion = parseInt(opcion);

    switch (numOpcion) {
      case 1: librosCaros11();
        SegundoSubmenu()
        break;
      case 2: librosCortos100();
        SegundoSubmenu()
        break;
      case 3: librosCaros20Ordenados();
        SegundoSubmenu()
        break;
      case 4: resumenMasPaginas();
        SegundoSubmenu()
        break;
      case 5: PrimerSubmenu(); break;
      case 6: PrincipalMenu(); break;
      default:
        console.log("❌ Opción no válida");
        PrimerSubmenu();
    }
  });

  // 1. Libros caros mayores de 11 dólares (titulo, autor, precio)
  function librosCaros11() {
    const resultado = libros
      .filter(l => l.precio > 11)
      .map(l => ({ Titulo: l.titulo, Autor: l.autor, Precio: `$${l.precio}` }));
    console.table(resultado);
  }

  // 2. Libros con menos de 100 páginas
  function librosCortos100() {
    const resultado = libros
      .filter(l => l.paginas < 100)
      .map(l => ({ Titulo: l.titulo, Autor: l.autor, Editorial: l.editorial, Paginas: l.paginas }));
    console.table(resultado);
  }

  // 3. Libros caros mayores de 20 dólares ordenados de mayor a menor por precio
  function librosCaros20Ordenados() {
    const resultado = libros
      .filter(l => l.precio > 20)
      .sort((a, b) => b.precio - a.precio)
      .map(l => ({ Titulo: l.titulo, Autor: l.autor, Precio: `$${l.precio}` }));
    console.table(resultado);
  }

  // 4. Resumen de libros con más páginas, ordenados de mayor a menor
  function resumenMasPaginas() {
    const resultado = libros
      .sort((a, b) => b.paginas - a.paginas)
      .map(l => ({ Titulo: l.titulo, Autor: l.autor, Editorial: l.editorial, Paginas: l.paginas }));
    console.table(resultado);
  }
}

function TercerSubmenu() {
  console.log("====== 🌐⏬ 𝐋𝐈𝐁𝐑𝐎𝐒 𝐑𝐄𝐒𝐔𝐌𝐈𝐃𝐎𝐒 ⏬🌐 ======");
  console.log("1. 📚 Buscar libro Por Titulo");
  console.log("2. 📚 Buscar libro Por Autor");
  console.log("3. 📚 Buscar libro Por Fecha de Puclicación");
  console.log("4. 📚 Buscar libro Por Genero");
  console.log("5. 📚 Buscar libro Por Idioma");
  console.log("6. 📚 Buscar libro Por ID");
  console.log("7. 📚 Buscar libro Por Precio");
  console.log("8. 📚 Buscar libro Por Formato");
  console.log("9. 📚 Buscar libro Por ISBN");
  console.log("10. 📚 Buscar libro Por descripcion");
  console.log("11. 📚 Buscar libro Por estado");
  console.log("12. 📚 Buscar libro Por ubicacion");
  console.log("13. 📚 Buscar libro Por editorial");
  console.log("14. 📚 Buscar libro Por paginas");
  console.log("15. 📚 Buscar libro Por dimensiones");
  console.log("16. 🔙 Volvel al Sub-Menu");
  console.log("17. 🔙 Volvel al Menu Principal");

  rl.question("👉 Elige una opción (número): ", (opcion) => {
    const numOpcion = parseInt(opcion);

    switch (numOpcion) {
      case 1: buscarPorTitulo();
        break;
      case 2: buscarPorAutor();
        break;
      case 3: buscarPorFechaPublicacion();
        break;
      case 4: buscarPorGenero();
        break;
      case 5: buscarPorIdioma();
        break;
      case 6: buscarPorID();
        break;
      case 7: buscarPorPrecio();
        break;
      case 8: buscarPorFormato();
        break;
      case 9: buscarPorISBN();
        break;
      case 10: buscarPorDescripcion();
        break;
      case 11: buscarPorEstado();
        break;
      case 12: buscarPorUbicacion();
        break;
      case 13: buscarPorEditorial();
        break;
      case 14: buscarPorPaginas();
        break;
      case 15: buscarPorDimensiones();
        break;
      case 16:
        PrimerSubmenu();
        break;
      case 17:
        PrincipalMenu();
        break;
      default:
        console.log("❌ Opción no válida");
        TercerSubmenu();
    }
  });
  // 1. Buscar por Título
  function buscarPorTitulo() {
    rl.question("🔎 Ingresa el título a buscar: ", (valor) => {
      const resultado = libros.filter(l => l.titulo.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado);
      TercerSubmenu();
    });
  }

  // 2. Buscar por Autor
  function buscarPorAutor() {
    rl.question("🔎 Ingresa el autor a buscar: ", (valor) => {
      const resultado2 = libros.filter(l => l.autor.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado2);
      TercerSubmenu();
    });

  }

  // 3. Buscar por Fecha de publicación
  function buscarPorFechaPublicacion() {
    rl.question("📅 Ingresa la fecha (AAAA o AAAA-MM-DD): ", (valor) => {
      const resultado3 = libros.filter(l => l.fecha_publicacion.includes(valor));
      console.table(resultado3);
      TercerSubmenu();
    });
  }

  // 4. Buscar por Género
  function buscarPorGenero() {
    rl.question("🎭 Ingresa el género: ", (valor) => {
      const resultado4 = libros.filter(l => l.genero.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado4);
      TercerSubmenu();
    });

  }

  // 5. Buscar por Idioma
  function buscarPorIdioma() {
    rl.question("🌍 Ingresa el idioma: ", (valor) => {
      const resultado5 = libros.filter(l => l.idioma.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado5);
      TercerSubmenu();
    });

  }

  // 6. Buscar por ID
  function buscarPorID() {
    rl.question("🆔 Ingresa el ID del libro: ", (valor) => {
      const ID = parseInt(valor);
      const resultado6 = libros.filter(l => l.ID === ID);
      console.table(resultado6);
      TercerSubmenu();
    });

  }

  // 7. Buscar por Precio
  function buscarPorPrecio() {
    rl.question("💰 Ingresa el precio (número exacto): ", (valor) => {
      const precio = parseFloat(valor);
      const resultado7 = libros.filter(l => l.precio === precio);
      console.table(resultado7);
      TercerSubmenu();
    });

  }

  // 8. Buscar por Formato
  function buscarPorFormato() {
    rl.question("📗 Ingresa el formato (ej: tapa dura, digital, etc): ", (valor) => {
      const resultado8 = libros.filter(l => l.formato.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado8);
      TercerSubmenu();
    });

  }

  // 9. Buscar por ISBN
  function buscarPorISBN() {
    rl.question("🔖 Ingresa el ISBN: ", (valor) => {
      const resultado9 = libros.filter(l => l.isbn.includes(valor));
      console.table(resultado9);
      TercerSubmenu();
    });
  }

  // 10. Buscar por Descripción
  function buscarPorDescripcion() {
    rl.question("📝 Ingresa una palabra clave de la descripción: ", (valor) => {
      const resultado10 = libros.filter(l => l.descripcion.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado10);
      TercerSubmenu();
    });

  }

  // 11. Buscar por Estado
  function buscarPorEstado() {
    rl.question("📦 Ingresa el estado (nuevo, usado, etc): ", (valor) => {
      const resultado11 = libros.filter(l => l.estado.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado11);
      TercerSubmenu();
    });

  }

  // 12. Buscar por Ubicación
  function buscarPorUbicacion() {
    rl.question("🗺️ Ingresa la ubicación (ej Librería de Novedades, Buenos Aires): ", (valor) => {
      const resultado12 = libros.filter(l => l.ubicacion.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado12);
      TercerSubmenu();
    });

  }

  // 13. Buscar por Editorial
  function buscarPorEditorial() {
    rl.question("🏛️ Ingresa la editorial: ", (valor) => {
      const resultado13 = libros.filter(l => l.editorial.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado13);
      TercerSubmenu();
    });

  }

  // 14. Buscar por Páginas
  function buscarPorPaginas() {
    rl.question("📄 Ingresa el número de páginas: ", (valor) => {
      const paginas = parseInt(valor);
      const resultado14 = libros.filter(l => l.paginas === paginas);
      console.table(resultado14);
      TercerSubmenu();
    });

  }

  // 15. Buscar por Dimensiones
  function buscarPorDimensiones() {
    rl.question("📏 Ingresa las dimensiones (ej: 13.5 x 2.8 x 20.3 cm): ", (valor) => {
      const resultado15 = libros.filter(l => l.dimensiones.toLowerCase().includes(valor.toLowerCase()));
      console.table(resultado15);
      TercerSubmenu();
    });

  }
}

PrincipalMenu();