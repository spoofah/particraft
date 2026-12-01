// PartiCraft Keep Animating
// EffectCraft 0.24 to 0.26 reuse a layer's first frame when none of its properties change, so a
// PartiCraft layer with nothing animated stops on its first frame (often empty). This script gives
// every PartiCraft effect in the project (or only in the selected layers, if any are selected)
// one value that changes every frame: Physics > Air Turbulence > Evolution Offset gets the
// expression `value + time*1e-6`, which keeps its own value and moves too little to see.
// Keyframes on it stay in force (`value` is the keyframed value). An Evolution Offset that already
// has an expression is left alone: make sure that one changes every frame.
// Run it once per project, after adding PartiCraft to new layers: File > Scripts > Run Script File.

(function () {
    var ID = "io.github.spoofah.particraft";
    var EXPR = "value + time*1e-6";
    var fixed = 0, kept = 0;

    function fixLayer(layer) {
        var fx = layer.property("ADBE Effect Parade");
        if (!fx) return;
        for (var i = 1; i <= fx.numProperties; i++) {
            var e = fx.property(i);
            if (e.matchName !== ID) continue;
            var p = e.property("turb_offset");
            if (!p) continue;
            if (p.expression) { kept++; continue; }
            p.expression = EXPR;
            fixed++;
        }
    }

    var comp = app.project.activeItem;
    var sel = comp && comp.selectedLayers ? comp.selectedLayers : [];
    if (sel.length > 0) {
        for (var s = 0; s < sel.length; s++) fixLayer(sel[s]);
    } else {
        for (var j = 1; j <= app.project.numItems; j++) {
            var it = app.project.item(j);
            if (!it || !it.layers) continue;
            for (var k = 1; k <= it.numLayers; k++) fixLayer(it.layer(k));
        }
    }
    var msg = "PartiCraft Keep Animating: " + fixed + " effect(s) set" + (kept ? ", " + kept + " already had an expression there" : "") + ".";
    if (typeof writeLn === "function") writeLn(msg);
})();
