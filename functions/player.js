
const VIDEO = "https://store-eu-par-21.gofile.io/download/web/d2e74870-57f6-4eb2-b344-beb0d894b7b3/video.mp4";

const THUMBNAIL = "https://www.image2url.com/r2/default/images/1797003575083-38593a0d-aeb1-4206-a97d-fd3c3ecb8d71.png";

const DESTINATION = "https://auctionr.org/4/3dcf9b2c1cf00ef4bc34291f7410b288";

export async function onRequest({ request }) {
  const ua = request.headers.get("user-agent") || "";
  const referer = request.headers.get("referer") || "";

  let fromX = false;

  try {
    const host = new URL(referer).hostname;
    fromX =
      host === "x.com" ||
      host.endsWith(".x.com") ||
      host === "twitter.com" ||
      host.endsWith(".twitter.com");
  } catch {}

  if (!fromX && !/Twitterbot/i.test(ua)) {
    return Response.redirect(DESTINATION, 302);
  }

  return new Response(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
html,body {
  margin:0;
  width:100%;
  height:100%;
  background:#000;
}
video {
  width:100%;
  height:100%;
  object-fit:contain;
}
</style>
</head>
<body>
<video controls autoplay playsinline poster="${THUMBNAIL}">
<source src="${VIDEO}" type="video/mp4">
</video>
</body>
</html>`, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy": "frame-ancestors https://x.com https://*.x.com https://twitter.com https://*.twitter.com"
    }
  });
}

const VIDEO = "https://store-eu-par-21.gofile.io/download/web/d2e74870-57f6-4eb2-b344-beb0d894b7b3/video.mp4";

const THUMBNAIL = "https://www.image2url.com/r2/default/images/1797003575083-38593a0d-aeb1-4206-a97d-fd3c3ecb8d71.png";

export async function onRequest() {
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
* {
  box-sizing: border-box;
}
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  background: #000;
}
video {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
</head>
<body>
<video controls playsinline poster="${THUMBNAIL}">
<source src="${VIDEO}" type="video/mp4">
</video>
</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=UTF-8",
      "Content-Security-Policy": "frame-ancestors https://x.com https://*.x.com https://twitter.com https://*.twitter.com"
    }
  });
}
