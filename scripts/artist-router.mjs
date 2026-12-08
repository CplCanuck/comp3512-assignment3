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
        const country = req.params.country;

        // search the array of objects for a match
        const matches = filterByCountry(artists, country);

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
    app.get('/api/artists/year/:min/:max/:country', (req,resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);
        const country = req.params.country;

        // Make sure numbers were passed for min/max
        if(!min && min !== 0) return resp.json(jsonMessage(`Couldn't parse a number out of min "${req.params.min}"`));
        if(!max && max !== 0) return resp.json(jsonMessage(`Couldn't parse a number out of min "${req.params.max}"`));


        // Make sure the min is smaller than the max
        /* If min is larger than max, swap the values */
        if(min > max) return resp.json(jsonMessage(`Provided min "${min}" is larger than provided max "${max}"`));


        // Filter by years
        /* "Returns JSON for all artists from the specified
            country whose years are between the two provided
            years."
            was a little ambiguous, so I chose to
            return the artist if they were alive at all
            between the given years. */
        let matches = artists.filter( (artist) => {
            return artist.YearOfBirth <= max && (artist.YearOfDeath == null || artist.YearOfDeath >= min);
        });
        
        if(matches.length === 0) return resp.json(jsonMessage(`Couldn't find any artists between min "${min}" and max "${max}"`));
        
        // Additionally, filter by country
        matches = filterByCountry(matches, country);

        // return any matching artists
        if(matches.length !== 0){
            return resp.json(matches);
        } else {
            return resp.json(jsonMessage(`No artists in range ${min}-${max} found from country "${country}"`));
        }
    });
};

// returns an array of all artists that are from the given country
function filterByCountry(myArtists, country){
    const searchCountry = country.toLowerCase();

    return myArtists.filter( (artist) => {
        return artist.Nationality.toLowerCase() === searchCountry;
    });
}


// Exports
export {
    handleAllArtists,
    handleArtistsByCountry,
    handleArtistsByYearRangeByCountry,
};