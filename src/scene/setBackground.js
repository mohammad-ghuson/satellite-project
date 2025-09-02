import * as THREE from 'three';
import { addStars } from "./addStars.js";

export function setBackground(scene) {
    const loader = new THREE.CubeTextureLoader();
    const texturePaths = [
        '/textures/skyBox1/px.png',
        '/textures/skyBox1/nx.png',
        '/textures/skyBox1/py.png',
        '/textures/skyBox1/ny.png',
        '/textures/skyBox1/pz.png',
        '/textures/skyBox1/nz.png'
    ];

    loader.load(
        texturePaths,
        (texture) => {
            console.log('Skybox loaded successfully');
            scene.background = texture;
            addStars(scene)
        },
        undefined, 
        (err) => {
            console.error(' Failed to load skybox:', err);
            scene.background = new THREE.Color(0x000022); 
            addStars(scene)
        }
    );
}

