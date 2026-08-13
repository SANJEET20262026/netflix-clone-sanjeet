import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import { backdropSvg, posterSvg, stillSvg } from './art.js';
import { TITLES_BY_ID } from './catalog.js';
import { authRouter } from './routes/auth.js';
import { catalogRouter } from './routes/catalog.js';
import { libraryRouter } from './routes/library.js';
import { profilesRouter } from './routes/profiles.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/art/:kind/:id.svg', (req, res) => {
  const title = TITLES_BY_ID.get(req.params.id);
  if (!title) {
    res.status(404).end();
    return;
  }
  const renderers = { poster: posterSvg, backdrop: backdropSvg, still: stillSvg };
  const render = renderers[req.params.kind as keyof typeof renderers];
  if (!render) {
    res.status(404).end();
    return;
  }
  res.type('image/svg+xml').set('Cache-Control', 'public, max-age=86400').send(render(title));
});

app.use('/api/auth', authRouter);
app.use('/api/profiles', profilesRouter);
app.use('/api/catalog', catalogRouter);
app.use('/api', libraryRouter);

app.use('/media', express.static(path.resolve(here, '../media')));

const clientDist = path.resolve(here, '../../client/dist');
app.use(express.static(clientDist));
app.get(/^(?!\/api|\/media).*/, (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'), (error) => {
    if (error) res.status(404).json({ error: 'Not found' });
  });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
