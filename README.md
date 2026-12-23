# ROOM: A Physics-Based Continuum Robot Simulator for Photorealistic Medical Datasets Generation

![From a CT scan to the segmented airways, their mesh and skeleton, rendered endoscope views and the robot simulation](assets/pipeline.webp)

[Project page](https://salvatoreesposito.com/room/) · [Paper](https://arxiv.org/abs/2509.13177) ·
[Video](https://www.youtube.com/watch?v=N92expBqy0U) · ICRA 2026

Salvatore Esposito, Matías Mattamala, Daniel Rebain, Francis Xiatian Zhang, Kevin Dhaliwal, Mohsen Khadem,
Subramanian Ramamoorthy

ROOM (Realistic Optical Observation in Medicine) turns the CT scan of a patient into training data for robotic
bronchoscopy, the examination of the airways with a thin flexible camera. It reconstructs the airways, moves a
simulated robot through them, and renders what its camera would see. Patient safety, ethical review and cost
limit how much real data can be collected, whereas ROOM generates images with depth and camera poses for any CT scan.

This repository contains the **project page**. The ROOM software is not publicly available.

## How it works

**1. Airway reconstruction.** We segment the airways in the CT scan with
[TotalSegmentator](https://github.com/wasserth/TotalSegmentator) and convert them into a closed surface mesh.

**2. Camera paths.** We extract the medial axis of the airways, which runs through the middle of every branch. It
gives paths that do not touch the walls, and we sample them more densely at bifurcations and sharp bends.

**3. Robot simulation.** The bronchoscope is a cable-driven continuum robot that bends, rotates and moves forward.
PyBullet simulates its contact and friction with the airway walls, and we add control delays and actuation errors.

**4. Rendering.** Blender renders each view by path tracing, with a light at the tip of the scope and materials that
resemble tissue. We then add noise with the same frequency spectrum as real bronchoscopy images.

## Generated data

Every frame is stored with its timestamp and robot configuration.

| Data | Content |
|---|---|
| Colour images | 600 × 600 pixels, with realistic sensor noise |
| Depth | metric depth for every pixel |
| Surface normals | orientation of the airway wall |
| Optical flow | motion between consecutive frames |
| Point clouds | 3D points of each view |
| Camera | poses and calibration |
| Anatomy | airway mesh and medial axis |

## Results

We fine-tuned three depth estimation models on ROOM data and tested them on a separate bronchoscopy dataset, recorded
in a phantom with known depth. All three improved (Table III of the paper, ten image and depth pairs).

| Model | Mean depth error before (mm) | After (mm) | Accurate pixels before (%) | After (%) |
|---|---|---|---|---|
| UniDepth | 8.0 | **4.0** | 19.77 | **59.87** |
| Depth Anything V2 | 20.0 | **15.0** | 42.15 | **55.42** |
| BREA-Depth | 14.0 | **13.0** | 65.39 | **67.70** |

A pixel counts as accurate if the predicted and true depth differ by a factor of less than 1.25. The paper also uses
ROOM to compare methods for camera pose estimation, and shows a navigation example.

## Limitations

The reconstruction depends on the quality of the CT scan and can fail for airways with severe blockages or unusual
shapes. The airway walls do not deform, and breathing is not simulated.

## Citation

```bibtex
@inproceedings{esposito2026room,
  title     = {{ROOM}: A Physics-Based Continuum Robot Simulator for Photorealistic Medical Datasets Generation},
  author    = {Esposito, Salvatore and Mattamala, Mat{\'\i}as and Rebain, Daniel and Zhang, Francis Xiatian
               and Dhaliwal, Kevin and Khadem, Mohsen and Ramamoorthy, Subramanian},
  booktitle = {2026 IEEE International Conference on Robotics and Automation (ICRA)},
  year      = {2026}
}
```
