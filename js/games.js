// Importar la función de formateo de fecha desde el archivo format-date.js
import { formatearFecha } from "./format-date.js"; 

// Pintar todos los juegos en la tabla de Games
// Se ejecuta cuando se carga la página
// Al clickear el botón de eliminar, se elimina el juego de la tabla y del array de juegos
// Al clickear el botón de editar, el formulario se llena con los datos del juego y se puede editar y guardar los cambios
//    .b Cambiar el botón de guardar por uno de actualizar y cambiar el título del formulario a "Editar juego"
// Tomar los datos que carga el usuario en el formulario y crear un nuevo juego, agregándolo al array de juegos y pintándolo en la tabla


const games = [
  {
    id: 2000,
    name: "Donkey Kong Country™ Returns HD", // input text
    description: "Donkey Kong Country Returns HD es un juego de plataformas en el que los jugadores controlan a Donkey Kong y Diddy Kong mientras atraviesan niveles llenos de obstáculos, enemigos y secretos. El objetivo es rescatar a los amigos de Donkey Kong y recuperar los plátanos robados por los malvados Tiki Tak Tribe. Con gráficos mejorados, controles precisos y una jugabilidad desafiante, este juego ofrece una experiencia divertida y emocionante para los fanáticos de la serie.",    // textarea
    price: 169819, // number
    image:         // url -> file
      "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/d7e15809208f425ab20caca6f40e3b6d_1024",
    category: "Action",  // select
    createdAt: "2024-01-10T15:45:00Z",  // date -> cuando se cargó el juego por un admin
    stock: 0,
  },
  {
    id: 1000,
    name: "Super Mario Party™ Jamboree",
    price: 75200,
    category: "Board",
    image:
      "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/49ff5c5e983d4a2a8682588179d496c5_1024",
    description: "Super Mario Party™ Jamboree es un juego de fiesta multijugador que ofrece una experiencia divertida y emocionante para jugadores de todas las edades. Con una variedad de minijuegos, tableros interactivos y modos de juego, los jugadores pueden competir entre sí o colaborar en desafíos cooperativos. El juego presenta a los personajes icónicos de Mario y sus amigos, y permite a los jugadores disfrutar de la diversión de las fiestas en cualquier momento y lugar.",
    createdAt: "2024-02-15T10:30:00Z",
    stock: 12,
  },
  {
    id: 3000,
    name: "Xenoblade Chronicles™ X",
    price: 79999,
    category: "Action",
    image:
      "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_656/b_white/f_auto/q_auto/ncom/software/switch/70010000088832/d33ed7f51de601b10cafa5814fd786bbad317b0421a43d54917a2c647be2f23b",
    description: "Xenoblade Chronicles™ X es un juego de rol de acción en el que los jugadores exploran un vasto mundo abierto lleno de paisajes impresionantes, criaturas únicas y misiones emocionantes. Los jugadores asumen el papel de un piloto que debe luchar contra enemigos, descubrir secretos y formar alianzas mientras buscan sobrevivir en un planeta alienígena. Con un sistema de combate dinámico, personalización de personajes y una historia envolvente, Xenoblade Chronicles™ X ofrece una experiencia épica para los fanáticos del género.",
    createdAt: "2025-08-20T14:15:00Z",
    stock: 0,
  },
  {
    id: 3150,
    name: "Luigi's Mansion™ 2 HD",
    price: 59999,
    category: "Adventure",
    image:
      "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/776b97135e90471e88842504a56ee583_1024",
    description: "Luigi's Mansion™ 2 HD es un juego de aventuras en el que los jugadores controlan a Luigi mientras explora mansiones embrujadas llenas de fantasmas y misterios. Armado con su confiable aspiradora, Luigi debe capturar a los fantasmas, resolver acertijos y descubrir secretos ocultos en cada nivel. Con gráficos mejorados, una atmósfera espeluznante y una jugabilidad divertida, Luigi's Mansion™ 2 HD ofrece una experiencia emocionante y entretenida para los fanáticos de la serie.",
    createdAt: "2021-05-05T12:00:00Z",
    stock: 7,
  },
  {
    id: 4000,
    name: "The Legend of Zelda™: Tears of the Kingdom",
    price: 41400,
    category: "Adventure",
    image:
      "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_656/b_white/f_auto/q_auto/ncom/software/switch/70010000063714/956c12eb1a4c9e68b494cca7efd23d20ba8a789a5eb02589affae64bc6bc3282",
    description: "The Legend of Zelda™: Tears of the Kingdom es un juego de aventuras y acción en el que los jugadores asumen el papel de Link mientras exploran un vasto mundo lleno de misterios, enemigos y desafíos. Con una historia épica, acertijos ingeniosos y combates emocionantes, los jugadores deben embarcarse en una misión para salvar el reino de Hyrule y descubrir los secretos detrás de las lágrimas del reino. Con gráficos impresionantes y una jugabilidad envolvente, este juego ofrece una experiencia inolvidable para los fanáticos de la serie.",
    createdAt: "2023-03-03T09:00:00Z",
    stock: 25,
  },
];

