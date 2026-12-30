---
title: Tokyo Tech Master Thesis
layout: bilingual
parent: Experience
nav_order: 7
period: "2020-2022"
affiliation: Tokyo Institute of Technology (now Science Tokyo)
affiliation_logo: https://commons.wikimedia.org/wiki/Special:FilePath/Tokyo_Institute_of_Technology_symbol.svg
---

## Odor Source Localization in Obstacle Regions Using Switching Planning Algorithms with a Switching Framework

<div style="text-align: justify">Odor source localization (OSL) robots are crucial for rescuing teams dealing with hazardous chemical plumes. Constructing the dispersion model of the odor plume for probabilistic odor source search algorithms is difficult due to the complex environment. In this study, I simplified the environment into sub-environments with different resolutions and proposed a framework that alternates between Infotaxis and Dijkstra algorithms to navigate the agent. This improved the success rate and reduced the average moving steps. Our implementation on an autonomous mobile robot verified its effectiveness. </div>

**Problem statements**:
* Finding gas source in obstacle region.
* Conventional algorithm such as Infotaxis is uneffective in obstacle region.
* Overcome deadlock in areas where gas concentraion is high.


### Images and Results:
<center>
  <img src="/assets/images/cpt.jpg" alt="Robot" width="600"/>
  <p>Environment are divided into sub-area and robot switch planning algorithms base on gas detection history and environment geometry</p>
</center>

<br>

<div style="text-align: center;">
  <video width="600" height="337" controls>
    <source src="/assets/images/master.mp4" type="video/mp4">
  </video>
   <p>Implementation of the switch planning algorithms framework in odor source localization.</p>
</div>

<br>

<div style="text-align: center;">
  <video width="600" height="337" controls>
    <source src="/assets/images/master2.mp4" type="video/mp4">
  </video>
   <p>Switch planning algorithms in more complex environment.</p>
</div>

### Additional Information:
**Location**: Kurabayashi Laboratory, Tokyo Institute of Technology, Japan.  
**Date**: From 2020 October to 2022 September.  
**Context**: This is my Master's graduation thesis at Tokyo Institute of Technology.  
**Publications**: [Luong et al. (2023)](https://www.mdpi.com/1424-8220/23/3/1140), [Luong et al. (2024)](https://doi.org/10.1080/18824889.2024.2374569).
