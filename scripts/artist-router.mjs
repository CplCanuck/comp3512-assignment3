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
        // change user supplied country to lower case
        const country = req.params.country.toLowerCase();

        // search the array of objects for a match
        const matches = artists.filter( (artist) =>
        artist.Nationality.toLowerCase() === country );

        // return the matching artists
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artist matches found from country "${country}"`));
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