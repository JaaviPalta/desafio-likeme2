import express from 'express';
import cors from 'cors';
import {
  obtenerPosts,
  agregarPost,
  modificarLike,
  eliminarPost
} from './consultas.js';

const app = express();

app.use(cors());
app.use(express.json());

app.listen(3000, () => {
  console.log("SERVIDOR ENCENDIDO");
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await obtenerPosts();
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).send(error.message);
  }
});

app.post("/posts", async (req, res) => {
  try {
    const { titulo, img, descripcion } = req.body;

    await agregarPost(titulo, img, descripcion);

    res.send("Post agregado con éxito");
  } catch (error) {
    console.error(error);
    res.status(500).send(error.message);
  }
});

app.put("/posts/like/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await modificarLike(id);

    res.send("Like agregado con éxito");
  } catch (error) {
    console.error(error);
    res.status(500).send(error.message);
  }
});

app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await eliminarPost(id);

    res.send("Post eliminado con éxito");
  } catch (error) {
    console.error(error);
    res.status(500).send(error.message);
  }
});