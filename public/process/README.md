# Process section images ("From bare shell to keys")

All files are PLACEHOLDERS. Replace them with real ones using the same file names.

- Shoot / render every stage from the SAME camera position and export at the SAME size
  (recommended 1600x1000 WebP, quality ~80, under ~250 KB each) so the layers line up.
- 01-shell.webp   bare-shell site photo
- 02-render.webp  3D render of the empty finished room (no furniture)
- 03-layer-*.webp full-frame transparent WebP/PNG cut-outs (rug, sofa, table, decor, pendant)
                  that sit exactly where they appear in the render/final photo
- 04-final.webp   photo of the finished room
Layer order, depth and direction are set in src/components/home/Process.tsx (ASSETS).
Timings live in src/lib/motion/config.ts.
