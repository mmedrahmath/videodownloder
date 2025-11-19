const express = require("express");
const app = express();
const { exec } = require("child_process");
const path = require("path");

app.use(express.static("public"));

app.get("/download", (req, res) => {
    const videoURL = req.query.url;

    if (!videoURL) return res.status(400).send("No URL provided");

    const output = `downloads/video.mp4`;

    const command = `yt-dlp "${videoURL}" -f "bestvideo[height<=1080]+bestaudio/best" -o ${output}`;

    exec(command, (err) => {
        if (err) return res.status(404).send("Error downloading");

        res.download(output);
    });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
