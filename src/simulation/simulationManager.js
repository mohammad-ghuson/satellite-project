import * as THREE from "three";
import {
    SIMULATION_STATES,
    MAX_THRUST_ACCEL,
    LAUNCH_DURATION,
    SATELLITE_MASS,
    EARTH_RADIUS_M,
    ORBIT_RADIUS_M,
    G,
    EARTH_MASS,
    SCALE
} from "../scene/physics.js";

export class SimulationManager {
    constructor(satellite, earth) {
        this.satellite = satellite;
        this.earth = earth;

        this.state = SIMULATION_STATES.IDLE;
        this.physicsTime = 0;

        this.satelliteVelocity = new THREE.Vector3(0, 0, 0); // m/s
        this.acceleration = new THREE.Vector3(0, 0, 0); // m/s²

        // المواقع الابتدائية بالقيم الحقيقية
        this.initialSurfacePosition = new THREE.Vector3(EARTH_RADIUS_M + 100, 0, 0); // على سطح الأرض + 100 m
        this.initialOrbitPosition = new THREE.Vector3(ORBIT_RADIUS_M, 0, 0);

        // ضع القمر في الموقع الابتدائي للمشهد
        this.satellite.position.copy(this.initialSurfacePosition.clone().multiplyScalar(SCALE));

        this.currentAltitude = 0; // km
        this.currentSpeed = 0; // km/s

        console.log("تم تهيئة المحاكاة - القمر على السطح:", this.satellite.position);
    }

    update(deltaTime) {
        this.physicsTime += deltaTime;

        switch (this.state) {
            case SIMULATION_STATES.IDLE:
                this.updateIdleState();
                break;
            case SIMULATION_STATES.LAUNCHING:
                this.updateLaunchingState(deltaTime);
                break;
            case SIMULATION_STATES.ORBITING:
                this.updateOrbitingState(deltaTime);
                break;
        }

        return this.getSimulationData();
    }

    updateIdleState() {
        this.satelliteVelocity.set(0, 0, 0);
        this.acceleration.set(0, 0, 0);
    }

    updateLaunchingState(deltaTime) {
        const visualScale = 1000000000;
        // موقع القمر الصناعي بالنسبة لمركز الأرض (m)
        const r_vec_m = this.satellite.position.clone().divideScalar(SCALE); // km -> m
        const r_m = r_vec_m.length();
    
        // حساب الجاذبية (m/s²)
        const gravityDir = r_vec_m.clone().negate().normalize();
        const gravityAccel = gravityDir.multiplyScalar(G * EARTH_MASS / (r_m * r_m));
    
        // الدفع (m/s²) في اتجاه عمودي على مركز الأرض
        const thrustDir = r_vec_m.clone().normalize();
        const thrustAccel = thrustDir.multiplyScalar(MAX_THRUST_ACCEL);
    
        // التسارع الكلي (m/s²)
        const totalAccel = new THREE.Vector3().addVectors(gravityAccel, thrustAccel);
    
        // تحديث السرعة والموقع (m/s و m)
        this.satelliteVelocity.add(totalAccel.clone().multiplyScalar(deltaTime));
         // تحديث الموقع للعرض مع visualScale
    this.satellite.position.add(
        this.satelliteVelocity.clone().multiplyScalar(deltaTime * SCALE * visualScale)
    );
        // حساب الارتفاع الحالي بالـ km
        const altitude_m = Math.max(0, r_m - EARTH_RADIUS_M);
        this.currentAltitude = altitude_m / 1000;
        this.currentSpeed = this.satelliteVelocity.length() / 1000; // km/s للعرض فقط
    
        console.log(
            "🚀 الإطلاق - الارتفاع:",
            this.currentAltitude.toFixed(0),
            "km",
            "السرعة:",
            this.currentSpeed.toFixed(2),
            "km/s"
        );
    
        // تحقق من الوصول إلى المدار (بالمتر)
        if (altitude_m >= (ORBIT_RADIUS_M - EARTH_RADIUS_M)) {
            console.log("✅ الوصول إلى المدار - الانتقال إلى ORBITING");
            this.setState(SIMULATION_STATES.ORBITING);
    
            // ضبط السرعة المدارية (m/s)
            const orbitalSpeed = Math.sqrt(G * EARTH_MASS / r_m);
            this.satelliteVelocity.set(0, orbitalSpeed, 0);
        }
    }
    
    

    updateOrbitingState(deltaTime) {
        const visualScale = 100000;
        // المسافة من مركز الأرض (m)
        const r_vec = this.satellite.position.clone().divideScalar(SCALE);
        const r_mag = r_vec.length();

        // الجاذبية (m/s²)
        const gravityDir = r_vec.clone().negate().normalize();
        this.acceleration.copy(gravityDir.multiplyScalar(G * EARTH_MASS / (r_mag * r_mag)));

        // تكامل السرعة والموقع
        this.satelliteVelocity.add(this.acceleration.clone().multiplyScalar(deltaTime));
        const deltaPos = this.satelliteVelocity.clone()
        .multiplyScalar(deltaTime * SCALE * visualScale);
        this.satellite.position.add(deltaPos);

        // تحديث البيانات
        this.currentAltitude = Math.max(0, (r_mag - EARTH_RADIUS_M) / 1000);
        this.currentSpeed = this.satelliteVelocity.length() / 1000;

        console.log("🌍 المدار - الارتفاع:", this.currentAltitude.toFixed(0), "km",
                    "السرعة:", this.currentSpeed.toFixed(2), "km/s");
    }

    setState(newState) {
        this.state = newState;
        this.physicsTime = 0;

        if (newState === SIMULATION_STATES.LAUNCHING) {
            this.satellite.position.copy(this.initialSurfacePosition.clone().multiplyScalar(SCALE));
            this.satelliteVelocity.set(0, 0, 0);
            console.log("🚀 بدأ الإطلاق من السطح");
        } else if (newState === SIMULATION_STATES.ORBITING) {
            const orbitalSpeed = Math.sqrt(G * EARTH_MASS / ORBIT_RADIUS_M);
            this.satelliteVelocity.set(0, orbitalSpeed, 0);
            console.log("✅ انتقل إلى المدار بسرعة:", (orbitalSpeed / 1000).toFixed(2), "km/s");
        } else if (newState === SIMULATION_STATES.IDLE) {
            this.satellite.position.copy(this.initialOrbitPosition.clone().multiplyScalar(SCALE));
            this.satelliteVelocity.set(0, 0, 0);
            console.log("⏸ العودة إلى وضع السكون (الدوران)");
        }
    }

    reset() {
        this.setState(SIMULATION_STATES.IDLE);
        console.log("🔄 إعادة ضبط المحاكاة");
    }

    getSimulationData() {
        return {
            state: this.state,
            physicsTime: this.physicsTime,
            altitude: this.currentAltitude,
            velocity: this.currentSpeed,
            acceleration: this.acceleration.length(),
            isStableOrbit: this.checkOrbitStability()
        };
    }

    checkOrbitStability() {
        if (this.state !== SIMULATION_STATES.ORBITING) return false;
        const r = this.satellite.position.clone().divideScalar(SCALE).length();
        const tolerance = ORBIT_RADIUS_M * 0.1;
        return Math.abs(r - ORBIT_RADIUS_M) < tolerance;
    }
}
