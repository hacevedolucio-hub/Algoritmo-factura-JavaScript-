function mostrar(){
    const rs = document.getElementById("rs").value
    const nfac = document.getElementById("nfac").value
    const fecha = document.getElementById("fecha").value
    const id = document.getElementById("ide").value
    const nom = document.getElementById("nom").value
    const dir = document.getElementById("dir").value
    const tel = document.getElementById("tel").value
    const vu = Number(document.getElementById("vu").value)
    const cant = Number(document.getElementById("cant").value)
    const p = document.getElementById("p").value
    const subtotal = vu * cant
    const iva = subtotal * 0.19
    const total = subtotal + iva 

    alert("Razon social: " + rs +
        "\n # factura: " + nfac + " fecha: " + fecha + 
        "\n **********************************************" +
        "\n ************ DATOS DEL CLIENTE ***************" +
        "\n **********************************************" +   
        "\n identificacion: " + id + 
        "\n cliente: " + nom +
        "\n dirección: " + dir +
        "\n telefono: " + tel + 
        "\n **********************************************" +
        "\n ************ DATOS DEL PRODUCTO***************" +
        "\n **********************************************" +  
        "\n producto:" + p + 
        "\n cantidad: " + Number(cant) + 
        "\n valor unitario:  " + Number(vu) +
        "\n iva:  " + Number(iva) + 
        "\n subtotal:   " + Number(subtotal) +
        "\n **********************************************" +
        "\n total: " + Number(total) +
        "\n **********************************************")
}

