PS C:\VARSHINI\Dental Care Version2> & "C:\Users\varsh\scoop\apps\php\current\php.exe" -S localhost:8000
>> 
[Wed Dec  2 14:24:13 2026] PHP 8.6.0 Development Server (http://localhost:8000) started



Quick Path Summary Across Your Site

• Inside public/*.html → Admin page: href="../server/admin.php"
• Inside server/admin.php → Admin page (top bar): href="admin.php"
• Inside server/admin.php → Public pages: href="../public/index.html" (which you already fixed!)



Here is the pre-launch verification checklist for testing your .htaccess clean URLs and checking the rest of your pages (about, treatment, appointment, contact, facilities, blog, and all 12 service pages) before uploading to premsdentalcare.in:

1. Test .htaccess Clean URLs Locally First

Remember that PHP's built-in server (php -S localhost:8000) ignores .htaccess files—only Apache (like XAMPP, WAMP, Laragon, or your live cPanel/Hostinger server) reads .htaccess.
• Before uploading to live hosting: Uncomment Rule 1 (Force HTTPS + non-www) in your root .htaccess.
• Once uploaded to your live host, test these 4 URLs in an Incognito window:
	1. https://premsdentalcare.in → Should load public/index.html cleanly without /public/ in the address bar.
	2. https://premsdentalcare.in → Should load public/about.html without .html in the URL.
	3. https://premsdentalcare.in → Should redirect 301 to https://premsdentalcare.in.
	4. https://premsdentalcare.in → Should open the Admin login page (not get caught by the catch-all redirect).

2. Update Internal Links Across public/*.html for Clean URLs

When your site switches to extensionless URLs (premsdentalcare.in/about instead of premsdentalcare.in/public/about.html), check your links inside public/*.html:
• Navigation & Footer Links: Use root-relative clean paths like href="/" (Home), href="/about", href="/contact", href="/appointment", and href="/server/admin.php" so they work from any URL depth without needing ../.
• CSS, JS & Image Paths: Use root-relative paths (href="/css/style.css", src="/js/script.js", src="/images/...") so assets never break when Apache rewrites /about to public/about.html.

3. Mobile View Audit Checklist (<= 575px & 375px Micro)

Open Chrome DevTools (Ctrl + Shift + M → iPhone SE 375px and Pixel 7 412px) on your remaining pages and check:
• Top Bar & Navbar: Admin pill stays on the left, Prem's Dental Care logo + hamburger (☰) stay aligned with 20px side padding, and neither shrinks on scroll.
• Forms (appointment.html & contact.html): Inputs stack into a single column on mobile, labels don't clip, and submit buttons stay centered.
• Service & Treatment Cards: No horizontal scrollbar (overflow-x) appears when swiping left/right.
Would you like to check a specific page's CSS/HTML next (such as appointment.html or treatment.html), or help updating your links to root-relative paths (/css/..., /about, /server/admin.php) for live deployment?




1. Asset & Link Mapping Table (For Live .htaccess Clean URLs)

Using root-relative paths (starting with /) ensures CSS, JS, images, and links never break whether a visitor opens https://premsdentalcare.in or https://premsdentalcare.in:

Resource Type	Old Relative Path (in public/*.html)	Live Root-Relative Path
Stylesheets	../css/style.css	/css/style.css
Scripts	../js/script.js	/js/script.js
Images	../images/logo.webp	/images/logo.webp
Home Link	index.html	/
Inner Pages	about.html, contact.html	/about, /contact
Admin Panel	../server/admin.php	/server/admin.php
Form Handlers	../server/save_appointment.php	/server/save_appointment.php

1. Asset & Link Mapping Table (For Live .htaccess Clean URLs)Export to Sheets

2. Header & Footer Links Inside server/admin.php

Update the navigation and footer links in server/admin.php to match your clean live URLs as well:
• Top-Bar Admin Pill: href="/server/admin.php"
• Logo & Home Link: href="/"
• Menu & Footer Page Links: href="/about", href="/treatment", href="/facilities", href="/contact", href="/blog", href="/appointment?service=General%20Consultation"
• Service Dropdown Links: href="/general-dentistry", href="/braces-aligners", href="/dental-implants", etc.

3. Quick VS Code Find & Replace (Saves Manual Edits Across All 18 HTML Files)

In VS Code, press Ctrl + Shift + H (Find & Replace in Files), set Files to include to public/*.html, and run these quick replacements:
1. Replace href="../css/ → href="/css/
2. Replace src="../js/ → src="/js/
3. Replace src="../images/ → src="/images/
4. Replace href="../server/ → href="/server/
Would you like to share public/appointment.html or css/appointment.css next so we can check its mobile alignment and form paths before you run the final replacements?


Go ahead and paste your public/appointment.html or css/appointment.css code here! I will check its asset paths, form action, and mobile layout alignment so it's ready for your live deployment.
You can paste either public/appointment.html or css/appointment.css (or both) in your next message, and I'll review and clean them up right away.



