// Importar la función de formateo de fecha desde el archivo format-date.js
import { formatearFecha } from "./format-date.js"; 

// Pintar todos los juegos en la tabla de Games
// Se ejecuta cuando se carga la página
// Al clickear el botón de eliminar, se elimina el juego de la tabla y del array de juegos
// Al clickear el botón de editar, el formulario se llena con los datos del juego y se puede editar y guardar los cambios
//    .b Cambiar el botón de guardar por uno de actualizar y cambiar el título del formulario a "Editar juego"
// Tomar los datos que carga el usuario en el formulario y crear un nuevo juego, agregándolo al array de juegos y pintándolo en la tabla

// !NO OBTENEMOS LOS PRODUCTOS DEL LOCAL STORAGE
const API_URL = "https://694332dc69b12460f313f671.mockapi.io"

let games = [];


 
// localStorage.setItem("games", JSON.stringify(games));

// const games = JSON.parse(localStorage.getItem("games")) || [];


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



async function obtenerJuegos() {

  try{

    const respuesta = await axios.get(`${API_URL}/games`);


    games = respuesta.data; // Juegos obtenidos desde mi server

    console.log("Respuesta axios", respuesta)

    console.log("Juegos obtenidos desde mockapi",  games)

    pintarJuegos(games);

  }
  catch(error) {
    Swal.fire("Error", "No se pudieron obtener los juegos", "error")
  }

}

obtenerJuegos()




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
gamesFormHTML.addEventListener("submit", async(event) => {

  try {
    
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
      // games.push(juegoNuevo);

      // localStorage.setItem("games", JSON.stringify(games));
      const respuesta = await axios.post(`${API_URL}/games`, juegoNuevo)

      console.log(respuesta);

      Swal.fire("Juego Agregado!", "El juego fue añadido de forma exitosa", "success")


      // Obtenemos los juegos nuevamente desde el servidor para que se vea reflejado el nuevo juego en la tabla
      obtenerJuegos()

      gamesFormHTML.reset(); // Limpio el formulario

      el.name.focus(); // Pongo el foco en el primer input del formulario

  } catch (error) {

    console.log(error)

    Swal.fire("Error", "Hubo un error al guardar el juego", "error")

  }



  

})



function pintarJuegos(listaJuegos = games) {

  // 1. Limpiar el contenido del body de la tabla de juegos
  gamesTableBodyHTML.innerHTML = "";

  // 2. Recorrer el array de juegos y por cada juego, crear una fila de la tabla con los datos del juego
  listaJuegos.forEach((juego) => {

    const TR = document.createElement("tr");
    const TD_IMG = document.createElement("td"); // <td></td>

    TD_IMG.classList.add("image-cell"); // <td class="image-cell"></td>
    IMG = document.createElement("img"); // <img>
    IMG.classList.add("game-image"); // <img class="game-image">
    IMG.src = juego.image; // <img class="game-image" src="...">
    IMG.alt = juego.name;

    TD_IMG.appendChild(IMG); // <td class="image-cell"><img class="game-image" src="..." alt="..."></td>

    TR.appendChild(TD_IMG); // <tr><td class="image-cell"><img class="game-image" src="..." alt="..."></td></tr>


    // TR.style.borderStyle = "red"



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
          
          
          <button data-delete-id="${juego.id}" class="btn btn-sm btn-danger" data-bs-toggle="tooltip" data-bs-placement="top"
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


  const deleteButtonsHTML = document.querySelectorAll("[data-delete-id]");

  deleteButtonsHTML.forEach(boton => {

    boton.addEventListener("click", (evento) => {

      // get button data-delete-id attribute value 
      const id = evento.currentTarget.dataset.deleteId;

      borrarJuego(id)
    })

  })
  
}





// #Borrar juego
async function borrarJuego(idenficador) {

  const confirma = confirm("Realmente desea borrar el juego?");
  // condicion -> confirma === false 

  if(!confirma) {
    return;
  }
  try {
    
    await axios.delete(`${API_URL}/games/${idenficador}`);

    obtenerJuegos()

    Swal.fire({
      icon: 'success',
      title: 'Juego eliminado',
      text: 'El juego fue eliminado de forma exitosa',
      timer: 1500,
      position: "top-end",
      theme: "dark",
      toast: true,
    })

  } catch (error) {
    

  }


  // // 1. recibir el id del juego a borrar.
  // // 2. Buscar en el array de juegos la posición del juego con ese id.
  // // 3. Borrar el juego del array de juegos haciendo un splice
  // const indice = games.findIndex((elemento) => {
  //   // Si es el elemnto que busco debería coindidir elemento.id con el idenficador
  //   // Para determinar que es el elemento que busco, devuelvo true, sino devuelvo false    
  //   if(elemento.id === idenficador ) {

  //     return true
  //   }
  //   return false

  // })

  // // El método splice recibe dos parámetros: el índice del elemento a borrar y la cantidad de elementos a borrar a partir de este indice
  // games.splice(indice, 1);

  // pintarJuegos(games);
}






// Una vez que se cargó la página, se pintan los juegos en la tabla
pintarJuegos(games);





