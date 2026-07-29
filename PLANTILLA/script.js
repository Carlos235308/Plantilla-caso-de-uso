function crearFilaPaso(n) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td class="paso-num">${n}</td>
    <td class="paso-desc"><textarea rows="1" placeholder="Descripción del paso ${n}"></textarea></td>
    <td class="paso-info"><textarea rows="1" placeholder="Información asociada"></textarea></td>
  `;
  return tr;
}

let contadorPasos = 0;

function agregarPaso() {
  contadorPasos++;
  document.getElementById('filas-pasos').appendChild(crearFilaPaso(contadorPasos));
}

function limpiarFormulario() {
  if (!confirm('¿Limpiar todos los campos?')) return;

  document.querySelectorAll('#hoja input[type="text"], #hoja textarea').forEach(el => el.value = '');
  document.querySelectorAll('#hoja select').forEach(el => el.selectedIndex = 0);
  document.querySelectorAll('#hoja input[type="checkbox"]').forEach(el => el.checked = false);

  document.getElementById('filas-pasos').innerHTML = '';
  contadorPasos = 0;
  for (let i = 0; i < 6; i++) agregarPaso();
}

document.addEventListener('DOMContentLoaded', () => {
  for (let i = 0; i < 6; i++) agregarPaso();

  document.getElementById('btn-agregar-paso').addEventListener('click', agregarPaso);
  document.getElementById('btn-imprimir').addEventListener('click', () => window.print());
  document.getElementById('btn-limpiar').addEventListener('click', limpiarFormulario);
});
