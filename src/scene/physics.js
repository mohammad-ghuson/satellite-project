// ثابت الجاذبية العام (m^3 kg^-1 s^-2)
export const G = 6.67430e-11;

// كتلة الأرض (kg)
export const EARTH_MASS = 5.972e24;

// نصف قطر الأرض الحقيقي (m)
export const EARTH_RADIUS_M = 6371000;

// المقياس: 1 وحدة = 1 km
export const SCALE = 1e-3;

// نصف قطر الأرض في العرض (km)
export const EARTH_RADIUS = EARTH_RADIUS_M * SCALE;

// ارتفاع القمر الصناعي عن سطح الأرض (m) - المدار الثابت
export const SATELLITE_ALTITUDE_M = 35786000;

// نصف القطر الحقيقي للمدار (m)
export const ORBIT_RADIUS_M = EARTH_RADIUS_M + SATELLITE_ALTITUDE_M;

// نصف القطر في العرض (km)
export const ORBIT_RADIUS = ORBIT_RADIUS_M * SCALE;

// السرعة الزاوية المدارية (rad/s)
export const ANGULAR_SPEED = Math.sqrt(G * EARTH_MASS / Math.pow(ORBIT_RADIUS_M, 3));

// حجم القمر الصناعي (مقياس)
export const SATELLITE_REAL_SIZE_M = 10;
export const SATELLITE_SCALE_FACTOR = 10000;
export const SATELLITE_SIZE = (SATELLITE_REAL_SIZE_M * SCALE) * SATELLITE_SCALE_FACTOR;

// معلومات إضافية
export const EARTH_DIAMETER = EARTH_RADIUS * 2;
export const ORBIT_CIRCUMFERENCE = 2 * Math.PI * ORBIT_RADIUS;
export const ORBITAL_PERIOD = (2 * Math.PI / ANGULAR_SPEED) / 3600; // ساعات
export const ORBITAL_VELOCITY = Math.sqrt(G * EARTH_MASS / ORBIT_RADIUS_M); // m/s
export const SATELLITE_SPEED_KMH = ORBITAL_VELOCITY * 3.6;

// عرض معلومات
console.log("Physics Simulation Loaded:");
console.log("Earth radius:", EARTH_RADIUS.toFixed(1), "km");
console.log("Orbit radius:", ORBIT_RADIUS.toFixed(1), "km");
console.log("Orbital period:", ORBITAL_PERIOD.toFixed(2), "hours");
console.log("Orbital velocity:", (ORBITAL_VELOCITY / 1000).toFixed(2), "km/s");

// حالات المحاكاة
export const SIMULATION_STATES = {
    IDLE: "IDLE",          // القمر على السطح
    LAUNCHING: "LAUNCHING", // مرحلة الإطلاق
    ORBITING: "ORBITING"    // في المدار
};

// معاملات المحاكاة
export const MAX_THRUST_ACCEL = SATELLITE_ALTITUDE_M * SCALE * 0.1;   // تسارع الدفع (m/s²)
export const LAUNCH_DURATION = 15;    // مدة الإطلاق بالثواني
export const SATELLITE_MASS = 1;      // كتلة نسبية (للتبسيط)


// ===== Physics class لتحديث الحركة =====
export class Physics {
    constructor() {
        this.altitude = 0;      // m
        this.velocity = 0;      // m/s
        this.time = 0;          // s
    }

    update(deltaTime, state) {
        if (state === SIMULATION_STATES.LAUNCHING) {
            // تسارع = الدفع - الجاذبية
            const gravity = (G * EARTH_MASS) / Math.pow(EARTH_RADIUS_M + this.altitude, 2); // m/s²
            const acceleration = MAX_THRUST_ACCEL - gravity;

            this.velocity += acceleration * deltaTime;
            this.altitude += this.velocity * deltaTime;
        }

        this.time += deltaTime;
    }

    getAltitudeKm() {
        return (EARTH_RADIUS_M + this.altitude) * SCALE; // km
    }

    getVelocityKmS() {
        return this.velocity / 1000; // km/s
    }
}
