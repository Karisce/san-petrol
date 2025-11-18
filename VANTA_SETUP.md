# 🌍 Vanta.js Background Animado - SanPetrol

## Instalación

```bash
npm install vanta three
```

## Opción 1: GLOBE (Recomendada para Petroleras)

Efecto de globo 3D giratorio - perfecto para empresas petroleras internacionales

### Crear componente VantaGlobe.tsx

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

export default function VantaGlobe() {
  const vantaRef = useRef<HTMLDivElement>(null)
  const [vantaEffect, setVantaEffect] = useState<any>(null)

  useEffect(() => {
    if (!vantaEffect && vantaRef.current) {
      import('vanta/dist/vanta.globe.min').then((GLOBE) => {
        setVantaEffect(
          GLOBE.default({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0x009ba8,        // Turquesa SanPetrol
            color2: 0x007580,       // Turquesa dark
            backgroundColor: 0xffffff,
            size: 0.80,
            opacity: 0.8,
          })
        )
      })
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy()
    }
  }, [vantaEffect])

  return <div ref={vantaRef} className="absolute inset-0 -z-10" />
}
```

### Uso en HeaderBlock.tsx

```tsx
import VantaGlobe from './VantaGlobe'

// Dentro del section:
<section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50/30 to-white">
  <VantaGlobe />
  {/* resto del contenido */}
</section>
```

---

## Opción 2: NET (Red de conexiones)

Efecto de red 3D conectada - muy tecnológico

### Crear componente VantaNet.tsx

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

export default function VantaNet() {
  const vantaRef = useRef<HTMLDivElement>(null)
  const [vantaEffect, setVantaEffect] = useState<any>(null)

  useEffect(() => {
    if (!vantaEffect && vantaRef.current) {
      import('vanta/dist/vanta.net.min').then((NET) => {
        setVantaEffect(
          NET.default({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0x009ba8,
            backgroundColor: 0xffffff,
            points: 8.0,
            maxDistance: 20.0,
            spacing: 16.0,
          })
        )
      })
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy()
    }
  }, [vantaEffect])

  return <div ref={vantaRef} className="absolute inset-0 -z-10" />
}
```

---

## Opción 3: WAVES (Ondas fluidas)

Efecto de ondas - como fluidos petroleros

### Crear componente VantaWaves.tsx

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

export default function VantaWaves() {
  const vantaRef = useRef<HTMLDivElement>(null)
  const [vantaEffect, setVantaEffect] = useState<any>(null)

  useEffect(() => {
    if (!vantaEffect && vantaRef.current) {
      import('vanta/dist/vanta.waves.min').then((WAVES) => {
        setVantaEffect(
          WAVES.default({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0x009ba8,
            shininess: 30.0,
            waveHeight: 15.0,
            waveSpeed: 0.75,
            zoom: 0.85,
          })
        )
      })
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy()
    }
  }, [vantaEffect])

  return <div ref={vantaRef} className="absolute inset-0 -z-10" />
}
```

---

## 🎨 Personalización Colores SanPetrol

```tsx
// Turquesa principal
color: 0x009ba8,

// Turquesa oscuro
color2: 0x007580,

// Fondo blanco
backgroundColor: 0xffffff,
```

---

## 📱 Performance

- Vanta.js es ligero y optimizado
- Usa WebGL para renderizado eficiente
- Se desactiva automáticamente en dispositivos de bajo rendimiento
- Compatible con todos los navegadores modernos

---

## 🔧 Ajustes Recomendados

### Para Hero Section
- Opacidad: 0.6 - 0.8 (para no opacar el contenido)
- Scale: 0.8 - 1.0
- Mouse controls: true (interactivo)

### Para Full Background
- Opacidad: 1.0
- Usa z-index negativo
- Añade overlay oscuro si es necesario

---

## 🎯 Recomendación Final

**GLOBE** es la mejor opción para SanPetrol porque:
- ✅ Representa presencia internacional
- ✅ Look profesional y corporativo
- ✅ No distrae del contenido
- ✅ Perfecto para empresas petroleras
- ✅ Fácil de implementar

Después de instalar, simplemente importa el componente en HeaderBlock.tsx y ajusta los colores al turquesa de SanPetrol.
