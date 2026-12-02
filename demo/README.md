# Demo projects

## The whole film

`PartiCraft Demo Film.ecproj` is the [feature demo](../media/particraft_demo.mp4) as one EffectCraft
project, for [EffectCraft 0.26.0 (patched)](https://github.com/spoofah/effectcraft/releases/tag/v0.26.0-patched).
Its comp **PartiCraft Demo** renders the film: the 17 sections' particles live from their scene
comps, with the backdrops, glow, grade, titles, labels, transitions, grain and music. Frames
match the video to about 2/255 on average; nearly all of that is the random grain.

Everything but the particles is editable: the titles, labels and credits are text layers, and
every animation is an expression (the timing math the film was made with).

1. Keep the `demo` folder together (`assets/` and `film/` beside the projects); it can live anywhere.
2. Open `PartiCraft Demo Film.ecproj` and choose **Effect ▸ Scan for Effect Helpers** if PartiCraft
   isn't loaded yet.
3. In the comp **10 Text and Model**, select the `Knot` layer and set Emitter ▸ 3D Model ▸ OBJ File
   to the full path of `assets/trefoil.obj` (PartiCraft reads the model itself and can't find it
   from the project's folder).
4. Render **PartiCraft Demo** through the Render Queue. The particles simulate live, so previews
   and renders take a while.

How it's built: **Shot** comps hold a section's backdrop, its scene comp (with an Apply Color LUT
that matches the film's colours, and a matted copy that brightens faint glow), and the Genesis and
Finale wordmarks; **Picture** crossfades them on the bar; **PartiCraft Demo** adds three blurred
copies for bloom, the **Titles** comp, the shoulder and grade (two LUTs), vignette, fade and grain.

## The sections

The section projects, one per section (17, `00 Genesis` to `16 Finale`), in two versions:

| Files | For |
|---|---|
| `NN Name.ecproj` | [EffectCraft 0.26.0 (patched)](https://github.com/spoofah/effectcraft/releases/tag/v0.26.0-patched), the build the demo was made in: every feature works. |
| `NN Name (stock).ecproj` | Official EffectCraft 0.26.0. The controls are a flat list, and every PartiCraft layer has the [Keep Animating](../scripts/PartiCraft%20Keep%20Animating.jsx) expression. The † features fall back (see the main README), so the camera sections (`14 Camera`, and the framing of the others), the lighting ones (`11`–`13`) and the gradients look different. |

`assets/` holds the footage and the 3D model the projects use. Their paths are relative to the
project file. In `10 Text and Model`, set the `Knot` layer's OBJ File as in step 3 above.

Open a project, choose **Effect ▸ Scan for Effect Helpers** if PartiCraft isn't loaded yet, and set
the project to **32 bits per channel** (the demo was rendered at 32 bpc: at 8 bpc dense Add
particles clip to white). These hold the particles only; the film project above adds the rest.
