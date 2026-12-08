import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import * as paintingRouter from './scripts/painting-router.mjs';
import * as artistRouter from './scripts/artist-router.mjs';
import * as galleryRouter from './scripts/gallery-router.mjs';

// create an express app
const app = express();

// Credit: https://github.com/vercel/examples/blob/main/solutions/express/src/index.ts
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
            <li>/api/paintings</li>
            <li>/api/paintings/:id</li>
            <li>/api/paintings/gallery/:id</li>
            <li>/api/paintings/artist/:id</li>
            <li>/api/paintings/year/:min/:max</li>
            <li>/api/paintings/title/:text</li>
            <li>/api/artists</li>
            <li>/api/artists/:country</li>
            <li>/api/artists/year/:min/:max/:country</li>
            <li>/api/galleries</li>
            <li>/api/galleries/:country</li>
        </ul>
      </body>
    </html>
  `)
});


// Hook up Route Handlers
paintingRouter.handleAllPaintings(app);
paintingRouter.handlePaintingById(app);
paintingRouter.handlePaintingsGalleryById(app);
paintingRouter.handlePaintingsArtistById(app);
paintingRouter.handlePaintingsByYearRange(app);
paintingRouter.handlePaintingsByTitle(app);

artistRouter.handleAllArtists(app);
artistRouter.handleArtistsByCountry(app);
artistRouter.handleArtistsByYearRangeByCountry(app);

galleryRouter.handleAllGalleries(app);
galleryRouter.handleGalleriesByCountry(app);


// Export
export default app