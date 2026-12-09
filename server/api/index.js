import app from "../app.js"

// Entry point when the backend is deployed as its own Vercel project
// (Root Directory = "server"). Every request is rewritten here by
// server/vercel.json and handled by the Express app.
export default function handler(req, res) {
    if (!req.url.startsWith("/api")) {
        req.url = "/api" + (req.url === "/" ? "" : req.url)
    }
    return app(req, res)
}
