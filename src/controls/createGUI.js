// import { GUI } from 'lil-gui'
// import { EARTH_RADIUS, ORBIT_RADIUS,SIMULATION_STATES } from '../scene/physics.js'  
// import { Color } from 'three' // تأكد من استيراد Color

// const EARTH_ROTATION_FACTOR = (Math.PI * 2 / 86400) * 0.1
// const PANEL_ROTATION_FACTOR = 0.001
// const SATELLITE_SPEED_FACTOR = 1

// export function createGUI(earth, satellite, panels, camera, lights,simulationManager) {
//     const gui = new GUI({ title: 'Satellite Controls', width: 300 })
    
//     const state = {
//         earthSpeed: 100,
//         satelliteSpeed: 10000,
//         panelSpeed: 1,
//         timeScale: 1,
//         reset: () => resetControls(gui, state, camera, lights)  
//     }

   
//     // Speed controls
// const speedFolder = gui.addFolder('Speed Controls')
// const controllers = {
//     earthSpeed: speedFolder.add(state, 'earthSpeed', 1, 1000, 1).name('Earth Rotation'),
//     satelliteSpeed: speedFolder.add(state, 'satelliteSpeed', 1000, 50000, 100).name('Satellite Speed'),
//     panelSpeed: speedFolder.add(state, 'panelSpeed', 0.1, 5, 0.1).name('Panel Rotation'),
//     timeScale: speedFolder.add(state, 'timeScale', 0.1, 10, 0.1).name('Time Scale')
// }
// speedFolder.open()

// // Camera controls
// const cameraFolder = gui.addFolder('Camera Position')
// const camControllers = {
//     x: cameraFolder.add(camera.position, 'x', -200000, 200000, 1000).name('Position X'),
//     y: cameraFolder.add(camera.position, 'y', -200000, 200000, 1000).name('Position Y'),
//     z: cameraFolder.add(camera.position, 'z', -200000, 200000, 1000).name('Position Z'),
//     far: cameraFolder.add(camera, 'far', 1000, 500000, 10000).name('View Distance')
// }
// cameraFolder.open()

// // Light controls
// const lightFolder = gui.addFolder('Lighting')
// const lightControllers = {
//     sunIntensity: lightFolder.add(lights.directionalLight, 'intensity', 0, 5, 0.1).name('Sun Intensity'),
//     ambientIntensity: lightFolder.add(lights.ambientLight, 'intensity', 0, 3, 0.1).name('Ambient Light'),
//     sunColor: lightFolder.addColor({ color: lights.directionalLight.color.getHex() }, 'color')
//         .name('Sun Color')
//         .onChange(value => {
//             lights.directionalLight.color.set(value)
//         })
// }
//  lightFolder.open()

// // ⭐⭐ المجلد الجديد ⭐⭐ - تحكم بالمحاكاة
// const simulationFolder = gui.addFolder('🚀 تحكم بالمحاكاة')
// const simulationControllers = {
//     startLaunch: simulationFolder.add({ 
//         'بدء الإطلاق': () => simulationManager.setState(SIMULATION_STATES.LAUNCHING) 
//     }, 'بدء الإطلاق').name('🚀 بدء الإطلاق'),
    
//     setOrbiting: simulationFolder.add({ 
//         'وضع المدار': () => simulationManager.setState(SIMULATION_STATES.ORBITING) 
//     }, 'وضع المدار').name('🛰️ وضع المدار'),
    
//     resetSim: simulationFolder.add({ 
//         'إعادة الضبط': () => simulationManager.reset() 
//     }, 'إعادة الضبط').name('🔄 إعادة الضبط')
// }

// // إضافة عرض معلومات المحاكاة
// const simulationInfo = {
//     'الحالة': 'IDLE',
//     'السرعة': '0 km/s',
//     'الارتفاع': '0 km',
//     'التسارع': '0 m/s²'
// };

// simulationFolder.add(simulationInfo, 'الحالة').name('📊 الحالة').disable(true);
// simulationFolder.add(simulationInfo, 'السرعة').name('🚀 السرعة').disable(true);
// simulationFolder.add(simulationInfo, 'الارتفاع').name('📏 الارتفاع').disable(true);
// simulationFolder.add(simulationInfo, 'التسارع').name('⚡ التسارع').disable(true);