const gamesTableBodyHTML = document.getElementById("gamesTableBody");
// Necesito obtener el formulario del html para poder leerlo y manipularlo
const gamesFormHTML = document.getElementById("gamesForm");

const gamesFilterNameHTML = document.querySelector("#filterName");

const categoryHTML = document.querySelector("#filterCategory");

const selectSortHTML = document.getElementById("filterSort");


selectSortHTML.addEventListener("change", (evento) => {

  const valor = evento.target.value;  // "name-asc"         ➡️ string
                                      // "category-asc"     ➡️ string
                                      // "price-desc"       ➡️ number
                                      // "stock-asc"        ➡️ number
                                      // "id-desc"          ➡️ number
                                      // "description-asc"  ➡️ string
  
  const valorSeparado = valor.split("-") // ["name", "asc"]
  
  console.log(valorSeparado)

  const propiedad = valorSeparado[0]  // "name" "description" "category" "price" "stock" "id"
  const orden = valorSeparado[1]      // "asc"
  // let direccion;
  // if(orden === "asc") {
  //   direccion = 1;
  // } elseif(orden === "desc") {
  //   direccion = -1;
  // }

  const direccion = orden === "asc" ? 1 : -1;

  const juegosOrdenados = games.toSorted((a, b) => {

    if(    typeof a[propiedad] === "string"  ) {

      // Voy aplicar un filtro por texto de name
      // if(orden === "asc") {
        return a[propiedad].localeCompare(b[propiedad]) * direccion;
      // } else {
      //   return b[propiedad].localeCompare(a[propiedad])
      // }
    }


    if( typeof a[propiedad] === "number" ) {

      // if(orden === "asc") {
        return a[propiedad] - b[propiedad] * direccion;
      // } else {
      //   return b[propiedad] - a[propiedad]
      // }



    }

    // if(propiedad === "category") {
    //   // Voy aplicar un filtro por texto de category
    //   if(orden === "asc") {
    //     return a.category.localeCompare(b.category)
    //   } else {
    //     return b.category.localeCompare(a.category)
    //   } 
    // }

    // if(propiedad === "description") {
    //   // Voy aplicar un filtro por texto de description
    //   if(orden === "asc") {
    //     return a.description.localeCompare(b.description)
    //   } else {
    //     return b.description.localeCompare(a.description)
    //   }
    // }


    // if(propiedad === "price") {
    //   // Voy aplicar un filtro por precio (ordenamiento numérico)
    // }


  })


  pintarJuegos(juegosOrdenados)

})



const stockCheckboxHTML = document.getElementById("filterStock");


stockCheckboxHTML.addEventListener("change", (evento) => {

  const isChecked = evento.target.checked;

   if(!isChecked){
    pintarJuegos(games)
    return
  }

  // Si el filtro es true (esta activo) necesito filtrar solo aquellos juegos que tengan stock -> juego.stock > 0
  const juegosConStock = games.filter((juego) => {

    // Condición para que se agregue al array resultante
    if(juego.stock > 0) {
 
     return true

    }

  })

  // const juegosConStock = games.filter(juego => juego.stock)

  // Resultado de juegos con stock
  console.log(juegosConStock)
  // Pintar los juegos que superaron el filtro
  pintarJuegos(juegosConStock)

})



















categoryHTML.addEventListener("change", (eventito) => {
  
  const categoria = eventito.target.value.toLowerCase();

  if(categoria === "") {
    pintarJuegos(games)
    return
  }

  const juegosFiltradosCategoria = games.filter((paco) => {

    const juegoCat = paco.category.toLowerCase()

    if( juegoCat === categoria ) {
      return true
    }

  })

  pintarJuegos(juegosFiltradosCategoria)

})


