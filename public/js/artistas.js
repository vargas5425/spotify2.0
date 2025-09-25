const artistasRow = document.getElementById('artistasRow');
const modalArtista = new bootstrap.Modal(document.getElementById('modalArtista'));
const formArtista = document.getElementById('formArtista');

// Cargar géneros en un select
async function loadGenerosSelect(selectEl) {
  const res = await fetch('/api/generos');
  const gens = await res.json();
  selectEl.innerHTML = gens.map(g => `<option value="${g.id}">${g.nombre}</option>`).join('');
}
// Cargar artistas (todos, por género o uno solo)
async function fetchArtistas() {
  const urlParams = new URLSearchParams(location.search);
  const artistaId = urlParams.get('id'); // <-- detecta id
  const generoId = urlParams.get('generoId');

  let apiUrl = '/api/artistas';
  if (artistaId) apiUrl += `/${artistaId}`;
  else if (generoId) apiUrl += `?generoId=${generoId}`;

  const res = await fetch(apiUrl);
  const list = await res.json();

  // Si vino un solo artista, lo ponemos en un array para renderizar igual
  renderArtistas(Array.isArray(list) ? list : [list]);
}

// Renderizar artistas en cards
function renderArtistas(list) {
  artistasRow.innerHTML = '';
  list.forEach(a => {
    const div = document.createElement('div');
    div.className = 'col-md-3';
    div.innerHTML = `
      <div class="card h-100 text-dark">
        <img src="${a.imagen || 'https://via.placeholder.com/300x150'}" class="card-img-top" style="height:150px; object-fit:cover">
        <div class="card-body">
          <h5 class="card-title">${a.nombre}</h5>
          <div class="d-flex flex-wrap gap-2">
            <button class="btn btn-sm btn-primary btn-edit" data-id="${a.id}">Editar</button>
            <button class="btn btn-sm btn-danger btn-delete" data-id="${a.id}">Eliminar</button>
            <a class="btn btn-sm btn-success" href="/albumes.html?artistaId=${a.id}">Ver álbumes</a>
          </div>
        </div>
      </div>
    `;
    artistasRow.appendChild(div);
  });

  // Botones de eliminar
  document.querySelectorAll('.btn-delete').forEach(b => b.onclick = async () => {
    if (!confirm('Eliminar artista?')) return;
    await fetch(`/api/artistas/${b.dataset.id}`, { method: 'DELETE' });
    await fetchArtistas();
  });

  // Botones de editar
  document.querySelectorAll('.btn-edit').forEach(b => b.onclick = async () => {
    const id = b.dataset.id;
    const res = await fetch(`/api/artistas/${id}`);
    const a = await res.json();
    document.getElementById('artistaId').value = a.id;
    document.getElementById('artistaNombre').value = a.nombre;
    await loadGenerosSelect(document.getElementById('artistaGeneros'));
    // Seleccionar géneros actuales
    setTimeout(() => {
      const sel = document.getElementById('artistaGeneros');
      if (a.Generos) {
        Array.from(sel.options).forEach(opt => {
          opt.selected = a.Generos.some(g => g.id == opt.value);
        });
      }
    }, 50);
    modalArtista.show();
  });
}

// Botón agregar artista
document.getElementById('btnAddArtista')?.addEventListener('click', async () => {
  document.getElementById('artistaId').value = '';
  document.getElementById('artistaNombre').value = '';
  await loadGenerosSelect(document.getElementById('artistaGeneros'));
  modalArtista.show();
});

// Guardar artista (crear/editar)
formArtista.addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('artistaId').value;
  const fd = new FormData();
  fd.append('nombre', document.getElementById('artistaNombre').value);
  const sel = document.getElementById('artistaGeneros');
  const selected = Array.from(sel.selectedOptions).map(o => o.value);
  selected.forEach(v => fd.append('generos[]', v));
  const file = document.getElementById('artistaImagen').files[0];
  if (file) fd.append('imagen', file);
  if (id) await fetch(`/api/artistas/${id}`, { method: 'PUT', body: fd });
  else await fetch('/api/artistas', { method: 'POST', body: fd });
  modalArtista.hide();
  await fetchArtistas();
});

fetchArtistas();

