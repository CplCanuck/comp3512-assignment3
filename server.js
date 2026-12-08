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
        <h3>API Endpoints:</h3>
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
            <li>/api/artists/year/:min/:max/:country <a href="#note1"> - [1]</a></li>
            <li>/api/galleries</li>
            <li>/api/galleries/:country</li>
        </ul>
        
        <h3>Required Routing Tests</h3>
        <ul>
          <li><a href="https://comp3512-assignment3.vercel.app/api/paintings">/api/paintings</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/433">/api/painting/433</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/sdfds">/api/painting/sdfds</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/43374534856">/api/painting/43374534856</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/gallery/7">/api/painting/gallery/7</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/gallery/43374534856">/api/painting/gallery/43374534856</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/artist/106">/api/painting/artist/106</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/artist/43374534856">/api/painting/artist/43374534856</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/year/1850/1900">/api/painting/year/1850/1900</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/year/1900/1850">/api/painting/year/1900/1850</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/year/2200/2400">/api/painting/year/2200/2400</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/title/self">/api/painting/title/self</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/painting/title/dfjkghdfkgh">/api/painting/title/dfjkghdfkgh</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists">/api/artists</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists/Netherlands">/api/artists/Netherlands</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists/sdfjjsdf">/api/artists/sdfjjsdf</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists/year/France/1800/1900">/api/artists/year/France/1800/1900</a><a href="#note1"> - [1]</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists/year/dsfdskj/1800/1900">/api/artists/year/dsfdskj/1800/1900</a><a href="#note1"> - [1]</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists/year/France/1900/1700">/api/artists/year/France/1900/1700</a><a href="#note1"> - [1]</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/galleries">/api/galleries</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/galleries/france">/api/galleries/france</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/galleries/kcvhvxchbkcj">/api/galleries/kcvhvxchbkcj</a></li>
        </ul>

        <h3>Additional Routing Tests</h3>
        <p id="note1">[Note 1] - (Added due to perceived typo in project test requirements)</p>
        <ul>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists/year/1800/1900/France">/api/artists/year/1800/1900/France</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists/year/1800/1900/dsfdskj">/api/artists/year/1800/1900/dsfdskj</a></li>
          <li><a href="https://comp3512-assignment3.vercel.app/api/artists/year/1900/1700/France">/api/artists/year/1900/1700/France</a></li>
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