// simulationFolder.open() // فتح المجلد تلقائياً

// // Reset button
// gui.add(state, 'reset').name('Reset All')

// return {
//     gui,
//     simulationInfo,
//     controllers,
//     camControllers,
//     lightControllers,
//     simulationControllers,
//     state
// };

// function resetControls(gui, state, camera, lights) {
//     try {
//         const defaults = {
//             earthSpeed: 100,
//             satelliteSpeed: 10000,
//             panelSpeed: 1,
//             timeScale: 1
//         }

//         // 1. إعادة السرعات
//         Object.assign(state, defaults)
        
//         // 2. إعادة الكاميرا إلى الإعدادات الأصلية
//         const defaultCamX = 0
//         const defaultCamY = EARTH_RADIUS * 2
//         const defaultCamZ = EARTH_RADIUS * 4
//         const defaultCamFar = ORBIT_RADIUS * 10
        
//         camera.position.set(defaultCamX, defaultCamY, defaultCamZ) 
//         camera.lookAt(0, 0, 0)
//         camera.far = defaultCamFar
//         camera.updateProjectionMatrix()
        
//         // 3. إعادة الإضاءة إلى الإعدادات الأصلية  
//         const defaultSunIntensity = 3
//         const defaultAmbientIntensity = 2
//         const defaultSunColor = 0xffffff
        
//         lights.directionalLight.intensity = defaultSunIntensity
//         lights.ambientLight.intensity = defaultAmbientIntensity
        
//         // التأكد من أن color هو كائن Color وليس سلسلة نصية
//         if (typeof lights.directionalLight.color.set === 'function') {
//             lights.directionalLight.color.set(defaultSunColor)
//         } else {
//             // إذا كان color سلسلة نصية، نقوم بإنشاء كائن Color جديد
//             lights.directionalLight.color = new Color(defaultSunColor)
//         }
        
//         lights.directionalLight.position.set(10000, 10000, 10000)

//         // 4. تحديث صناديق الإدخال في الواجهة
//         if (state._controllers) {
//             // تحديث متحكمات السرعة
//             updateController(state._controllers.earthSpeed, state.earthSpeed)
//             updateController(state._controllers.satelliteSpeed, state.satelliteSpeed)
//             updateController(state._controllers.panelSpeed, state.panelSpeed)
//             updateController(state._controllers.timeScale, state.timeScale)

//             // تحديث متحكمات الكاميرا
//             updateController(state._controllers.camera.x, defaultCamX)
//             updateController(state._controllers.camera.y, defaultCamY)
//             updateController(state._controllers.camera.z, defaultCamZ)
//             updateController(state._controllers.camera.far, defaultCamFar)

//             // تحديث متحكمات الإضاءة
//             updateController(state._controllers.lights.sunIntensity, defaultSunIntensity)
//             updateController(state._controllers.lights.ambientIntensity, defaultAmbientIntensity)
//             updateController(state._controllers.lights.sunColor, defaultSunColor)
//         }
//     } catch (error) {
//         console.error('Error in resetControls:', error)
//     }
// }

// // دالة مساعدة لتحديث المتحكمات
// function updateController(controller, value) {
//     if (controller && typeof controller.setValue === 'function') {
//         controller.setValue(value)
//         if (typeof controller.updateDisplay === 'function') {
//             controller.updateDisplay()
//         }
//     }
// }


// // أضف عناصر التحكم بالحالات
// function createSimulationControls(gui, simulationManager) {
//     const folder = gui.addFolder('محاكاة الإطلاق');
    
//     folder.add({ startLaunch: () => simulationManager.setState(SIMULATION_STATES.LAUNCHING) }, 'startLaunch')
//         .name('بدء الإطلاق');
    
//     folder.add({ reset: () => simulationManager.reset() }, 'reset')
//         .name('إعادة الضبط');
    
//     folder.add({ setOrbiting: () => simulationManager.setState(SIMULATION_STATES.ORBITING) }, 'setOrbiting')
//         .name('وضع المدار');
// }





// }


