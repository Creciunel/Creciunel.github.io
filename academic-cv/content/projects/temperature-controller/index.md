---
title: "Temperature Controller"
summary: "Real-time temperature controller using ESP32 and FreeRTOS, with a web-based UI for live data and control."
date: 2023-10-26T12:00:00+03:00

tags:
  - ESP32
  - FreeRTOS
  - PID
  - PCB Design
  - ESPAsyncWebServer

links:
  - icon: github
    icon_pack: fab
    name: View on GitHub
    url: https://github.com/NCMST/Temperature_Control/

math: true
toc: false
---



{{< project-timeline >}}

  <nav class="tl-nav">
    <a href="#stage-1" class="tl-nav-item">
      <span class="tl-nav-date">Legacy Setup</span>
      <span class="tl-nav-title">Lab Challenge</span>
    </a>
    <a href="#stage-2" class="tl-nav-item">
      <span class="tl-nav-date">Iterations 1 & 2</span>
      <span class="tl-nav-title">Hardware</span>
    </a>
    <a href="#stage-3" class="tl-nav-item">
      <span class="tl-nav-date">Manufacturing</span>
      <span class="tl-nav-title">PCB Fabrication</span>
    </a>
    <a href="#stage-4" class="tl-nav-item">
      <span class="tl-nav-date">Embedded</span>
      <span class="tl-nav-title">Firmware</span>
    </a>
    <a href="#stage-5" class="tl-nav-item">
      <span class="tl-nav-date">Application</span>
      <span class="tl-nav-title">ZnO Oxidation</span>
    </a>
  </nav>

  <section id="stage-1" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-exclamation-triangle"></i> Lab Challenge • Legacy Setup</span>
    <h3 class="timeline-heading">Manual Thermal Oxidation Limitations</h3>
    <p class="timeline-desc">
      Semiconductor nanostructure synthesis required strict thermal profiles. The original 800W thermal reactor operated with manual LATR autotransformer control and no closed-loop feedback, leading to human error and inconsistent soak times.
    </p>
    {{< gallery-pro images="TermalReactor2.jpg, TermalReactor.jpg, InitialTemperatureMasurment.jpg" >}}
  </section>

  <section id="stage-2" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-tools"></i> Hardware Iteration 1 & 2</span>
    <h3 class="timeline-heading">Perfboard Prototyping & In-House Etching</h3>
    <p class="timeline-desc">
      Engineered Prototypes 1 & 1B on perfboard to validate zero-crossing triac drivers and thermocouple conditioning. Designed and etched Prototype No. 2 double-sided PCB in-house via thermal toner transfer to reduce analog noise.
    </p>
    {{< gallery-pro images="PrototipeNr1A.jpg, prototipN1B.jpg, PrototipeNr2LUTCuperLayer.jpg, PrototipeNr2.jpg, PrototipeNr2display.jpg" >}}
  </section>

  <section id="stage-3" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-microchip"></i> Manufacturing Phase</span>
    <h3 class="timeline-heading">Galvanic Isolation & JLCPCB Fabrication</h3>
    <p class="timeline-desc">
      Designed an industrial-grade PCB manufactured by JLCPCB. Features full galvanic optocoupler isolation decoupling high-voltage 800W AC mains power from the low-voltage DC microcontroller section.
    </p>
    {{< gallery-pro images="Schematic_termicControl-for-fabrication_2026-06-11.png, PCB_PCB_termicControl-copy_2026-06-11.png, Photo-View_2026-06-11.svg" >}}
  </section>

  <section id="stage-4" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-code"></i> Embedded Firmware</span>
    <h3 class="timeline-heading">FreeRTOS Dual-Core & Async Web Dashboard</h3>
    <p class="timeline-desc">
      Leveraged ESP32 dual cores: Core 0 executes deterministic 100ms PID control tasks and PWM firing; Core 1 hosts ESPAsyncWebServer streaming live temperature WebSockets, online tuning, and CSV data downloads.
    </p>
    {{< gallery-pro images="featured.jpg, main-windows.png, Setting_page.png, csv-page.png" >}}
  </section>

  <section id="stage-5" class="tl-detail">
    <span class="timeline-tag"><i class="fas fa-atom"></i> Practical Application</span>
    <h3 class="timeline-heading">Zinc Oxide (ZnO) Thermal Oxidation</h3>
    <p class="timeline-desc">
      Achieved precise $2Zn + O_2 \xrightarrow{\Delta T > 400^\circ C} 2ZnO$ thermal oxidation profiles. Tight PID regulation prevents structural defects and ensures reproducible wide-bandgap nanostructures.
    </p>
  </section>

{{< /project-timeline >}}

---

## Interactive Atomic Oxidation Simulation

{{< the-atomic-lab >}}

---

## Related Publications

* **[Thermal Treatment Control Systems](/publications/zinc-thermal-treatment-control/):** Remote-controlled temperature setup optimized for Zinc foil oxidation.
* **[Physics of Materials](/publications/pm8-conference/):** Optimized embedded solution designed to automate thermal treatment.
* **[Porous Gallium Oxide Nanostructures](/publications/porous-gallium-oxide-gap/):** Thermal oxidation methodology applied to wide-bandgap semiconductors ($GaP$ to $Ga_2O_3$).