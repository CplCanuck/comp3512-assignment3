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

export {
    handleAllPaintings,
};