// export function updateSimulation(guiState, earth, satellite, panels, angularSpeed, orbitRadius, elapsedTime, simulationData) {
//     // 1. تحديث معلومات المحاكاة إذا كانت متوفرة
//     if (simulationData) {
//         guiState.simulationInfo['الحالة'] = simulationData.state;
//         guiState.simulationInfo['السرعة'] = `${simulationData.velocity.toFixed(2)} km/s`;
//         guiState.simulationInfo['الارتفاع'] = `${simulationData.altitude.toFixed(0)} km`;
//         guiState.simulationInfo['التسارع'] = `${simulationData.acceleration.toFixed(2)} m/s²`;
        
       
//     }
    
//     // 2. التحكم في سرعة دوران الأرض (الباقي كما هو)
//     earth.rotation.y += (Math.PI * 2 / 86400) * guiState.state.earthSpeed * 0.01;
    
//     // 3. التحكم في الألواح الشمسية (الباقي كما هو)
//     panels[0].rotation.y += guiState.state.panelSpeed * 0.01;
//     panels[1].rotation.y -= guiState.state.panelSpeed * 0.01;
    
//     // 4. تحديث إعدادات الكاميرا (الباقي كما هو)
//     guiState.camControllers.x.updateDisplay();
//     guiState.camControllers.y.updateDisplay();
//     guiState.camControllers.z.updateDisplay();
//     guiState.camControllers.far.updateDisplay();
    
//     // 5. تحديث إعدادات الإضاءة (الباقي كما هو)
//     guiState.lightControllers.sunIntensity.updateDisplay();
//     guiState.lightControllers.ambientIntensity.updateDisplay();
    
//     // 6. إذا كان في حالة IDLE، نستمر في الدوران الزاوي القديم
//     if (!simulationData || simulationData.state === SIMULATION_STATES.IDLE) {
//         const speedFactor = guiState.state.satelliteSpeed;
//         satellite.parent.rotation.y = angularSpeed * elapsedTime * speedFactor;
//     }
    
//    // 7. تطبيق مقياس الوقت إذا كان في حالة IDLE أو LAUNCHING
// if (simulationData && simulationData.state !== SIMULATION_STATES.ORBITING) {
//     const timeScale = guiState.state.timeScale;
//     // استخدم timeScale في الحسابات بدلاً من تعديل الclock
//     earth.rotation.y += (Math.PI * 2 / 86400) * guiState.state.earthSpeed * 0.01 * timeScale;
//     panels[0].rotation.y += guiState.state.panelSpeed * 0.01 * timeScale;
//     panels[1].rotation.y -= guiState.state.panelSpeed * 0.01 * timeScale;
    
//     if (simulationData.state === SIMULATION_STATES.IDLE) {
//         const speedFactor = guiState.state.satelliteSpeed;
//         satellite.parent.rotation.y = angularSpeed * elapsedTime * speedFactor * timeScale;
//     }
// }
// }


import { GUI } from 'lil-gui'
import { EARTH_RADIUS, ORBIT_RADIUS, SIMULATION_STATES } from '../scene/physics.js'
import { Color } from 'three'

