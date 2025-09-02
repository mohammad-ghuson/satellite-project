import * as THREE from 'three'
import { EARTH_RADIUS } from './physics.js'

export function createEarth() {
    const textureLoader = new THREE.TextureLoader()
    const earthTexture = textureLoader.load(
        '/textures/earth.jpg',
        () => console.log('Earth texture loaded successfully'),
        undefined,
        (error) => {
            console.error('Earth texture failed:',error)
        }
        
        )

    const earthGeometry = new THREE.SphereGeometry(EARTH_RADIUS, 128, 128)
    const earthMaterial = new THREE.MeshStandardMaterial({ 
        //color:0xff0000,
        map: earthTexture,
        metalness: 0.3,
        roughness: 0.8,
        envMapIntensity: 0.5
    })

    
    const earth = new THREE.Mesh(earthGeometry, earthMaterial)
    earth.rotation.x = Math.PI / 7.7  // ميل محوري 23.5 درجة
    return earth
}
