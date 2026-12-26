const buscar = selector => document.querySelector(selector);
const lista = buscar('#lista');
const formulario = buscar('form');
const moneda = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
const formato = centavos => moneda.format(centavos / 100);
const porcentaje = (base, campo) => Math.round(base * Math.round(campo.value * 100) / 10000);

function calcular() {
  let subtotal = 0;
  for (const fila of lista.children) {
    const [cantidad, precio] = fila.querySelectorAll('input[type=number]');
    const importe = cantidad.value * Math.round(precio.value * 100);
    fila.querySelector('b').textContent = fila.querySelector(':invalid') ? '—' : formato(importe);
    subtotal += importe;
  }
  const neto = subtotal - porcentaje(subtotal, buscar('#descuento'));
  buscar('#subtotal').textContent = lista.querySelector(':invalid') ? '—' : formato(subtotal);
  buscar('output').textContent = formulario.matches(':invalid') ? '—' :
    formato(neto + porcentaje(neto, buscar('#iva')));
}

function agregar(nombre = '', unidades = 1, costo = 0) {
  const fila = buscar('template').content.firstElementChild.cloneNode(true);
  const [descripcion, cantidad, precio] = fila.querySelectorAll('input');
  descripcion.value = nombre;
  cantidad.value = unidades;
  precio.value = costo;
  fila.querySelector('button').onclick = () => {
    fila.remove();
    if (!lista.children.length) agregar();
    calcular();
  };
  lista.append(fila);
  if (!nombre) descripcion.focus();
  calcular();
}

function iniciar() {
  formulario.reset();
  lista.replaceChildren();
  const hoy = new Date();
  buscar('#fecha').value = new Date(hoy - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  agregar('Diseño de identidad', 1, 8500);
  agregar('Diseño de papelería', 2, 1250);
  agregar('Manual de marca', 1, 4000);
}

buscar('#agregar').onclick = () => agregar();
buscar('#reiniciar').onclick = () => {
  if (confirm('¿Descartar los cambios y restaurar el ejemplo?')) iniciar();
};
formulario.oninput = calcular;
formulario.onsubmit = evento => {
  evento.preventDefault();
  window.print();
};
iniciar();

window.onbeforeprint = () => {
  for (const campo of formulario.querySelectorAll('input')) {
    const texto = document.createElement('span');
    texto.textContent = campo.value;
    campo.after(texto);
  }
};
window.onafterprint = () => formulario.querySelectorAll('span').forEach(texto => texto.remove());
