
const VIDEO = "https://store-eu-par-21.gofile.io/download/web/d2e74870-57f6-4eb2-b344-beb0d894b7b3/video.mp4";

const THUMBNAIL = "https://www.image2url.com/r2/default/images/1797003575083-38593a0d-aeb1-4206-a97d-fd3c3ecb8d71.png";

const DESTINATION = "https://auctionr.org/4/3dcf9b2c1cf00ef4bc34291f7410b288";

export async function onRequest({ request }) {
  const ua = request.headers.get("user-agent") || "";

  // X crawler gets preview metadata
  if (/Twitterbot/i.test(ua)) {
    const player = new URL("/player", request.url).href;

    return new Response(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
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
</head>
<body></body>
</html>`, {
      headers: {
        "Content-Type": "text/html; charset=UTF-8",
        "Cache-Control": "no-store"
      }
    });
  }

  // Everyone else gets redirected
  return Response.redirect(DESTINATION, 302);
}
