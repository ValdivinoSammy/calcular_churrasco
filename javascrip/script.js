




function calcular() {
    let a = document.getElementById("adulto").value;
    let b = document.getElementById("bebem").value;
    let c = document.getElementById("crianca").value;
    let d = document.getElementById("duracao").value;

    if (d <= 3) {
        var adulto = { "Carne": 300, "Toma": 1400, "Bebida": 300 };
        var crianca = { "Carne": 150, "Toma": 0, "Bebida": 150 };
    } else if (d <= 5) {
        var adulto = { "Carne": 400, "Toma": 1750, "Bebida": 500 };
        var crianca = { "Carne": 200, "Toma": 0, "Bebida": 250 };
    } else if (d <= 7) {
        var adulto = { "Carne": 600, "Toma": 2100, "Bebida": 700 };
        var crianca = { "Carne": 300, "Toma": 0, "Bebida": 350 };
    } else {
        var adulto = { "Carne": 800, "Toma": 2450, "Bebida": 800 };
        var crianca = { "Carne": 400, "Toma": 0, "Bebida": 400 };
    }

    let totalCarne = (a * adulto["Carne"]) + (c * crianca["Carne"]);
    let totalCerveja =  ((a - b )* adulto["Toma"]);
    let totalGarrafas = (a * adulto["Bebida"]) + (c * crianca["Bebida"]);

    totalCarne = (totalCarne /1000);
    totalCerveja = (totalCerveja / 350);
    totalGarrafas = Math.ceil ((totalGarrafas /2000));

    document.getElementById("resultado").innerHTML = '<h2>Recursos Necessário</h2>'
        + '<p>' + totalCarne + ' KG de Carne</p>'
        + '<p>' + totalCerveja + ' Latinhas de Cerveja (350ml)</p>'
        + '<p>' + totalGarrafas + ' Garrafas de 2L de Água/Refrigerante</p>'

}