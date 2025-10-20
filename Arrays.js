//Los Arreglos en JavaScript son un tipo de objeto que permite almacenar múltiples valores en una sola variable.
//Se pueden crear arreglos utilizando corchetes [] y separando los elementos con comas.

alert('Bienvenido a la clase del cesde 2025');
 
let compañeros = ['Sebastian', 'Kevin',  'Jose', 'Javier', 'Dilan'];

alert('Total de compañeros en la clase: ' + compañeros.length);


compañeros.push('Sara'); 

recorrerLista(compañeros);

compañeros.shift();

recorrerLista(compañeros);



function recorrerLista(compañeros){
    for (let i = 0; i < compañeros.length; i++) {
    alert(`Compañero: ` + compañeros[i])
}
}

for(let compañero of compañeros){
    alert(compañero);
}