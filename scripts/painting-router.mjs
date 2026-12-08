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
        const id = Number(req.params.id);

        // Make sure the id passed was a number
        if(!id && id !== 0) return resp.json(jsonMessage(`Couldn't parse a number out of id "${req.params.id}"`));

        // Find painting by id
        const match = paintings.find( (painting)=>{
            return painting.paintingID == id;
        });

        if(match){
            return resp.json(match);
        } else {
            return resp.json(jsonMessage(`No painting with id "${id}"`));
        }
    });
};

// return a painting by gallery id
const handlePaintingsGalleryById = (app) => {
    app.get('/api/painting/gallery/:id', (req,resp) => {
        const id = Number(req.params.id);

        // Make sure the id passed was a number
        if(!id && id !== 0) return resp.json(jsonMessage(`Couldn't parse a number out of id "${req.params.id}"`));

        // Find painting by id
        const matches = paintings.filter( (painting)=>{
            return painting.gallery.galleryID == id;
        });

        if(matches.length > 0){
            return resp.json(matches);
        } else {
            return resp.json(jsonMessage(`No paintings with gallery id "${id}"`));
        }
    });
};

// return a paintings by artist id
const handlePaintingsArtistById = (app) => {
    app.get('/api/painting/artist/:id', (req,resp) => {
        const id = Number(req.params.id);

        // Make sure the id passed was a number
        if(!id && id !== 0) return resp.json(jsonMessage(`Couldn't parse a number out of id "${req.params.id}"`));

        // Find painting by id
        const matches = paintings.filter( (painting)=>{
            return painting.artist.artistID == id;
        });

        if(matches.length > 0){
            return resp.json(matches);
        } else {
            return resp.json(jsonMessage(`No paintings with artist id "${id}"`));
        }
    });
};

// return a paintings by year range
const handlePaintingsByYearRange = (app) => {
    app.get('/api/painting/year/:min/:max', (req,resp) => {
        const min = Number(req.params.min);
        const max = Number(req.params.max);

        // Make sure numbers were passed for min/max
        if(!min && min !== 0) return resp.json(jsonMessage(`Couldn't parse a number out of min "${req.params.min}"`));
        if(!max && max !== 0) return resp.json(jsonMessage(`Couldn't parse a number out of min "${req.params.max}"`));


        // Make sure the min is smaller than the max
        if(min > max) return resp.json(jsonMessage(`Provided min "${min}" is larger than provided max "${max}"`));


        // Filter by years
        const matches = paintings.filter( (painting) => {
            return painting.yearOfWork >= min && painting.yearOfWork <= max;
        });
        
        if(matches.length > 0){
            return resp.json(matches);
        } else {
            return resp.json(jsonMessage(`Couldn't find any paintings made between min "${min}" and max "${max}"`));
        }
    });
};

// return a paintings by title
const handlePaintingsByTitle = (app) => {
    app.get('/api/painting/title/:text', (req,resp) => {
        // change user supplied substring to lower case
        const text = req.params.text.toLowerCase();

        // search the painting titles for substring
        const matches = paintings.filter( (painting) => {
            return painting.title.toLowerCase().includes(text);
        });

        // return the matching artists
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No painting title matches found for substring "${text}"`));
        }
    });
};



// Exports
export {
    handleAllPaintings,
    handlePaintingById,
    handlePaintingsGalleryById,
    handlePaintingsArtistById,
    handlePaintingsByYearRange,
    handlePaintingsByTitle,
};