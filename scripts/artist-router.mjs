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

// return just the requested artist
const handleSingleId = (app) => {
    app.get('/api/artists/:id', (req,resp) => {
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

// return all the artists with the specified nationality
const handleNationalitySearch = (app) => {
    app.get('/api/artists/nationality/:value', (req,resp) => {
        // change user supplied value to lower case
        const value = req.params.value.toLowerCase();

        // search the array of objects for a match
        const matches = artists.filter( (artist) =>
        artist.Nationality.toLowerCase() === value );

        // return the matching artists
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No nationality matches found for ${value}`));
        }
    });
};

// return all the artists whose Lastname starts with the specified LastName value
const handleLastnameSearch = (app) => {
    app.get('/api/artists/name/:substring', (req,resp) => {
        // change user supplied substring to lower case
        const substring = req.params.substring.toLowerCase();

        // search the array of objects for a match
        const matches = artists.filter( (artist) =>
        artist.LastName.toLowerCase().startsWith(substring) );

        // return the matching artists
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No symbol matches found for ${substring}`));
        }
    });
};

export {
    handleAllArtists,
    handleSingleId,
    handleNationalitySearch,
    handleLastnameSearch
};