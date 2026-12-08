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

// return just the requested gallery
const handleGalleriesByCountry = (app) => {
    app.get('/api/galleries/:country', (req,resp) => {
        const country = req.params.country.toLowerCase();

        // search the array of objects for a match
        const matches = galleries.filter( (gallery) => {
            return gallery.GalleryCountry.toLowerCase() === country;
        });

        // return the matching galleries
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No gallery matches found from country "${country}"`));
        }
    });
};



// Exports
export {
    handleAllGalleries,
    handleGalleriesByCountry,
};