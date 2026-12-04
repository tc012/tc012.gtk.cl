// The reason I've ended up having to make a fetch script is because the API endpoint at some point changed and only serves JSON.
// start script
fetchcat()
async function fetchcat() {
document.getElementById("cat-img").innerHTML='<img src="load.gif" width="15%" height="15%"> <p> Fetching image from TheCatAPI...</p>'
const response = await fetch("https://api.thecatapi.com/v1/images/search"); // API now returns json which is why I had to do this.
const data = await response.json();
const imgurl = data[0].url; // turns out it was on a array instead - oh?
document.getElementById("cat-img").innerHTML='<img src="' + imgurl + '" width="15%" height="15%"> </img>'; // pulls the image from the json array into the html document through the div "cat-img"
document.getElementById("cat-img-info").innerHTML='<p> ID: ' + data[0].id + ' - URL: <a href="' + data[0].url + '">' + data[0].url + "</a>";
}


