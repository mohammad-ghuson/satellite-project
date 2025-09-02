import * as THREE from 'three'
import { ORBIT_RADIUS, SATELLITE_SIZE,EARTH_RADIUS } from './physics.js'


// دالة منفصلة لإنشاء تأثير الدفع
function createThrustEffects() {
    const thrustGeometry = new THREE.ConeGeometry(SATELLITE_SIZE * 2, SATELLITE_SIZE * 6, 8);
    const thrustMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6600,
        transparent: true,
        opacity: 0.8
    });
    
    const thrustFlame = new THREE.Mesh(thrustGeometry, thrustMaterial);
    thrustFlame.position.z = -SATELLITE_SIZE * 8;
    thrustFlame.rotation.x = Math.PI;
    
    return thrustFlame;
}




export function createSatellite() {
    const orbitGroup = new THREE.Group()
    const satelliteGroup = new THREE.Group()


    // الجسم الرئيسي للقمر (شكل صندوقي واقعي)
    const bodyGeometry = new THREE.BoxGeometry(
        SATELLITE_SIZE*8,
        SATELLITE_SIZE*8,
        SATELLITE_SIZE*12
        )
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0x888888,
        metalness: 0.7,
        roughness: 0.3
    })
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
    satelliteGroup.add(body)



    // الألواح الشمسية
    const panelGeometry = new THREE.BoxGeometry(
        SATELLITE_SIZE*2,
        SATELLITE_SIZE*1,
        SATELLITE_SIZE*8
          )
    const panelMaterial = new THREE.MeshStandardMaterial({
        color: 0x00aaff,
        metalness: 0.2,
        roughness: 0.1,
        emissive: 0x00ffff,
        emissiveIntensity: 0.5
    })

    const leftPanel = new THREE.Mesh(panelGeometry, panelMaterial)
    leftPanel.position.x = SATELLITE_SIZE * 15
    leftPanel.rotation.y = Math.PI / 4
    satelliteGroup.add(leftPanel)

    const rightPanel = new THREE.Mesh(panelGeometry, panelMaterial)
    rightPanel.position.x = -SATELLITE_SIZE * 15
    rightPanel.rotation.y = -Math.PI / 4
    satelliteGroup.add(rightPanel)



    // الهوائيات
    const antennaGeometry = new THREE.CylinderGeometry(
        SATELLITE_SIZE * 0.3,  
        SATELLITE_SIZE * 0.3, 
        SATELLITE_SIZE * 6,   
    )
    const antennaMaterial = new THREE.MeshStandardMaterial({
        color: 0xcccccc,
        metalness: 0.8
    })

    const antenna1 = new THREE.Mesh(antennaGeometry, antennaMaterial)
    antenna1.position.set(
        SATELLITE_SIZE*3,
        0,
        SATELLITE_SIZE*6
        )
    antenna1.rotation.x = Math.PI / 2
    satelliteGroup.add(antenna1)

    const antenna2 = new THREE.Mesh(antennaGeometry, antennaMaterial)
    antenna2.position.set(
        -SATELLITE_SIZE*3,
        0,
        SATELLITE_SIZE*6)
    antenna2.rotation.x = Math.PI / 2
    satelliteGroup.add(antenna2)

    // كاميرات وأجهزة استشعار
    const sensorGeometry = new THREE.SphereGeometry(SATELLITE_SIZE * 1.5, 16, 16)
    const sensorMaterial = new THREE.MeshStandardMaterial({
        color: 0x000000,
        metalness: 0.9
    })

    const sensor1 = new THREE.Mesh(sensorGeometry, sensorMaterial)
    sensor1.position.set(
        0,
        SATELLITE_SIZE*4,
       -SATELLITE_SIZE*5
       )
    satelliteGroup.add(sensor1)

    const sensor2 = new THREE.Mesh(sensorGeometry, sensorMaterial)
    sensor2.position.set(
        0,
        -SATELLITE_SIZE*4,
        -SATELLITE_SIZE*5
        )
    satelliteGroup.add(sensor2)

    const thrustFlame = createThrustEffects();
    satelliteGroup.add(thrustFlame);

    // وضع القمر في المدار
    //satelliteGroup.position.x = EARTH_RADIUS + 0.1

    // إضافة ضوء للقمر (كأنه يعكس ضوء الشمس)
    const satelliteLight = new THREE.PointLight(0xffffff, 1, 50)
    satelliteLight.position.set(0, 0, 0)
    satelliteGroup.add(satelliteLight)

    // إضافة المجموعة إلى المدار
    orbitGroup.add(satelliteGroup)

    // إنشاء المدار البصري (دائرة أنيقة)
    const orbitPoints = []
    const segments = 128
    
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2
        const x = ORBIT_RADIUS * Math.cos(angle)
        const z = ORBIT_RADIUS * Math.sin(angle)
        orbitPoints.push(new THREE.Vector3(x, 0, z))
    }

    const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints)
    const orbitMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.3,
        linewidth: 1
    })

    const orbitLine = new THREE.LineLoop(orbitGeometry, orbitMaterial)
    orbitGroup.add(orbitLine)


    orbitGroup.position.set(0, 0, 0);
    return { 
        orbitGroup, 
        satellite: satelliteGroup,
        panels: [leftPanel, rightPanel]
    }
}



    




// النسب الواقعية (مستوحاة من أقمار حقيقية)
//const BODY_RATIO = 0.8      // الجسم 80% من الحجم الأساسي
//const PANEL_LENGTH_RATIO = 2.0  // الألواح ضعف طول الجسم
//const ANTENNA_LENGTH_RATIO = 0.6 // الهوائيات 60% من طول الجسم
