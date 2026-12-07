# COMP 3512, Assignment 3: APIs

## Overview
Lorem Ipsum<br>
[Hosted here](https://comp3512-assignment3.vercel.app/).

## Built with
- **Node.js** - JavaScript Runtime
- **Express** - API Routing
- **Vercel** - Hosting

## API Endpoints
| API Endpoint | Description |
| --- | --- |
/api/paintings                      | Returns JSON for all paintings
/api/painting/id                    | Returns JSON for the single painting whose id matches the provided id.
/api/painting/gallery/id            | Returns JSON for the paintings whose gallery id matches the provided gallery id.
/api/painting/artist/id             | Returns JSON for the paintings whose artist id matches the provided artist id.
/api/painting/year/min/max          | Returns all paintings whose yearOfWork field is between the two supplied values.
/api/painting/title/text            | Returns JSON for the paintings whose title contains (somewhere) the provided text. Case insensitive.
/api/artists                        | Returns JSON for all artists
/api/artists/country                | Returns JSON for all artists from the specifiedcountry. Case insensitive.
/api/artists/year/min/max/country   | Returns JSON for all artists from the specified country whose years are between the two provided years. Case insensitive.
/api/galleries                      | Returns JSON for all galleries |
/api/galleries/country              | Returns JSON for all galleries from the specified country. Case insensitive. |

## Example Tests
- [/api/Lorem-Ipsum](google.com)
- [/api/Lorem-Ipsum](google.com)
- [/api/Lorem-Ipsum](google.com)
- [/api/Lorem-Ipsum](google.com)