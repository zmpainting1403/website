# zmpainting.com

The ZM Painting website: plain HTML, CSS and a little JavaScript, served by Vercel. Every canonical link, the sitemap, llms.txt, the business details (schema) and the share tags already use https://zmpainting.com.

This is the launch build: search engines may index every page except /thank-you and the 404 page, which carry `noindex`. `robots.txt` allows crawling and names the sitemap.

To turn on the estimate form: in Vercel, Settings, Environment Variables, add `RESEND_API_KEY`, `ESTIMATE_TO` (the inbox for requests; several addresses can be separated by commas) and `ESTIMATE_FROM` (a sender on a domain verified in Resend, such as estimates@zmpainting.com), and redeploy. Until then the form shows "It didn't send" with the phone number. `api/estimate.mjs` sends each request as an email with up to 3 photos, with a hidden spam field, a too-fast check and 5 sends per hour per visitor. `vercel.json` sends www.zmpainting.com, zmpaintingllc.com and www.zmpaintingllc.com to zmpainting.com once those domains are added to the Vercel project.
