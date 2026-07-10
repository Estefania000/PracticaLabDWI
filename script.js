// Funcion para mostrar/ocultar vistas
function mostrar(vistaId) {
    document.querySelectorAll('.vista').forEach(function(v) {
        v.style.display = 'none';
    });
    document.getElementById(vistaId).style.display = 'block';
}

// Parte Ejercicio 1: Calculadora de edad
document.getElementById('formEdad').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var dia = parseInt(document.getElementById('dia').value);
    var mes = parseInt(document.getElementById('mes').value);
    var anio = parseInt(document.getElementById('anio').value);
    var resultado = document.getElementById('resultadoEdad');
    
    if (!dia || !mes || !anio) {
        resultado.innerHTML = 'Error: Ingresa todos los campos.';
        return;
    }
    
    if (dia < 1 || dia > 31 || mes < 1 || mes > 12) {
        resultado.innerHTML = 'Error: Fecha invalida.';
        return;
    }
    
    var diasPorMes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) {
        diasPorMes[1] = 29;
    }
    
    if (dia > diasPorMes[mes - 1]) {
        resultado.innerHTML = 'Error: El mes no tiene ese dia.';
        return;
    }
    
    var fechaNac = new Date(anio, mes - 1, dia);
    var hoy = new Date();
    
    if (fechaNac > hoy) {
        resultado.innerHTML = 'Error: La fecha no puede ser futura.';
        return;
    }
    
    var edad = hoy.getFullYear() - fechaNac.getFullYear();
    var meses = hoy.getMonth() - fechaNac.getMonth();
    
    if (meses < 0) {
        edad = edad - 1;
        meses = meses + 12;
    }
    
    resultado.innerHTML = 'Tienes ' + edad + ' anos y ' + meses + ' meses.';
});

// Parte Ejercicio 2: Convertidor de temperaturas
var valorInput = document.getElementById('valorTemp');
var origenSelect = document.getElementById('origen');
var destinoSelect = document.getElementById('destino');
var btnConvertir = document.getElementById('btnConvertir');

function verificarCampos() {
    var valor = valorInput.value;
    var origen = origenSelect.value;
    var destino = destinoSelect.value;
    
    if (valor && origen && destino) {
        btnConvertir.disabled = false;
    } else {
        btnConvertir.disabled = true;
    }
}

valorInput.addEventListener('input', verificarCampos);
origenSelect.addEventListener('change', verificarCampos);
destinoSelect.addEventListener('change', verificarCampos);

document.getElementById('formTemp').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var valor = parseFloat(valorInput.value);
    var origen = origenSelect.value;
    var destino = destinoSelect.value;
    var resultado = document.getElementById('resultadoTemp');
    
    if (isNaN(valor)) {
        resultado.innerHTML = 'Error: Ingresa un numero valido.';
        return;
    }
    
    var celsius;
    if (origen === 'Celsius') {
        celsius = valor;
    } else if (origen === 'Fahrenheit') {
        celsius = (valor - 32) * 5 / 9;
    } else if (origen === 'Kelvin') {
        celsius = valor - 273.15;
    }
    
    var resultadoFinal;
    if (destino === 'Celsius') {
        resultadoFinal = celsius;
    } else if (destino === 'Fahrenheit') {
        resultadoFinal = (celsius * 9 / 5) + 32;
    } else if (destino === 'Kelvin') {
        resultadoFinal = celsius + 273.15;
    }
    
    resultado.innerHTML = valor + ' ' + origen + ' = ' + resultadoFinal.toFixed(2) + ' ' + destino;
});

// Parte Ejercicio 3: Gestor de tareas
var tareas = [];

function renderTasks() {
    var lista = document.getElementById('listaTareas');
    lista.innerHTML = '';
    
    var pendientes = [];
    var completadas = [];
    
    for (var i = 0; i < tareas.length; i++) {
        if (tareas[i].completada === false) {
            pendientes.push(tareas[i]);
        } else {
            completadas.push(tareas[i]);
        }
    }
    
    var ordenadas = pendientes.concat(completadas);
    
    if (ordenadas.length === 0) {
        lista.innerHTML = '<li>No hay tareas. Agrega una.</li>';
        return;
    }
    
    for (var j = 0; j < ordenadas.length; j++) {
        var tarea = ordenadas[j];
        var li = document.createElement('li');
        
        if (tarea.completada === true) {
            li.className = 'completada';
        }
        
        var texto = document.createElement('span');
        texto.textContent = tarea.descripcion;
        
        var botonCompletar = document.createElement('button');
        if (tarea.completada === true) {
            botonCompletar.textContent = 'Desmarcar';
        } else {
            botonCompletar.textContent = 'Completar';
        }
        
        botonCompletar.onclick = function(tareaActual) {
            return function() {
                tareaActual.completada = !tareaActual.completada;
                renderTasks();
            };
        }(tarea);
        
        var botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.onclick = function(tareaActual) {
            return function() {
                var indice = tareas.indexOf(tareaActual);
                tareas.splice(indice, 1);
                renderTasks();
            };
        }(tarea);
        
        li.appendChild(texto);
        li.appendChild(botonCompletar);
        li.appendChild(botonEliminar);
        
        lista.appendChild(li);
    }
}

document.getElementById('formTarea').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var input = document.getElementById('descTarea');
    var descripcion = input.value.trim();
    
    if (descripcion) {
        tareas.push({
            descripcion: descripcion,
            completada: false
        });
        
        input.value = '';
        renderTasks();
    }
});

// Inicializacion
mostrar('ejercicio1');
renderTasks();
console.log('PracticaLabDWI cargado correctamente');