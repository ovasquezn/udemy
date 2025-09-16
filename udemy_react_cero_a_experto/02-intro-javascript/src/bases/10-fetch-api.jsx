const apiKey = "XBEOmmqC6LnkhfxQWf6cRDI9epbIDF5z"

const petition = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${apiKey}`);

petition
    .then( resp => resp.json())
    .then( ({data}) => {
        // console.log(data.images.original.url)
        const {url} = data.images.original;

        const img = document.createElement('img');
        img.src = url;

        document.body.append (img);
    })
    .catch(console.warn);