// #Filtro por nombre y descripción
gamesFilterNameHTML.addEventListener("input", (evt) => {
  
  // 1. Obtener el valor del input
  const valor = evt.target.value.toLowerCase(); // Valor del input (lo que el usuario escribio) 
  // 2. Filtrar el array de juegos por nombre
  //   a. Para esto vamos a crear un nuevo array que contenga solo los juegos cuyo nombre contenga el valor del input
  const juegosFiltrados = games.filter((juego) => {

    const nombre = juego.name.toLowerCase()
    const descripcion = juego.description.toLowerCase()

    // Si el nombre del juego contiene el valor del input, lo agrego al nuevo array
    if(  nombre.includes(valor) || descripcion.includes(valor)  ) {

      return true

    }


  })

  console.log(juegosFiltrados)

  pintarJuegos(juegosFiltrados)


  // 3. Pintar los juegos filtrados en la tabla

})


// #Evento envío formulario: Carga de juego
gamesFormHTML.addEventListener("submit", (event) => {
  // Evito que el formulario se envíe y recargue la página
  event.preventDefault();

  const el = event.target.elements;
  // Creo un objeto con los datos del juego nuevo
  const juegoNuevo = {
    id: Date.now(),
    name: el.name.value,
    description: el.description.value,
    price: el.price.value,
    image: el.image.value,
    category: el.category.value,
    createdAt: new Date().toISOString(),
    stock: Math.floor(Math.random() * 10), // Genero un stock aleatorio entre 0 y 10
  }
  // Necesito agregar el juego nuevo al array de juegos
  games.push(juegoNuevo);

  console.log(games);

  Swal.fire("Juego Agregado!", "El juego fue añadido de forma exitosa", "success")


  // Refrescamos respetando los filtros activos
  pintarJuegos();

})



function pintarJuegos(listaJuegos = games) {

  // 1. Limpiar el contenido del body de la tabla de juegos
  gamesTableBodyHTML.innerHTML = "";

  // 2. Recorrer el array de juegos y por cada juego, crear una fila de la tabla con los datos del juego
  listaJuegos.forEach((juego) => {

  gamesTableBodyHTML.innerHTML += `<tr>
      <td class="image-cell">
        <img
          src="${juego.image}"
          alt="${juego.name}" class="game-image">
      </td>
      <td class="info-cell">
        <p class="title"> ${ juego.name }  </p>
        <p class="description"> ${juego.description} </p>
      </td>
      <td class="date-cell">
        ${   formatearFecha(juego.createdAt)   }
      </td>
      <td class="price-cell">
        $ ${juego.price}
        <br><span class="badge ${juego.stock > 0 ? 'text-bg-success' : 'text-bg-danger'}">
          Stock: ${juego.stock}
        </span>
      </td>
      <td class="actions-cell">
        <div class="d-flex gap-1">
          
          
          <button onclick="borrarJuego(${juego.id})" class="btn btn-sm btn-danger" data-bs-toggle="tooltip" data-bs-placement="top"
            data-bs-title="Borrar producto">
            <i class="fa-solid fa-trash"></i>
          </button>


          <button class="btn btn-sm btn-success" data-bs-toggle="tooltip" data-bs-placement="top"
            data-bs-title="Editar producto">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
        </div>

      </td>
    </tr>`

  })
  
}



// #Borrar juego
function borrarJuego(idenficador) {

  const confirma = confirm("Realmente desea borrar el juego?");
  // condicion -> confirma === false 

  if(!confirma) {
    return;
  }

  // 1. recibir el id del juego a borrar.
  // 2. Buscar en el array de juegos la posición del juego con ese id.
  // 3. Borrar el juego del array de juegos haciendo un splice
  const indice = games.findIndex((elemento) => {
    // Si es el elemnto que busco debería coindidir elemento.id con el idenficador
    // Para determinar que es el elemento que busco, devuelvo true, sino devuelvo false    
    if(elemento.id === idenficador ) {

      return true
    }
    return false

  })

  // El método splice recibe dos parámetros: el índice del elemento a borrar y la cantidad de elementos a borrar a partir de este indice
  games.splice(indice, 1);

  pintarJuegos(games);
}

// Una vez que se cargó la página, se pintan los juegos en la tabla
pintarJuegos(games);





