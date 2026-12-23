# Factoryze Office - 3D Space Plan

Serve this folder over HTTP, for example with `python -m http.server 3000` if Python is available. Open http://localhost:3000/. For Vercel, select this folder as the project root, use the Other preset and leave the build command empty. No packages or compilation are required.

The viewer loads Three.js 0.170.0 from jsDelivr and requires WebGL 2. The galleries, room details and static overview remain available if 3D cannot start.

Drag to orbit, right-drag to pan and scroll to zoom. On touch screens use two fingers to pan or pinch. Select a room by marker, floor or room button. Use arrow keys or swipe through enlarged images and Escape to close.

Room data lives in `rooms.js`. Floor rectangles use Blender inches, mapped to Three.js X and negative Z in metres. Plan-zone dimensions are derived from the supplied rectangles where separate dimensions were unavailable. Room Labels controls the GLB lettering independently of clickable markers.
