/* Module for handling specific requests/routes for gallery data */
import { galleries } from './data-provider.mjs';

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
    return { message : msg };
};

// return all the galleries from default api call
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req,resp) => { resp.json(galleries) } );
};

// return just the requested artist
const handleGalleriesByCountry = (app) => {
    app.get('/api/galleries/:country', (req,resp) => {

    });
};



// Exports
export {
    handleAllGalleries,
    handleGalleriesByCountry,
};