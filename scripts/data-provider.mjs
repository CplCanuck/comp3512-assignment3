// in an ES module, we have to use ES module syntax also
import {readFile} from 'fs/promises';

// these variables are local to the module
const filename = process.env.DATAFILE;

// ES6 modules don't have acces to __dirname global
const jsonPath = new URL('../data/' + filename, import.meta.url);
const encoding = 'utf8';

// this will be available to users of this module
let artists;

/* Since Node version 14.8 (late 2021), Node supports top-level await. What this means is
that Node ES modules are already defined as async functions behind-the-scenes, so you
don’t need to use async within them! */
try {
    const jsonData = await readFile(jsonPath, encoding);
    artists = JSON.parse(jsonData);
} catch (error){
    console.log('error reading json file');
    console.error(error);
}

// here we indicate which identifier will be public
export {
    artists
};