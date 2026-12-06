import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url'
import * as router from './scripts/artist-router.mjs';

// create an express app
const app = express();

// Credit: https://github.com/vercel/examples/blob/main/solutions/express/src/index.ts
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Use express to listen to port
const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log("Server running at port: " + port);
});


// Root route
app.get('/', (req, res) => {
  res.type('html').send(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8"/>
        <title>Assignment 3: APIs</title>
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/api-data">API Data</a>
          <a href="/healthz">Health</a>
        </nav>
        <h1>Assignment 3: APIs</h1>
        <p>Routes:</p>
        <ul>
            <li>/</li>
        </ul>
      </body>
    </html>
  `)
})

// handle requests for static resources
app.use('/static', express.static(path.join(__dirname,'public')));


// Health check
// Credit: https://github.com/vercel/examples/blob/main/solutions/express/src/index.ts
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() })
})

// define the route handling
/* router.handleAllArtists(app);
router.handleSingleId(app);
router.handleNationalitySearch(app);
router.handleLastnameSearch(app); */

export default app