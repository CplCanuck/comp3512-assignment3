import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url'
import * as paintingRouter from './scripts/painting-router.mjs';
import * as artistRouter from './scripts/artist-router.mjs';
import * as galleryRouter from './scripts/gallery-router.mjs';

// create an express app
const app = express();

// Credit: https://github.com/vercel/examples/blob/main/solutions/express/src/index.ts
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Use express to listen to port
let port = process.env.PORT || 8080;
const test = process.env.CONFIGTEST || "False";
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
        <h1>Assignment 3: APIs</h1>
        <p>Config Load: ${test}</p>
        <p>Routes:</p>
        <ul>
            <li>/</li>
        </ul>
      </body>
    </html>
  `)
})


// Hook up Route Handlers
paintingRouter.handleAllPaintings(app);

artistRouter.handleAllArtists(app);
artistRouter.handleSingleId(app);
artistRouter.handleNationalitySearch(app);
artistRouter.handleLastnameSearch(app);

galleryRouter.handleAllGalleries(app);



// Export
export default app