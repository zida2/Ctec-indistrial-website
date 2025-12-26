Place your real images here to replace demo images used by the site.

1) Hero image (used on home page):
   public/assets/hero.jpg
   - Replace this file with the image you attached (the large banner).

2) Machine images (used in catalogue and machine pages):
   public/assets/machines/<machineId>.jpg
   - Example:
       public/assets/machines/tp100.jpg
       public/assets/machines/plow200.jpg
       public/assets/machines/seederx.jpg
   - When these files exist the UI will use them; otherwise the demo remote images are used as fallback.

3) Team / atelier photos (optional):
   public/assets/team/<name>.jpg

Notes:
- On most setups `public/` is served statically. After adding images restart the dev server if necessary.
- Filenames must match the machine `id` values defined in `src/data/machines.js`.
- If you want me to import the exact image you attached, either upload it into the project at `public/assets/hero.jpg` or tell me the path and I will reference it.
