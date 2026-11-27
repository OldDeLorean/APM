window.APM_VIDEOS = [
  {
    "id": "comparison-procthor",
    "group": "comparison",
    "title": "APM and ProcTHOR",
    "caption": "Left: APM; right: ProcTHOR, generated for the same brief. The red mark shows a failed hard constraint from the paper\u2019s evaluation: the bed stands about 0.3 m in front of the door between the kitchen and the bedroom and spans the door\u2019s full width, so that doorway cannot be used. This pair is selected to illustrate a failure, not its frequency; failure rates are in Table S1.",
    "file": "results/video/comparison-procthor.mp4",
    "poster": "results/video/comparison-procthor.jpg",
    "width": 1920,
    "height": 1080,
    "seconds": 10,
    "left": "APM",
    "right": "ProcTHOR",
    "marks": [
      {
        "label": "door blocked by bed",
        "check": "doors-not-blocked",
        "count": 1
      }
    ],
    "notes": "Both scenes use brief 941 (Finnish layout style). Selection: briefs on which APM passes all 24 hard constraints in the paper's evaluation were scanned for competitor failures that are visible in a close-up, one failure type per video. The marked hard constraint fails in the paper's evaluation of this scene and again in a recheck of the rendered scene; the position of the mark is computed from the scene data, not placed by hand. The ProcTHOR scene fails seven other hard constraints, which are not marked. The APM home passes all 24. The scene data carry no door swing, so the leaf of the blocked door is drawn at its smallest opening and touches the bed. Wall-mounted models that reach above the cut, such as the painting behind the APM bed, stand partly above the cut walls. Both halves use the same renderer, lighting, lens, camera path and camera distance; each half is rendered natively at 960 \u00d7 1080 pixels and the halves are placed side by side without scaling. Original models and their poses are preserved. Walls are cut at 1.2 m; wall- and ceiling-mounted models entirely above the cut and ceiling lamps are not drawn, the same rule for both halves. Floor finishes by room type, door-leaf angles, the white studio and the lighting are presentation choices.",
    "credits": "video/credits.txt"
  },
  {
    "id": "comparison-infinigen",
    "group": "comparison",
    "title": "APM and Infinigen Indoors",
    "caption": "Left: APM; right: Infinigen Indoors, generated for the same brief. The red mark shows a failed hard constraint from the paper\u2019s evaluation: the bed and a kitchen cabinet placed in the bedroom occupy the same space; the end of the bed passes through the lower part of the cabinet. This pair is selected to illustrate a failure, not its frequency; failure rates are in Table S1.",
    "file": "results/video/comparison-infinigen.mp4",
    "poster": "results/video/comparison-infinigen.jpg",
    "width": 1920,
    "height": 1080,
    "seconds": 10,
    "left": "APM",
    "right": "Infinigen Indoors",
    "marks": [
      {
        "label": "bed and cabinet overlap",
        "check": "furniture-no-overlap",
        "count": 1
      }
    ],
    "notes": "Both scenes use brief 840 (Swiss layout style). Selection: briefs on which APM passes all 24 hard constraints in the paper's evaluation were scanned for competitor failures that are visible in a close-up, one failure type per video. The marked hard constraint fails in the paper's evaluation of this scene and again in a recheck of the rendered scene; the position of the mark is computed from the scene data, not placed by hand. The video shows the scene with the bed model as re-imported after the evaluation; the bed in the evaluated scene and the bed shown both intersect the cabinet. In the scene shown, the two footprints overlap on 0.19 m\u00b2 (37% of the smaller one) over a height of 0.91 m. The Infinigen Indoors scene fails seven other hard constraints, which are not marked. The APM home passes all 24. Both halves use the same renderer, lighting, lens, camera path and camera distance; each half is rendered natively at 960 \u00d7 1080 pixels and the halves are placed side by side without scaling. Original models and their poses are preserved. Walls are cut at 1.2 m; wall- and ceiling-mounted models entirely above the cut and ceiling lamps are not drawn, the same rule for both halves. Floor finishes by room type, door-leaf angles, the white studio and the lighting are presentation choices.",
    "credits": "video/credits.txt"
  },
  {
    "id": "comparison-holodeck",
    "group": "comparison",
    "title": "APM and Holodeck (Qwen3.8-27B)",
    "caption": "Left: APM; right: Holodeck with Qwen3.8-27B, generated for the same brief. The red mark shows a failed hard constraint from the paper\u2019s evaluation: the home has no toilet in any room; its only bathroom has a bathtub but no toilet or washbasin. This pair is selected to illustrate a failure, not its frequency; failure rates are in Table S1.",
    "file": "results/video/comparison-holodeck.mp4",
    "poster": "results/video/comparison-holodeck.jpg",
    "width": 1920,
    "height": 1080,
    "seconds": 10,
    "left": "APM",
    "right": "Holodeck (Qwen3.8-27B)",
    "marks": [
      {
        "label": "no toilet in the home",
        "check": "home-has-toilet",
        "count": 1
      }
    ],
    "notes": "Both scenes use brief 428 (Finnish layout style). Selection: briefs on which APM passes all 24 hard constraints in the paper's evaluation were scanned for competitor failures that are visible in a close-up, one failure type per video. The marked hard constraint fails in the paper's evaluation of this scene and again in a recheck of the rendered scene; the position of the mark is computed from the scene data, not placed by hand. The Holodeck scene fails seven other hard constraints, which are not marked. The APM home passes all 24. Some Holodeck models are shown as stored; the red side panels of the Holodeck bathtub are its own material, not part of the annotation. Both halves use the same renderer, lighting, lens, camera path and camera distance; each half is rendered natively at 960 \u00d7 1080 pixels and the halves are placed side by side without scaling. Original models and their poses are preserved. Walls are cut at 1.2 m; ceiling lamps and wall- or ceiling-mounted models lying entirely or mostly above the cut are not drawn, the same rule for both halves. Floor finishes by room type, door-leaf angles, the white studio and the lighting are presentation choices.",
    "credits": "video/credits.txt"
  },
  {
    "id": "comparison-scenesmith",
    "group": "comparison",
    "title": "APM and SceneSmith",
    "caption": "Left: APM; right: SceneSmith, a scene released by its authors, so there is no shared brief; the APM home was chosen for a similar room program and area. The red mark shows a failed hard constraint from the paper\u2019s evaluation: the kitchen has an island with stools, a base-cabinet counter and a wine cooler but no sink, and there is no sink anywhere else in the home. This pair is selected to illustrate a failure, not its frequency; failure rates are in Table S1.",
    "file": "results/video/comparison-scenesmith.mp4",
    "poster": "results/video/comparison-scenesmith.jpg",
    "width": 1920,
    "height": 1080,
    "seconds": 10,
    "left": "APM",
    "right": "SceneSmith",
    "marks": [
      {
        "label": "kitchen has no sink",
        "check": "kitchen-has-sink",
        "count": 1
      }
    ],
    "notes": "SceneSmith supplies released scenes rather than generations for our briefs. The APM partner was chosen among the paper\u2019s 1,000 APM homes that pass all 24 hard constraints, for a room program close to the SceneSmith scene (living room, separate dining room and kitchen), a similar area (60.7 m\u00b2 against 64.6 m\u00b2) and a kitchen with an island, like the SceneSmith kitchen. The marked hard constraint fails in the paper's evaluation of this scene and again in a recheck of the rendered scene; the position of the mark is computed from the scene data, not placed by hand. The SceneSmith scene fails three other hard constraints, which are not marked. Both halves use the same renderer, lighting, lens, camera path and camera distance; each half is rendered natively at 960 \u00d7 1080 pixels and the halves are placed side by side without scaling. Original models and their poses are preserved. Walls are cut at 1.2 m; ceiling lamps and wall- or ceiling-mounted models lying entirely or mostly above the cut are not drawn, the same rule for both halves. Floor finishes by room type, door-leaf angles, the white studio and the lighting are presentation choices.",
    "credits": "video/credits.txt"
  }
];
