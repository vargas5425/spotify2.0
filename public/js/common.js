(async () => {
  // Cargar navbar
  const nav = await (await fetch('/navbar.html')).text();
  document.getElementById('nav-placeholder').innerHTML = nav;

  // --- Búsqueda desde el navbar (submit normal) ---
  const form = document.getElementById('navbarSearchForm');
  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const q = document.getElementById('navbarSearchInput').value;
    window.location.href = `/index.html?q=${encodeURIComponent(q)}`;
  });

  document.getElementById('openSearch')?.addEventListener('click', () => {
    const q = prompt('Buscar por artista/album/canción:');
    if (q) window.location.href = `/index.html?q=${encodeURIComponent(q)}`;
  });

  // --- Autocomplete búsqueda ---
  const input = document.getElementById('navbarSearchInput');
  const resultsContainer = document.getElementById('navbarSearchResults');

  if (input && resultsContainer) {
    let timeoutId;

    input.addEventListener('input', () => {
      clearTimeout(timeoutId);
      const q = input.value.trim();

      if (!q) {
        resultsContainer.innerHTML = '';
        return;
      }

      timeoutId = setTimeout(async () => {
        try {
          const res = await fetch(`/api/busqueda?q=${encodeURIComponent(q)}`);
          const data = await res.json();

          resultsContainer.innerHTML = '';

          const crearItem = (tipo, obj) => {
            const a = document.createElement('a');
            a.href = '#';
            a.className = 'list-group-item list-group-item-action';
            a.textContent = `${obj.nombre} (${tipo})`;
            a.addEventListener('click', e => {
              e.preventDefault();
              resultsContainer.innerHTML = '';
              if (tipo === 'Artista') window.location.href = `/artistas.html?id=${obj.id}`;
              if (tipo === 'Álbum') window.location.href = `/albumes.html?id=${obj.id}`;
              if (tipo === 'Canción') window.location.href = `/canciones.html?id=${obj.id}`;
            });
            return a;
          };

          [
            ...data.artistas.map(a => crearItem('Artista', a)),
            ...data.albumes.map(a => crearItem('Álbum', a)),
            ...data.canciones.map(c => crearItem('Canción', c))
          ].forEach(item => resultsContainer.appendChild(item));

        } catch (err) {
          console.error('Error en búsqueda:', err);
        }
      }, 300); 
    });

    // Cerrar dropdown al hacer click fuera
    document.addEventListener('click', e => {
      if (!input.contains(e.target) && !resultsContainer.contains(e.target)) {
        resultsContainer.innerHTML = '';
      }
    });
  }
})();

