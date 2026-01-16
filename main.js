
//validar el formulario  con just validate


window.addEventListener("load", () => {

    const validation = new JustValidate("#form_contact")


    let isValidate = false;

    validation

        .addField("#nombre", [


            {
                rule: 'required',
                errorMessage: 'El nombre es obligatorio'

            },

            {

                rule: 'minLength',
                value: 3,
                errorMessage: 'El nombre es muy corto'

            },


            {
                rule: 'maxLength',
                value: 30,
                errorMessage: 'El nombre es muy largo'
            },




        ])


        .addField("#correo", [


            {
                rule: 'required',
                errorMessage: 'El Email  es obligatorio'
            },

            {

                rule: 'email',
                errorMessage: 'Digita un Correo valido'

            }




        ])




        .addField("#telefono", [
            {
                rule: 'required',
                errorMessage: 'El teléfono es obligatorio'
            },
            {
                rule: 'customRegexp',
                value: /^[0-9]{10}$/,
                errorMessage: 'Digita un número válido de 10 dígitos'
            }
        ])





        .addField("#comentarios", [



            {
                rule: 'required',
                errorMessage: 'los comentarios son obligatorios'

            },


            {

                rule: 'minLength',
                value: 20,
                errorMessage: 'El comentario es muy corto'

            },


            {
                rule: 'maxLength',
                value: 500,
                errorMessage: 'El comentario es muy largo'
            },




        ])




///forzar el formulario para enviarlo desde forsubmit

    .onSuccess((event) => {
    // event.target es el formulario validado
    alert("Mensaje enviado correctamente");
    event.target.submit();  // fuerza el envío del formulario
  });








})


