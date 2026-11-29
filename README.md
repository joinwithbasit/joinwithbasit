# Join With Basit — standalone migration
Open this folder in VS Code and serve with Live Server or `python -m http.server 8000`. No build command needed. Upload folder contents to GitHub; import in Vercel using Other framework, root directory and no build command.

## Assets to copy from WordPress
Put original files in `assets/images/`: `Untitled-design.png`, `daniha-27.png`, `Navy-to-Blue-Starburst-Arrow-1.png`, `White-Starburst-with-Blue-Arrow-2.png`. Put `BSM-CV.pdf` in `assets/`. Original remote URLs are fallbacks until files are supplied. External fonts, libraries, tool logos and live previews require internet. Third-party iframe policies may block previews.

## Migration notes
Original uploaded section CSS and scripts retained in sequence; about and global snippets transferred from chat. Base page width 1140px and light background inferred because Elementor container settings were not supplied. GSAP and ScrollTrigger loaded for Lenis integration; no separate GSAP animation source was present in the uploaded sections. Browser comparison with original site and network-dependent interactions still required.
