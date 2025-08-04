function enviar() {
    event.preventDefault();
    Swal.fire({
        title: "Obrigado",
        text: "Dados enviados com sucesso!",
        icon: "success",
        background: "#de7c5a",        
        color: "#de7c5a",             
        confirmButtonColor: "#de7c5a", 
        customClass: {
            popup: "#280000"
        }
    });
}