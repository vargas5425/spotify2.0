const cancionesRow = document.getElementById('cancionesRow');
const modalCancion = new bootstrap.Modal(document.getElementById('modalCancion'));
const formCancion = document.getElementById('formCancion');


async function fetchCanciones() {
  const params = new URLSearchParams(location.search);
  const albumId = params.get('albumId');
  const id = params.get('id'); 

  let url = '/api/canciones';
  if (id) url += `/${id}`;          // si hay id, trae solo esa canción
  else if (albumId) url += `?albumId=${albumId}`; 

  const res = await fetch(url);
  const data = await res.json();

  if (id) renderCanciones([data]);
  else renderCanciones(data);     
}

// Cargar lista de álbumes en el select del modal
async function loadAlbumSelect() {
  const res = await fetch('/api/albumes'); const albumes = await res.json();
  document.getElementById('cancionAlbum').innerHTML = albumes.map(a=>`<option value="${a.id}">${a.nombre}</option>`).join('');
}
// lista   de canciones
function renderCanciones(list) {
  cancionesRow.innerHTML = '';
  list.forEach(c => {
    const item = document.createElement('div'); item.className='list-group-item bg-light text-dark d-flex justify-content-between align-items-center';
    item.innerHTML = `
      <div>
        <h5>${c.nombre}</h5>
        <p class="mb-1">${c.Album ? c.Album.nombre : ''}</p>
        <audio controls src="${c.archivo || ''}"></audio>
      </div>
      <div class="btn-group-vertical">
        <button class="btn btn-sm btn-primary btn-edit" data-id="${c.id}">Editar</button>
        <button class="btn btn-sm btn-danger btn-delete" data-id="${c.id}">Eliminar</button>
      </div>
    `;
    cancionesRow.appendChild(item);
  });

  document.querySelectorAll('.btn-delete').forEach(b => b.onclick = async () => {
    if (!confirm('Eliminar canción?')) return;
    await fetch(`/api/canciones/${b.dataset.id}`, { method: 'DELETE' });
    await fetchCanciones();
  });

  document.querySelectorAll('.btn-edit').forEach(b => b.onclick = async () => {
    const res = await fetch(`/api/canciones/${b.dataset.id}`); const c = await res.json();
    document.getElementById('cancionId').value = c.id;
    document.getElementById('cancionNombre').value = c.nombre;
    await loadAlbumSelect();
    setTimeout(()=> document.getElementById('cancionAlbum').value = c.AlbumId || '', 50);
    modalCancion.show();
  });
}

document.getElementById('btnAddCancion')?.addEventListener('click', async () => {
  document.getElementById('cancionId').value = '';
  document.getElementById('cancionNombre').value = '';
  await loadAlbumSelect();
  modalCancion.show();
});

formCancion.addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('cancionId').value;
  const fd = new FormData();
  fd.append('nombre', document.getElementById('cancionNombre').value);
  fd.append('albumId', document.getElementById('cancionAlbum').value);
  const file = document.getElementById('cancionArchivo').files[0];
  if (file) fd.append('archivo', file);
  const artistas = document.getElementById('cancionArtistas').value;
  if (artistas) fd.append('artistas', artistas);
  if (id) await fetch(`/api/canciones/${id}`, { method: 'PUT', body: fd });
  else await fetch('/api/canciones', { method: 'POST', body: fd });
  modalCancion.hide();
  await fetchCanciones();
});

fetchCanciones();
