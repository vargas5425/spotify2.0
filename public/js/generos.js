const generosRow = document.getElementById('generosRow');
const modalGenero = new bootstrap.Modal(document.getElementById('modalGenero'));
const formGenero = document.getElementById('formGenero');

async function fetchGeneros(q) {
  const res = await fetch('/api/generos');
  const list = await res.json();
  renderGeneros(list, q);
}

function renderGeneros(list, q) {
  generosRow.innerHTML = '';
  const query = q || new URLSearchParams(location.search).get('q');
  const filtered = query ? list.filter(g => g.nombre.toLowerCase().includes(query.toLowerCase())) : list;
  filtered.forEach(g => {
    const div = document.createElement('div');
    div.className = 'col-md-3';
    div.innerHTML = `
      <div class="card h-100 text-dark">
        <img src="${g.imagen || 'https://via.placeholder.com/300x150'}" class="card-img-top" style="height:150px; object-fit:cover">
        <div class="card-body">
          <h5 class="card-title">${g.nombre}</h5>
          <div class="d-flex flex-wrap gap-2">
            <button class="btn btn-sm btn-primary btn-edit" data-id="${g.id}">Editar</button>
            <button class="btn btn-sm btn-danger btn-delete" data-id="${g.id}">Eliminar</button>
            <a class="btn btn-sm btn-success" href="/artistas.html?generoId=${g.id}">Ver artistas</a>
          </div>
        </div>
      </div>
    `;
    generosRow.appendChild(div);
  });

  document.querySelectorAll('.btn-delete').forEach(b => b.onclick = async () => {
    if (!confirm('Eliminar género?')) return;
    const id = b.dataset.id;
    await fetch(`/api/generos/${id}`, { method: 'DELETE' });
    await fetchGeneros();
  });
  document.querySelectorAll('.btn-edit').forEach(b => b.onclick = async () => {
    const id = b.dataset.id;
    const res = await fetch(`/api/generos/${id}`); const g = await res.json();
    document.getElementById('generoId').value = g.id;
    document.getElementById('generoNombre').value = g.nombre;
    document.getElementById('modalGeneroTitle').textContent = 'Editar género';
    modalGenero.show();
  });
}

document.getElementById('btnAddGenero')?.addEventListener('click', () => {
  document.getElementById('generoId').value = '';
  document.getElementById('generoNombre').value = '';
  document.getElementById('modalGeneroTitle').textContent = 'Nuevo género';
  modalGenero.show();
});

formGenero.addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('generoId').value;
  const formData = new FormData();
  formData.append('nombre', document.getElementById('generoNombre').value);
  const file = document.getElementById('generoImagen').files[0];
  if (file) formData.append('imagen', file);

  if (id) {
    const res = await fetch(`/api/generos/${id}`, { method: 'PUT', body: formData });
    if (!res.ok) alert('Error al editar');
  } else {
    const res = await fetch('/api/generos', { method: 'POST', body: formData });
    if (!res.ok) alert('Error al crear');
  }
  modalGenero.hide();
  await fetchGeneros();
});

fetchGeneros(new URLSearchParams(location.search).get('q'));