export function createGUI(earth, satellite, panels, camera, lights, simulationManager) {
    const gui = new GUI({ title: 'Satellite Controls', width: 300 })

    // حالة التحكم
    const state = {
        earthSpeed: 100,
        satelliteSpeed: 10000,
        panelSpeed: 1,
        timeScale: 1,
        reset: () => resetControls()
    }

    // مجلد سرعات
    const speedFolder = gui.addFolder('Speed Controls')
    const controllers = {
        earthSpeed: speedFolder.add(state, 'earthSpeed', 1, 1000, 1).name('Earth Rotation'),
        satelliteSpeed: speedFolder.add(state, 'satelliteSpeed', 1000, 50000, 100).name('Satellite Speed'),
        panelSpeed: speedFolder.add(state, 'panelSpeed', 0.1, 5, 0.1).name('Panel Rotation'),
        timeScale: speedFolder.add(state, 'timeScale', 0.1, 10, 0.1).name('Time Scale')
    }
    speedFolder.open()

    // مجلد الكاميرا
    const cameraFolder = gui.addFolder('Camera Position')
    const camControllers = {
        x: cameraFolder.add(camera.position, 'x', -200000, 200000, 1000).name('Position X'),
        y: cameraFolder.add(camera.position, 'y', -200000, 200000, 1000).name('Position Y'),
        z: cameraFolder.add(camera.position, 'z', -200000, 200000, 1000).name('Position Z'),
        far: cameraFolder.add(camera, 'far', 1000, 500000, 10000).name('View Distance')
    }
    cameraFolder.open()

    // مجلد الإضاءة
    const lightFolder = gui.addFolder('Lighting')
    const lightControllers = {
        sunIntensity: lightFolder.add(lights.directionalLight, 'intensity', 0, 5, 0.1).name('Sun Intensity'),
        ambientIntensity: lightFolder.add(lights.ambientLight, 'intensity', 0, 3, 0.1).name('Ambient Light'),
        sunColor: lightFolder.addColor({ color: lights.directionalLight.color.getHex() }, 'color')
            .name('Sun Color')
            .onChange(value => lights.directionalLight.color.set(value))
    }
    lightFolder.open()

    // مجلد التحكم بالمحاكاة
    const simulationFolder = gui.addFolder('🚀 Simulation Control')
    const simulationInfo = {
        'الحالة': 'IDLE',
        'السرعة': '0 km/s',
        'الارتفاع': '0 km',
        'التسارع': '0 m/s²'
    }

    simulationFolder.add({ startLaunch: () => simulationManager.setState(SIMULATION_STATES.LAUNCHING) }, 'startLaunch').name('🚀 Start Launch')
    simulationFolder.add({ setOrbiting: () => simulationManager.setState(SIMULATION_STATES.ORBITING) }, 'setOrbiting').name('🛰️ Set Orbit')
    simulationFolder.add({ resetSim: () => simulationManager.reset() }, 'resetSim').name('🔄 Reset Simulation')

    // عرض معلومات المحاكاة
    simulationFolder.add(simulationInfo, 'الحالة').name('📊 State').listen()
    simulationFolder.add(simulationInfo, 'السرعة').name('🚀 Velocity').listen()
    simulationFolder.add(simulationInfo, 'الارتفاع').name('📏 Altitude').listen()
    simulationFolder.add(simulationInfo, 'التسارع').name('⚡ Acceleration').listen()

    simulationFolder.open()

    // زر إعادة الضبط العام
    gui.add(state, 'reset').name('Reset All')

    function resetControls() {
        // Reset camera
        camera.position.set(0, EARTH_RADIUS * 2, EARTH_RADIUS * 4)
        camera.lookAt(0, 0, 0)
        camera.far = ORBIT_RADIUS * 10
        camera.updateProjectionMatrix()

        // Reset lights
        lights.directionalLight.intensity = 3
        lights.ambientLight.intensity = 2
        lights.directionalLight.color.set(0xffffff)
        lights.directionalLight.position.set(10000, 10000, 10000)

        // Reset state
        state.earthSpeed = 100
        state.satelliteSpeed = 10000
        state.panelSpeed = 1
        state.timeScale = 1

        simulationManager.reset()
    }

    return {
        gui,
        state,
        controllers,
        camControllers,
        lightControllers,
        simulationInfo
    }
}

// تحديث الواجهة أثناء المحاكاة
export function updateSimulation(guiState, earth, satellite, panels, angularSpeed, orbitRadius, elapsedTime, simulationData) {
    if (!guiState || !simulationData) return

    // تحديث القيم المعروضة
    guiState.simulationInfo['الحالة'] = simulationData.state
    guiState.simulationInfo['السرعة'] = simulationData.velocity.toFixed(2) + ' km/s'
    guiState.simulationInfo['الارتفاع'] = simulationData.altitude.toFixed(0) + ' km'
    guiState.simulationInfo['التسارع'] = simulationData.acceleration.toFixed(2) + ' m/s²'

    // دوران الأرض
    earth.rotation.y += (Math.PI * 2 / 86400) * guiState.state.earthSpeed * 0.01

    // دوران الألواح الشمسية
    panels[0].rotation.y += guiState.state.panelSpeed * 0.01
    panels[1].rotation.y -= guiState.state.panelSpeed * 0.01

    // دوران القمر في حالة IDLE
    if (simulationData.state === SIMULATION_STATES.IDLE) {
        satellite.parent.rotation.y = angularSpeed * elapsedTime * guiState.state.satelliteSpeed
    }
}
