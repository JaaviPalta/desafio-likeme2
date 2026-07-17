import pkg from 'pg';

const { Pool } = pkg;

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',
  password: 'sql',
  database: 'likeme',
  allowExitOnIdle: true
});

const obtenerPosts = async () => {
  const { rows } = await pool.query("SELECT * FROM posts");
  return rows;
};

const agregarPost = async (titulo, img, descripcion) => {
  const consulta =
    "INSERT INTO posts VALUES (DEFAULT, $1, $2, $3, 0)";
  const values = [titulo, img, descripcion];

  await pool.query(consulta, values);
};

const modificarLike = async (id) => {
  const consulta =
    "UPDATE posts SET likes = likes + 1 WHERE id = $1";

  await pool.query(consulta, [id]);
};

const eliminarPost = async (id) => {
  const consulta =
    "DELETE FROM posts WHERE id = $1";

  await pool.query(consulta, [id]);
};

export { obtenerPosts, agregarPost, modificarLike, eliminarPost };