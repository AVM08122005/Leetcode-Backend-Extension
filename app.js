import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config()

const app = express()
const port = process.env.PORT || 3000


app.use(cors({
    origin: '*' //In production, replace with "chrome-extension://your-id"
}))

//frontend will pass a query in slug
app.get('/:slug',async (req, res) => {
    const query = `LeetCode ${req.params.slug}`;
    const url =
    "https://www.googleapis.com/youtube/v3/search" +
    `?key=${encodeURIComponent(process.env.YT_API_KEY)}` +
    `&q=${encodeURIComponent(query)}` +
    `&part=snippet` +
    `&type=video` +
    `&maxResults=5`;

    // console.log('Request URL:', url);

    const response = await fetch(url)

    if (!response.ok) {
        return res.status(response.status).json({ error: `YouTube API error: ${response.status}` });
    }

    const data = await response.json();
    res.json(data)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

