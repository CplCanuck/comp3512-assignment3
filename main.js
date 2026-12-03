import express from 'express';
import * as router from './scripts/artist-router.mjs';
import path from 'path';

// create an express app
const app = express();

// handle requests for static resources
app.use('/static', express.static(path.join(import.meta.dirname,'public')));

// define the route handling
router.handleAllArtists(app);
router.handleSingleId(app);
router.handleNationalitySearch(app);
router.handleLastnameSearch(app);

// Use express to listen to port
let port = process.env.PORT;
app.listen(port, () => {
    console.log("Server running at port= " + port);
});