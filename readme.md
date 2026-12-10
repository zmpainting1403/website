# zmpainting.com

The ZM Painting website: plain HTML, CSS and a little JavaScript, served by Vercel. Every canonical link, the sitemap, llms.txt, the business details (schema) and the share tags already use https://zmpainting.com.

This is the launch build: search engines may index every page except /thank-you and the 404 page, which carry `noindex`. `robots.txt` allows crawling and names the sitemap.

The estimate form sends through FormSubmit (formsubmit.co) to the address in `FORM_TO` in the build, with up to 3 photos shrunk in the browser. With no photos it posts in the background and shows the phone number if the send fails; with photos it posts the form itself and FormSubmit sends the visitor on to /thank-you. The hidden `_honey` field catches spam bots. `vercel.json` sends www.zmpainting.com, zmpaintingllc.com and www.zmpaintingllc.com to zmpainting.com once those domains are added to the Vercel project.
