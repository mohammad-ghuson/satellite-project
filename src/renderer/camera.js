import * as THREE from 'three'
import { EARTH_RADIUS , ORBIT_RADIUS } from '../scene/physics.js'
import { scene } from '../scene/scene.js'

export function createCamera(sizes) {
    const camera = new THREE.PerspectiveCamera(60, sizes.width / sizes.height, 0.1, ORBIT_RADIUS * 5)
    camera.position.set(0, EARTH_RADIUS * 2, EARTH_RADIUS * 4)
    camera.lookAt(0, 0, 0)
    scene.add(camera)
    camera.near = 0.1
    camera.far = ORBIT_RADIUS * 10
    camera.updateProjectionMatrix()
    return camera
}
