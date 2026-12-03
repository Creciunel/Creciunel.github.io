---
title: "QCM - Quartz Crystal Microbalance for PVD Thickness Monitoring"
summary: "ESP32-S3-based QCM for real-time PVD thickness monitoring, with custom PCB and desktop app."
date: 2025-05-01T09:00:00+03:00

tags:
  - Embedded Systems
  - ESP32-S3
  - PCB Design
  - QCM
  - PVD Deposition
  - Hardware Development
  - Desktop App

links:
  - icon: microchip
    icon_pack: fas
    name: QCM Project Repository
    url: "https://creciunel.github.io/projects/qcm/"

math: true
toc: false
---



{{< project-timeline >}}

  <nav class="tl-nav">
    <a href="#stage-1" class="tl-nav-item">
      <span class="tl-nav-date">May 2025</span>
      <span class="tl-nav-title">Conception</span>
    </a>
    <a href="#stage-2" class="tl-nav-item">
      <span class="tl-nav-date">June - July 2025</span>
      <span class="tl-nav-title">Validation</span>
    </a>
    <a href="#stage-3" class="tl-nav-item">
      <span class="tl-nav-date">August 2025</span>
      <span class="tl-nav-title">Hardware Realization</span>
    </a>
    <a href="#stage-4" class="tl-nav-item">
      <span class="tl-nav-date">September 2025</span>
      <span class="tl-nav-title">Software & Ecosystem</span>
    </a>
    <a href="#stage-5" class="tl-nav-item">
      <span class="tl-nav-date">Testing</span>
      <span class="tl-nav-title">Results</span>
    </a>
  </nav>

  <section id="stage-1" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-lightbulb"></i> May 2025 • Stuttgart</span>
    <h3 class="timeline-heading">Project Conception & Goal</h3>
    <p class="timeline-desc">
      Initiated the QCM project in Stuttgart with the core objective of building a precise quartz crystal microbalance device capable of measuring the thickness of metal layers deposited via PVD technology.
    </p>
  </section>

  <section id="stage-2" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-wave-square"></i> June - July 2025 • Validation</span>
    <h3 class="timeline-heading">Oscilloscope Testing & Circuit Design</h3>
    <p class="timeline-desc">
      Conducted initial oscillator circuit tests using an oscilloscope without an MCU. Designed the oscillator schematic using the SN74LVC1G04DCKR driver for accurate frequency measurement.
    </p>
    {{< gallery-pro images="first-prototype-testing.jpg, oscilloscope-signal.jpg" >}}
  </section>

  <section id="stage-3" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-microchip"></i> August 2025 • Hardware Realization</span>
    <h3 class="timeline-heading">PCB Ordering & ESP32-S3 Integration</h3>
    <p class="timeline-desc">
      Selected the ESP32-S3 microcontroller to handle data processing and integrated the SN74LVC1G04 driver. Ordered the custom PCB from JLCPCB and verified mechanical dimensions and 3D models.
    </p>
    {{< gallery-pro images="Schematic_Oscilant_Circuit.svg, PCB_QCM.png, 3d-viewer.gif" >}}
  </section>

  <section id="stage-4" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-desktop"></i> September 2025 • Software & Ecosystem</span>
    <h3 class="timeline-heading">Desktop Application & Bootcamp</h3>
    <p class="timeline-desc">
      Developed the desktop application interface (by Andrei Copaceanu) to visualize frequency shifts and layer thickness. Participated in the <a href="https://creciunel.github.io/blog/1health-biotech-bootcamp/" target="_blank">1health Biotech Bootcamp</a> to showcase technical implementations.
    </p>
    {{< gallery-pro images="Desktop_App.png, ../../blog/1health-biotech-bootcamp/Diploms2.jpg" >}}
  </section>

  <section id="stage-5" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-flask"></i> Testing & Results</span>
    <h3 class="timeline-heading">Prototype Assembly & Final Testing</h3>
    <p class="timeline-desc">
      Assembled the physical prototype, tested crystal oscillation performance with the custom hardware board, and validated overall system integration.
    </p>
    {{< gallery-pro images="device.jpg" >}}
  </section>

{{< /project-timeline >}}