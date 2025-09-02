import * as THREE from 'three'
import { ORBIT_RADIUS } from './physics.js'

export function addStars(scene) {
    const starCount = 5000 
    const spread = ORBIT_RADIUS*15 

    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)
    const sizes = new Float32Array(starCount)

    

    // إنشاء النجوم بأنماط مختلفة
    for (let i = 0; i < starCount; i++) {
        const ix = i * 3
        
        // توزيع النجوم في كل الاتجاهات (كرة كبيرة)
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos((Math.random() - 0.5) * 2)
        const radius = spread * (0.8 + Math.random() * 0.4)
        
        positions[ix + 0] = radius * Math.sin(phi) * Math.cos(theta)
        positions[ix + 1] = radius * Math.sin(phi) * Math.sin(theta)
        positions[ix + 2] = radius * Math.cos(phi)

        // ألوان طبيعية للنجوم
        const starType = Math.random()
        if (starType < 0.6) {
            // نجوم زرقاء/بيضاء (شابة)
            colors[ix + 0] = 0.8 + Math.random() * 0.2
            colors[ix + 1] = 0.8 + Math.random() * 0.2
            colors[ix + 2] = 1.0
        } else if (starType < 0.85) {
            // نجوم صفراء (مثل الشمس)
            colors[ix + 0] = 1.0
            colors[ix + 1] = 0.9 + Math.random() * 0.1
            colors[ix + 2] = 0.7 + Math.random() * 0.2
        } else {
            // نجوم حمراء (عجوز)
            colors[ix + 0] = 1.0
            colors[ix + 1] = 0.6 + Math.random() * 0.2
            colors[ix + 2] = 0.6 + Math.random() * 0.2
        }

        // أحجام مختلفة - بعض النجوم اللامعة أكبر
        sizes[i] = Math.random() < 0.1 ? 
                  Math.random() * 2 + 1.5 :  // نجوم لامعة كبيرة
                  Math.random() * 1.2 + 0.3 // نجوم عادية
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.PointsMaterial({
        size: 1.5,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })

    const stars = new THREE.Points(geometry, material)
    scene.add(stars)

    // إضافة تأثير توهج خفيف
    const glowGeometry = new THREE.SphereGeometry(ORBIT_RADIUS * 15, 32, 32)
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0x224466,
        transparent: true,
        opacity: 0.02,
        side: THREE.BackSide
    })
    
    const glow = new THREE.Mesh(glowGeometry, glowMaterial)
    scene.add(glow)

    console.log(' Realistic galaxy created with', starCount, 'stars')
}