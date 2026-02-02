const express = require('express');
const ytdl = require('@distube/ytdl-core');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <body style="font-family: sans-serif; text-align: center; padding: 50px;">
            <h1>YT MP3 Downloader</h1>
            <input type="text" id="url" placeholder="Cole o link do YouTube aqui" style="width: 300px; padding: 10px;">
            <button onclick="download()" style="padding: 10px 20px; cursor: pointer;">Baixar MP3</button>
            <p id="msg"></p>
            <script>
                function download() {
                    const url = document.getElementById('url').value;
                    if(!url) return alert('Cole um link!');
                    document.getElementById('msg').innerText = "Processando... aguarde.";
                    window.location.href = '/download?url=' + encodeURIComponent(url);
                }
            </script>
        </body>
    `);
});

app.get('/download', async (req, res) => {
    const videoURL = req.query.url;
    try {
        const info = await ytdl.getInfo(videoURL);
        const title = info.videoDetails.title.replace(/[^\w\s]/gi, ''); // Limpa o nome do arquivo

        res.header('Content-Disposition', `attachment; filename="${title}.mp3"`);
        ytdl(videoURL, { 
            filter: 'audioonly',
            quality: 'highestaudio'
        }).pipe(res);
    } catch (err) {
        res.status(500).send("Erro ao processar vídeo: " + err.message);
    }
});


app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
