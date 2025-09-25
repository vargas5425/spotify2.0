const albumesRow = document.getElementById('albumesRow');
const modalAlbum = new bootstrap.Modal(document.getElementById('modalAlbum'));
const formAlbum = document.getElementById('formAlbum');

async function fetchAlbumes() {
  const urlParams = new URLSearchParams(location.search);
  const artistaId = urlParams.get('artistaId');
  const albumId = urlParams.get('id'); // <-- detecta si viene albumId

  let list = [];

  if (albumId) {
    // Fetch solo el álbum seleccionado
    const res = await fetch(`/api/albumes/${albumId}`);
    const al = await res.json();
    list = [al]; 
  } else {
    // Fetch todos o filtrados por artista
    const res = await fetch(`/api/albumes${artistaId ? '?artistaId=' + artistaId : ''}`);
    list = await res.json();
  }

  renderAlbumes(list);
}

//llena select
async function loadArtistasSelect() {
  const res = await fetch('/api/artistas'); const artistas = await res.json();
  document.getElementById('albumArtista').innerHTML = artistas.map(a=>`<option value="${a.id}">${a.nombre}</option>`).join('');
}
//crea cards
function renderAlbumes(list) {
  albumesRow.innerHTML = '';
  list.forEach(al => {
    const div = document.createElement('div'); div.className='col-md-3';
    div.innerHTML = `
      <div class="card h-100 text-dark">
        <img src="${al.imagen||'https://via.placeholder.com/300x150'}" class="card-img-top" style="height:150px; object-fit:cover">
        <div class="card-body">
          <h5 class="card-title">${al.nombre}</h5>
          <p>${al.Artista ? al.Artista.nombre : ''}</p>
          <div class="d-flex flex-wrap gap-2">
            <button class="btn btn-sm btn-primary btn-edit" data-id="${al.id}">Editar</button>
            <button class="btn btn-sm btn-danger btn-delete" data-id="${al.id}">Eliminar</button>
            <a class="btn btn-sm btn-success" href="/canciones.html?albumId=${al.id}">Ver canciones</a>
          </div>
        </div>
      </div>
    `;
    albumesRow.appendChild(div);
  });
//eliminar
  document.querySelectorAll('.btn-delete').forEach(b => b.onclick = async ()=>{
    if (!confirm('Eliminar album y sus canciones?')) return;
    await fetch(`/api/albumes/${b.dataset.id}`, { method: 'DELETE' });
    await fetchAlbumes();
  });
//editar
  document.querySelectorAll('.btn-edit').forEach(b => b.onclick = async ()=>{
    const res = await fetch(`/api/albumes/${b.dataset.id}`); const al = await res.json();
    document.getElementById('albumId').value = al.id;
    document.getElementById('albumNombre').value = al.nombre;
    await loadArtistasSelect();
    setTimeout(()=> {
      document.getElementById('albumArtista').value = al.ArtistaId || '';
    }, 50);
    modalAlbum.show();
  });
}
//nuevo
document.getElementById('btnAddAlbum')?.addEventListener('click', async ()=>{
  document.getElementById('albumId').value = '';
  document.getElementById('albumNombre').value = '';
  await loadArtistasSelect();
  modalAlbum.show();
});
//guardar
formAlbum.addEventListener('submit', async e=>{
  e.preventDefault();
  const id = document.getElementById('albumId').value;
  const fd = new FormData();
  fd.append('nombre', document.getElementById('albumNombre').value);
  fd.append('artistaId', document.getElementById('albumArtista').value);
  const file = document.getElementById('albumImagen').files[0];
  if (file) fd.append('imagen', file);
  if (id) await fetch(`/api/albumes/${id}`, { method: 'PUT', body: fd });
  else await fetch('/api/albumes', { method: 'POST', body: fd });
  modalAlbum.hide();
  await fetchAlbumes();
});

fetchAlbumes();
