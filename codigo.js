const $preciosMensual = document.querySelectorAll(".precio-mensual");
const $preciosAnual = document.querySelectorAll(".precio-anual")
const $checkbox = document.getElementById("checkbox");

$checkbox.addEventListener("change", () => {
    if($checkbox.checked){
        $preciosMensual.forEach(precio =>{
            precio.style.display = "block";
        });
        
        $preciosAnual.forEach(precio =>{
            precio.style.display = "none";
        })
    } else {
        $preciosMensual.forEach(precio =>{
            precio.style.display = "none";
        });
        
        $preciosAnual.forEach(precio =>{
            precio.style.display = "block";
        })
    }
})