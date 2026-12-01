# Demo projects

The EffectCraft projects of the [feature demo](../media/particraft_demo.mp4), one per section (17,
`00 Genesis` to `16 Finale`), in two versions:

| Files | For |
|---|---|
| `NN Name.ecproj` | [EffectCraft 0.26.0 (patched)](https://github.com/spoofah/effectcraft/releases/tag/v0.26.0-patched), the build the demo was made in: every feature works. |
| `NN Name (stock).ecproj` | Official EffectCraft 0.26.0. The controls are a flat list, and every PartiCraft layer has the [Keep Animating](../scripts/PartiCraft%20Keep%20Animating.jsx) expression. The † features fall back (see the main README), so the camera sections (`14 Camera`, and the framing of the others), the lighting ones (`11`–`13`) and the gradients look different. |

`assets/` holds the footage and the 3D model the projects use. Their paths are relative to the
project file, so keep the folder together; it can live anywhere. One exception: in `10 Text and
Model`, PartiCraft reads the model itself, and it doesn't know where the project is. Select the
`Knot` layer and set Emitter ▸ 3D Model ▸ OBJ File to the full path of `assets/trefoil.obj`.

Open a project, choose **Effect ▸ Scan for Effect Helpers** if PartiCraft isn't loaded yet, and set
the project to **32 bits per channel** (the demo was rendered at 32 bpc: at 8 bpc dense Add
particles clip to white).

The projects hold the particles only. The film's backdrops, glow, grade, titles, transitions and
music were added afterwards, outside EffectCraft, so a section looks plainer here than in the
video.
