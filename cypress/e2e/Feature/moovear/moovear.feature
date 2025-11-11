Feature: prueba Moovear web
    Scenario: validar la página de crear traslados en Moovear
        Given que un usuario ingresa a la pagina de Moovear QA
        When el usuario hace click en seccion de creacion de traslados
        Then el usuario puede abrir el formukario para crear un nuevo traslado
        Then el usuario completa el formulario
        Then el usuario avanza al paso de agregar paradas y continua
        Then el usuario selecciona la tarifa y continua