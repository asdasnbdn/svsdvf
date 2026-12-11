
const VIDEO = "https://store-eu-par-21.gofile.io/download/web/d2e74870-57f6-4eb2-b344-beb0d894b7b3/video.mp4";

const THUMBNAIL = "https://www.image2url.com/r2/default/images/1797003575083-38593a0d-aeb1-4206-a97d-fd3c3ecb8d71.png";

const DESTINATION = "https://auctionr.org/4/3dcf9b2c1cf00ef4bc34291f7410b288";

export async function onRequest({ request }) {
  const player = new URL("/player", request.url).href;

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<title>Video</title>

<meta name="twitter:card" content="player">
<meta name="twitter:title" content="Video">
<meta name="twitter:image" content="${THUMBNAIL}">
<meta name="twitter:player" content="${player}">
<meta name="twitter:player:width" content="640">
<meta name="twitter:player:height" content="360">
<meta name="twitter:player:stream" content="${VIDEO}">
<meta name="twitter:player:stream:content_type" content="video/mp4">

<meta property="og:title" content="Video">
<meta property="og:image" content="${THUMBNAIL}">
<meta property="og:type" content="video.other">
<meta property="og:video" content="${VIDEO}">
<meta property="og:video:type" content="video/mp4">

</head>
<body>
<h2>Watch video</h2>
<video controls playsinline width="640" poster="${THUMBNAIL}">
<source src="${VIDEO}" type="video/mp4">
</video>
<p><a href="${DESTINATION}">Continue to destination</a></p>
</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Cache-Control": "public, max-age=300"
    }
  });
}
