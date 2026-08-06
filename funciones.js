const tareaInput = document.getElementById("tareaInput");
const agregarBtn = document.getElementById("agregarBtn");
const listaTareas = document.getElementById("listaTareas");



agregarBtn.addEventListener("click", function() {

  

    const textoTarea = tareaInput.value;



    if (textoTarea === "") {
        alert("Escribe una tarea");
        return;
    }



    const nuevaTarea = document.createElement("li");



    const texto = document.createElement("span");

    texto.textContent = textoTarea;



    const botones = document.createElement("div");

    botones.classList.add("botones");




    const editarBtn = document.createElement("button");

    editarBtn.textContent = "Editar";

    editarBtn.classList.add("editar");




    const eliminarBtn = document.createElement("button");

    eliminarBtn.textContent = "Eliminar";

    eliminarBtn.classList.add("eliminar");



    botones.appendChild(editarBtn);

    botones.appendChild(eliminarBtn);


    nuevaTarea.appendChild(texto);

    nuevaTarea.appendChild(botones);



    listaTareas.appendChild(nuevaTarea);


    tareaInput.value = "";



    eliminarBtn.addEventListener("click", function() {

        nuevaTarea.remove();

    });

    editarBtn.addEventListener("click", function() {

        const nuevoTexto = prompt(
            "Edita tu tarea:",
            texto.textContent
        );

        if (nuevoTexto !== null && nuevoTexto !== "") {

            texto.textContent = nuevoTexto;

        }

    });

});
