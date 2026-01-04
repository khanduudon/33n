# Netlify Deploy (Ready)

## Deploy steps
1) Push this project to GitHub
2) Netlify → Add new site → Import from Git
3) Set Environment Variables in Netlify:
   - MONGO_URL = your MongoDB Atlas URI
4) Deploy

## Endpoints
- /
- /force-sync
- /allbatch
- /chapter/:id
- /pdf/:id

Netlify routes all requests to the function at `netlify/functions/api.js`.


## Security note
This zip contains a hardcoded MongoDB URI. Keep the repo private and rotate credentials if leaked.
