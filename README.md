<p align="center">

<!-- 🐍 SERPENT HEADER -->

<svg width="100%" height="220" viewBox="0 0 800 220" xmlns="http://www.w3.org/2000/svg">

  <rect width="800" height="220" fill="black"/>

  <!-- grid -->

  <g opacity="0.15" stroke="#00ff88">
    <line x1="0" y1="40" x2="800" y2="40"/>
    <line x1="0" y1="80" x2="800" y2="80"/>
    <line x1="0" y1="120" x2="800" y2="120"/>
    <line x1="0" y1="160" x2="800" y2="160"/>
  </g>

  <!-- snake -->

<path id="snakePath"
     d="M 0 110 Q 120 20, 240 110 T 480 110 T 720 110"
     fill="none"
     stroke="#00ff88"
     stroke-width="3"
     stroke-dasharray="12,8">

```
<animate attributeName="stroke-dashoffset"
         from="0" to="100"
         dur="2s"
         repeatCount="indefinite"/>
```

  </path>

  <!-- head -->

  <circle r="6" fill="#00ff88">
    <animateMotion dur="5s" repeatCount="indefinite">
      <mpath href="#snakePath"/>
    </animateMotion>
  </circle>

  <!-- eye -->

  <circle r="2" fill="red">
    <animateMotion dur="5s" repeatCount="indefinite">
      <mpath href="#snakePath"/>
    </animateMotion>
  </circle>

  <!-- title -->

<text x="50%" y="55%" text-anchor="middle"
     fill="#00ff88"
     font-size="28"
     font-family="monospace">
SERPENTGUARD :: WATCHING </text>

</svg>

</p>

---

<!-- 💻 TERMINAL SIMULATION -->

<div align="center">

```
> booting serpentguard...
> loading defense modules █████████░░░ 82%
> initializing scan engine...
> scanning ports: 21 22 80 443
> anomaly detected...
> tracing origin...
> injecting countermeasures...
> threat neutralized ✔
> system stable
> serpent status: ACTIVE 🐍
```

</div>

---

<!-- ⚡ GLITCH TEXT -->

<p align="center">
<b><code>SYSTEM ACTIVE // YOU ARE BEING OBSERVED</code></b>
</p>
