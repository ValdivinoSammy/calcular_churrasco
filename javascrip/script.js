




function calcular() {
    let a = document.getElementById("adulto").value;
    let c = document.getElementById("crianca").value;
    let d = document.getElementById("duracao").value;

    if (d <= 3) {
        var adulto = { "Carne": 0.3, "Toma": 4, "Bebida": 0.4 };
        var crianca = { "Carne": 0.2, "Toma": 0, "Bebida": 0.2 };
    } else if (d <= 5) {
        var adulto = { "Carne": 0.4, "Toma": 5, "Bebida": 0.8 };
        var crianca = { "Carne": 0.2, "Toma": 0, "Bebida": 0.4 };
    } else if (d < 8) {
        var adulto = { "Carne": 0.6, "Toma": 6, "Bebida": 1 };
        var crianca = { "Carne": 0.3, "Toma": 0, "Bebida": 0.5 };
    } else {
        var adulto = { "Carne": 0.8, "Toma": 7, "Bebida": 1.2 };
        var crianca = { "Carne": 0.4, "Toma": 0, "Bebida": 0.6 };
    }

    let totalCarne = (a * adulto["Carne"]) + (c * crianca["Carne"]);
    totalCarne = Math.round(totalCarne * 10) / 10;
    let totalCerveja = (a * adulto["Toma"]) + (c * crianca["Toma"]);
    let totalPets = Math.round((a * adulto["Bebida"]) + (c * crianca["Bebida"]));

    document.getElementById("resultado").innerHTML = '<h2>Recursos Necessário</h2>'
        + '<p>' + totalCarne + ' Kg de Carne</p>'
        + '<p>' + totalCerveja + ' Latas de Cerveja</p>'
        + '<p>' + totalPets + ' Pets 2L de Bebida</p>'

}