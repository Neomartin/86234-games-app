export function formatearFecha(fecha) {

  const objetoFecha = new Date(fecha);
  const dia = objetoFecha.getDate()
 // # Solución 1
  // let diaMes = objetoFecha.getDate()  // 5 Me devuelve el día del mes

  // if(diaMes < 10) {
  //   diaMes = `0${diaMes}`
  // }
  // # Solución 2

  // const diaMes = dia < 10 ? `0${dia}` : dia

  // # Solución 3
                // 5 -> toString -> "5"
  const diaMes = dia.toString().padStart(2, "0") // Me devuelve 01-31

  let mes = objetoFecha.getMonth() + 1 // Me devuelve 0-11

  if(mes < 10) {
    mes = `0${mes}`
  }

  const year = objetoFecha.getFullYear() 

  const fechaTexto = `${diaMes}/${mes}/${year}`

  return fechaTexto
  // Formate esperado será: 10/1/2024

}

export function formatearFechaHora(fecha = "2024-01-05T15:45:00Z") {}

export function formatearHora(fecha = "2024-01-05T15:45:00Z") {}