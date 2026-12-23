# ROOM: A Physics-Based Continuum Robot Simulator for Photorealistic Medical Datasets Generation

![From a CT scan to the segmented airways, their mesh and skeleton, rendered endoscope views and the robot simulation](assets/pipeline.webp)

[Project page](https://salvatoreesposito.com/room/) · [Paper](https://arxiv.org/abs/2509.13177) ·
[Video](https://www.youtube.com/watch?v=N92expBqy0U) · ICRA 2026

Salvatore Esposito, Matías Mattamala, Daniel Rebain, Francis Xiatian Zhang, Kevin Dhaliwal, Mohsen Khadem,
Subramanian Ramamoorthy

ROOM (Realistic Optical Observation in Medicine) turns a CT scan into training data for robotic bronchoscopy, the
examination of the airways with a thin flexible camera. It builds a 3D model of the airways, moves a simulated robot
through them, and renders what its camera would see. Patient safety, ethical review and cost limit how much real data
can be collected. ROOM also gives the depth and the camera position for each image.

This repository contains the **project page**. The ROOM software is not publicly available.

## How it works

**1. Airway model.** We mark the airways in the CT scan with
[TotalSegmentator](https://github.com/wasserth/TotalSegmentator) and turn them into a closed surface.

**2. Camera path.** The camera follows the line through the middle of the airways, which keeps it away from the walls.
We take more images where the airways branch or bend.

**3. Robot.** The bronchoscope is modelled as a flexible robot that is moved by cables. It bends, turns and moves
forward, and PyBullet simulates how it touches the airway walls. We add delays and errors to its movements, because
real robots have them.

**4. Images.** Blender renders what the camera sees, with a light at the tip of the bronchoscope. We then add noise
that matches the noise in real bronchoscopy images.

## Data

ROOM stores the following data for each image, together with the time and the position of the robot.

| Data | Content |
|---|---|
| Image | colour, 600 × 600 pixels |
| Depth | distance to the airway wall for each pixel |
| Surface normals | direction in which the airway wall faces |
| Optical flow | movement of each pixel between two images |
| Point cloud | the visible wall as 3D points |
| Camera | position, orientation and calibration |

The airway surface and its middle line are stored once for each patient.

## Results

We trained three existing models for depth estimation further on ROOM data. We then tested them on images from another
dataset, which were recorded in a physical model of the airways with known depth. All three models improved.

| Model | Depth error before (mm) | After (mm) | Correct pixels before (%) | After (%) |
|---|---|---|---|---|
| UniDepth | 8.0 | **4.0** | 19.77 | **59.87** |
| Depth Anything V2 | 20.0 | **15.0** | 42.15 | **55.42** |
| BREA-Depth | 14.0 | **13.0** | 65.39 | **67.70** |

A pixel counts as correct if the estimated depth is within a factor of 1.25 of the true depth. The values are from
Table III of the paper and were measured on ten images.

## Limitations

The airway model depends on the quality of the CT scan. It can fail when airways are blocked or have an unusual shape.
The airway walls do not deform, and breathing is not simulated.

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
