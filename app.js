const entradaarchivo = document.getElementById("entradaarchivo");
const btnsubir = document.getElementById("btnsubir");
const texto = document.getElementById("estado");
const vista = document.getElementById("vista");

btnsubir.addEventListener("click", function () {

    const archivo = entradaarchivo.files[0];

    if (!archivo) {
        texto.textContent = "Selecciona una imagen primero.";
        return;
    }

    if (!archivo.type.startsWith("image/")) {
        texto.textContent = "El archivo debe ser una imagen.";
        return;
    }

    btnsubir.disabled = true;
    texto.textContent = "Subiendo...";

    const formData = new FormData();
    formData.append("file", archivo);
    formData.append("upload_preset", "unsigned_prueba"); 

    fetch("https://api.cloudinary.com/v1_1/domsmicft/image/upload", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        vista.src = data.secure_url;
        texto.textContent = "Imagen subida correctamente.";
        btnsubir.disabled = false;
    })
    .catch(error => {
        texto.textContent = "Error al subir.";
        btnsubir.disabled = false;
    });

});
