/* Module for handling specific requests/routes for painting data */
import { paintings } from './data-provider.mjs';

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
    return { message : msg };
};

// return all the paintings from default api call
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req,resp) => { resp.json(paintings) } );
};

// return a painting by id
const handlePaintingById = (app) => {
    app.get('/api/painting/:id', (req,resp) => {

    });
};

// return a painting by gallery id
const handlePaintingGalleryById = (app) => {
    app.get('/api/painting/gallery/:id', (req,resp) => {

    });
};

// return a painting by artist id
const handlePaintingArtistById = (app) => {
    app.get('/api/painting/artist/:id', (req,resp) => {

    });
};

// return a painting by year range
const handlePaintingByYearRange = (app) => {
    app.get('/api/painting/year/:min/:max', (req,resp) => {

    });
};

// return a painting by title
const handlePaintingByTitle = (app) => {
    app.get('/api/painting/title/:text', (req,resp) => {

    });
};



// Exports
export {
    handleAllPaintings,
    handlePaintingById,
    handlePaintingGalleryById,
    handlePaintingArtistById,
    handlePaintingByYearRange,
    handlePaintingByTitle,
};