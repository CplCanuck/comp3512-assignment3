// In an ES module, we have to use ES module syntax also
import {readFile} from 'fs/promises';

// These variables are local to the module
const filename_artists = process.env.ARTISTS_DATAFILE;
const filename_paintings = process.env.PAINTINGS_DATAFILE;
const filename_galleries = process.env.GALLERIES_DATAFILE;

// ES6 modules don't have access to __dirname global
const encoding = 'utf8';
const jsonPath_artists = new URL('../data/' + filename_artists, import.meta.url);
const jsonPath_paintings = new URL('../data/' + filename_paintings, import.meta.url);
const jsonPath_galleries = new URL('../data/' + filename_galleries, import.meta.url);

// Available to users of this module
let paintings;
let artists;
let galleries;

/* Since Node version 14.8 (late 2021), Node supports top-level await. What this means is
that Node ES modules are already defined as async functions behind-the-scenes, so you
don’t need to use async within them! */
try {
    const jsonData = await readFile(jsonPath_artists, encoding);
    artists = JSON.parse(jsonData);
} catch (error){
    console.log('error reading artists json file');
    console.error(error);
}

try {
    const jsonData = await readFile(jsonPath_paintings, encoding);
    paintings = JSON.parse(jsonData);
} catch (error){
    console.log('error reading paintings json file');
    console.error(error);
}

try {
    const jsonData = await readFile(jsonPath_galleries, encoding);
    galleries = JSON.parse(jsonData);
} catch (error){
    console.log('error reading galleries json file');
    console.error(error);
}

// Here we indicate which identifier will be public
export {
    paintings,
    artists,
    galleries,
};