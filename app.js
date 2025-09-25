const express = require('express');
const path = require('path');
const sequelize = require('./config/db');
const Genero = require('./models/genero');
const Artista = require('./models/artista');
const Album = require('./models/album');
const Cancion = require('./models/cancion');
const ArtistaGenero = require('./models/artista_genero');
const routes = require('./routes');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Relaciones

// Artista <-> Genero (muchos a muchos)
Artista.belongsToMany(Genero, { through: ArtistaGenero, as: 'generos', foreignKey: 'ArtistaId' });
Genero.belongsToMany(Artista, { through: ArtistaGenero, as: 'artistas', foreignKey: 'GeneroId' });

// Album -> Artista (muchos a uno)
Album.belongsTo(Artista, { foreignKey: 'ArtistaId', as: 'artista' });
Artista.hasMany(Album, { foreignKey: 'ArtistaId', as: 'albums' });

// Cancion -> Album (muchos a uno)
Cancion.belongsTo(Album, { foreignKey: 'AlbumId', as: 'album' });
Album.hasMany(Cancion, { foreignKey: 'AlbumId', as: 'canciones' });

//Cancion <-> Artista (muchos a muchos)
 Cancion.belongsToMany(Artista, { through: 'CancionArtistas', as: 'artistas', foreignKey: 'CancionId' });
 Artista.belongsToMany(Cancion, { through: 'CancionArtistas', as: 'canciones', foreignKey: 'ArtistaId' });

app.use('/api', routes);

// Carpeta publica
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/', express.static(path.join(__dirname, 'public')));


// Sync y start
(async () => {
    //await sequelize.sync({ force: true }); 
  await sequelize.sync(); 
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server en http://localhost:${port}`));
})();
