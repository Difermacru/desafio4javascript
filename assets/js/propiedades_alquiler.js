import { dataAlquiler } from "./dataAlquiler.js";

//se inserta la card en el contenedor de index.html
let contenedor_alquiler = document.querySelector("#container_alquiler");

//creacion del template y recorre el arreglo dataAlquiler, y slice(0,3) solo muestra los datos del indice 0 al 3
for (let propiedad of dataAlquiler.slice(0,3)) {

    const fumar = propiedad.smoke ?{clase: "text-success", icono: "fas fa-smoking", texto: "Permitido fumar"}
                                  :{ clase: "text-danger", icono: "fas fa-smoking-ban", texto: "No se permite fumar" };
    
    const mascotas = propiedad.pets
        ? { clase: "text-success", icono: "fas fa-paw", texto: "Mascotas permitidas" }
        : { clase: "text-danger", icono: "fas fa-ban", texto: "No se permiten mascotas" };

  let card = `
        <div class="col-md-4 mb-4">
            <div class="card">
                <img
                    src="${propiedad.src}"
                    class="card-img-top"
                    alt="Imagen del departamento"
                />
                <div class="card-body">
                    <h5 class="card-title">${propiedad.nombre}</h5>
                    <p class="card-text">${propiedad.descripcion}</p>
                    <p>
                        <i class="fas fa-map-marker-alt">${propiedad.ubicacion}</i>
                    </p>
                    <p>
                        <i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
                        <i class="fas fa-bath"></i>${propiedad.baños} Baños
                    </p>
                    <p><i class="fas fa-dollar-sign"></i>${propiedad.costo}</p>
                    
                     <p class="${fumar.clase}">
                        <i class="${fumar.icono}">${fumar.texto}</i> 
                    </p>

                    <p class="${mascotas.clase}">
                        <i class="${mascotas.icono}">${mascotas.texto}</i> 
                    </p>
                </div>
            </div>
        </div>
    `;

  contenedor_alquiler.innerHTML += card;
}
