/* Module for handling specific requests/routes for artist data */
import { artists } from './data-provider.mjs';

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
    return { message : msg };
};

// return all the artists from default api call
const handleAllArtists = (app) => {
    app.get('/api/artists', (req,resp) => { resp.json(artists) } );
};

// return just the requested artists by country
const handleArtistsByCountry = (app) => {
    app.get('/api/artists/:country', (req,resp) => {
        // cast id to a Number
        const idToFind = Number(req.params.id);

        // make sure id is a number
        if(!idToFind && idToFind !== 0){
            resp.json(jsonMessage(`Type Error: Id "${idToFind}" - Ids must be a number`));
            return;
        }

        // search the array of objects for a match
        const matches =
        artists.filter(obj => idToFind == obj.ArtistID);

        // return the matching artist
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Id ${idToFind} not found`));
        }
    });
};

// return just the requested artists by country in year range
const handleArtistsByYearRangeByCountry = (app) => {
    app.get('/api/artists/:min/:max/:country', (req,resp) => {

    });
};



// Exports
export {
    handleAllArtists,
    handleArtistsByCountry,
    handleArtistsByYearRangeByCountry,
};