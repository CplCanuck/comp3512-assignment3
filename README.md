# COMP 3512, Assignment 3: APIs

## Overview
This project is a Web API for querying data about paintings, artists, and galleries.<br>
The data is returned in JSON.<br>
<br>
The API has been hosted [here](https://comp3512-assignment3.vercel.app/).

## Built with
- **Node.js** - JavaScript Runtime
- **Express** - API Routing
- **Vercel** - Hosting

## API Endpoints
| API Endpoint | Description |
| --- | --- |
/api/paintings                          | Returns JSON for all paintings
/api/painting/:id                       | Returns JSON for the single painting whose id matches the provided id.
/api/painting/gallery/:id               | Returns JSON for the paintings whose gallery id matches the provided gallery id.
/api/painting/artist/:id                | Returns JSON for the paintings whose artist id matches the provided artist id.
/api/painting/year/:min/:max            | Returns all paintings whose yearOfWork field is between the two supplied values.
/api/painting/title/:text               | Returns JSON for the paintings whose title contains (somewhere) the provided text. Case insensitive.
/api/artists                            | Returns JSON for all artists
/api/artists/:country                   | Returns JSON for all artists from the specifiedcountry. Case insensitive.
/api/artists/year/:min/:max/:country    | Returns JSON for all artists from the specified country whose years are between the two provided years. Case insensitive.
/api/galleries                          | Returns JSON for all galleries
/api/galleries/:country                 | Returns JSON for all galleries from the specified country. Case insensitive.

## Required Routing Tests
- [/api/paintings](https://comp3512-assignment3.vercel.app/api/paintings)
- [/api/painting/433](https://comp3512-assignment3.vercel.app/api/painting/433)
- [/api/painting/sdfds](https://comp3512-assignment3.vercel.app/api/painting/sdfds)
- [/api/painting/43374534856](https://comp3512-assignment3.vercel.app/api/painting/43374534856)
- [/api/painting/gallery/7](https://comp3512-assignment3.vercel.app/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://comp3512-assignment3.vercel.app/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://comp3512-assignment3.vercel.app/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://comp3512-assignment3.vercel.app/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://comp3512-assignment3.vercel.app/api/painting/year/1850/1900)
- [/api/painting/year/1900/1850](https://comp3512-assignment3.vercel.app/api/painting/year/1900/1850)
- [/api/painting/year/2200/2400](https://comp3512-assignment3.vercel.app/api/painting/year/2200/2400)
- [/api/painting/title/self](https://comp3512-assignment3.vercel.app/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://comp3512-assignment3.vercel.app/api/painting/title/dfjkghdfkgh)
- [/api/artists](https://comp3512-assignment3.vercel.app/api/artists)
- [/api/artists/Netherlands](https://comp3512-assignment3.vercel.app/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://comp3512-assignment3.vercel.app/api/artists/sdfjjsdf)
- [/api/artists/year/France/1800/1900](https://comp3512-assignment3.vercel.app/api/artists/year/France/1800/1900) - [1]
- [/api/artists/year/dsfdskj/1800/1900](https://comp3512-assignment3.vercel.app/api/artists/year/dsfdskj/1800/1900) - [1]
- [/api/artists/year/France/1900/1700](https://comp3512-assignment3.vercel.app/api/artists/year/France/1900/1700) - [1]
- [/api/galleries](https://comp3512-assignment3.vercel.app/api/galleries)
- [/api/galleries/france](https://comp3512-assignment3.vercel.app/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://comp3512-assignment3.vercel.app/api/galleries/kcvhvxchbkcj)

## Additional Routing Tests
[Note 1] - (Added due to perceived typo in project requirements)
- [/api/artists/year/1800/1900/France](https://comp3512-assignment3.vercel.app/api/artists/year/1800/1900/France)
- [/api/artists/year/1800/1900/dsfdskj](https://comp3512-assignment3.vercel.app/api/artists/year/1800/1900/dsfdskj)
- [/api/artists/year/1900/1700/France](https://comp3512-assignment3.vercel.app/api/artists/year/1900/1700/France)