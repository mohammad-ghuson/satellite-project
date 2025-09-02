import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

import { createEarth } from './scene/createEarth.js'
import { createSatellite } from "./scene/createSatellite.js"
//import { angularSpeed , r_scene } from "./scene/physics.js"
//import { createCamera } from './renderer/camera.js'
//import { createRenderer } from './renderer/renderer.js'
import { ORBIT_RADIUS,ANGULAR_SPEED,EARTH_RADIUS, SIMULATION_STATES  } from './scene/physics.js'
import { setBackground } from "./scene/setBackground.js"
//import { addStars } from './scene/addStars.js'
import { createGUI , updateSimulation } from './controls/createGUI.js'

import { SimulationManager } from './simulation/simulationManager.js';

console.log('قيم الفيزياء:')
console.log('نصف قطر الأرض:', EARTH_RADIUS)
console.log('نصف قطر المدار:', ORBIT_RADIUS)
// console.log('حجم القمر:', SATELLITE_SIZE)
console.log('السرعة الزاوية:', ANGULAR_SPEED)
//console.log('📊 النسبة الفيزيائية الدقيقة:')
//console.log('حجم القمر الحقيقي:', SATELLITE_REAL_SIZE_M, 'متر')
//console.log('حجم القمر في المشهد:', SATELLITE_SIZE, 'وحدات')
//console.log('نسبة القمر إلى الأرض:', (SATELLITE_SIZE / EARTH_RADIUS * 100).toFixed(6), '%')




// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Background
setBackground(scene)


// Earth 
const earth = createEarth()
scene.add(earth)


// Satellite and orbit 
const { orbitGroup, satellite,panels } = createSatellite()
scene.add(orbitGroup)

// إنشاء مدير المحاكاة بعد تعريف satellite و earth
const simulationManager = new SimulationManager(satellite, earth);

console.log('عدد العناصر في المشهد:', scene.children.length)
console.log('الأرض موجودة:', scene.children.includes(earth))
console.log('المجموعة المدارية موجودة:', scene.children.includes(orbitGroup))

console.log('موقع الأرض:', earth.position)
console.log('موقع مجموعة المدار:', orbitGroup.position)
console.log('موقع القمر:', satellite.position)

// Lights
const  directionalLight=new THREE.DirectionalLight(0xffffff,3)
directionalLight.position.set(10000 , 10000 , 10000)
scene.add(directionalLight)

const ambientLight = new THREE.AmbientLight(0x404040, 2)
scene.add(ambientLight)

const lights = {
    directionalLight: directionalLight,
    ambientLight: ambientLight
}



// Sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

// Camera
const camera = new THREE.PerspectiveCamera(60, sizes.width / sizes.height, 0.1, ORBIT_RADIUS * 5)
camera.position.set(0, EARTH_RADIUS * 2, EARTH_RADIUS * 4)
camera.lookAt(0, 0, 0)
scene.add(camera)
camera.near = 0.1
camera.far = ORBIT_RADIUS * 10
camera.updateProjectionMatrix()





// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true
controls.enableZoom=true
controls.dampingFactor = 0.05
// controls.screenSpacePanning = false
controls.minDistance = EARTH_RADIUS * 2
controls.maxDistance = ORBIT_RADIUS * 3 
controls.maxPolarAngle = Math.PI * 0.49

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Resize 
window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})





const guiState = createGUI(earth, satellite, panels, camera, lights,simulationManager)


// Animate
 const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime();
    const deltaTime = clock.getDelta();

    // تحديث المحاكاة بناء على الحالة
    const simulationData = simulationManager.update(deltaTime, elapsedTime);

    // تحديث الأرض (الدوران البطيء)
    earth.rotation.y += (Math.PI * 2 / 86400) * 3600 * 0.01;

    // تحديث الألواح الشمسية (إذا كانت في المدار)
    if (simulationData && simulationData.state === SIMULATION_STATES.ORBITING) {
        panels[0].rotation.y += 0.01;
        panels[1].rotation.y -= 0.01;
    }

      // تحقق من الحركة
      if (simulationData) {
        console.log('الحالة:', simulationData.state, 
                    'الارتفاع:', simulationData.altitude.toFixed(0), 'km',
                    'السرعة:', simulationData.velocity.toFixed(2), 'km/s');
    }
    // تحديث الـ GUI بالمعلومات الجديدة
    updateSimulation(guiState, earth, satellite, panels, ANGULAR_SPEED, ORBIT_RADIUS, elapsedTime, simulationData);

    // Render
    renderer.render(scene, camera);
    controls.update();

    // Call tick again on the next frame
    window.requestAnimationFrame(tick);
}
tick()
console.log('الموقع الابتدائي للقمر:', satellite.position);
console.log('الموقع بعد التهيئة:', satellite.position);
console.log('نصف قطر الأرض:', EARTH_RADIUS);
console.log('نصف قطر المدار:', ORBIT_RADIUS);

