// Three.js setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000011); // Dark cosmic background

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('container').appendChild(renderer.domElement);

// Human body model (simplified as a semi-transparent cylinder)
const bodyGeometry = new THREE.CylinderGeometry(0.5, 0.5, 2, 32);
const bodyMaterial = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.5,
    emissive: 0x222222
});
const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
scene.add(body);

// Energy streams (pulsing lines)
const energyStreams = [];
for (let i = 0; i < 10; i++) {
    const geometry = new THREE.CylinderGeometry(0.02, 0.02, 1, 8);
    const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setHSL(Math.random(), 1, 0.5), // Random colors in gold/blue/green range
        transparent: true,
        opacity: 0.8
    });
    const stream = new THREE.Mesh(geometry, material);
    stream.position.set((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2);
    scene.add(stream);
    energyStreams.push(stream);
}

// Particle system for starry auras
const particleGeometry = new THREE.BufferGeometry();
const particleCount = 1000;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
}
particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 });
const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate body
    body.rotation.y += 0.01;

    // Pulse energy streams
    energyStreams.forEach((stream, index) => {
        stream.scale.y = 1 + Math.sin(Date.now() * 0.001 + index) * 0.5;
        stream.material.opacity = 0.5 + Math.sin(Date.now() * 0.002 + index) * 0.3;
    });

    // Rotate particles
    particles.rotation.y += 0.005;

    renderer.render(scene, camera);
}
animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// UI interactions
document.getElementById('start-btn').addEventListener('click', () => {
    // Add particle explosion effect
    for (let i = 0; i < 50; i++) {
        const geometry = new THREE.SphereGeometry(0.05, 8, 8);
        const material = new THREE.MeshBasicMaterial({ color: Math.random() * 0xffffff });
        const particle = new THREE.Mesh(geometry, material);
        particle.position.set(body.position.x, body.position.y, body.position.z);
        particle.velocity = new THREE.Vector3((Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.1);
        scene.add(particle);
        setTimeout(() => scene.remove(particle), 2000);
    }
});

// Hologram clicks (for now, just log)
document.querySelectorAll('.hologram').forEach(hologram => {
    hologram.addEventListener('click', () => {
        console.log('Clicked:', hologram.textContent);
        // Zoom in effect
        camera.position.z = 3;
        setTimeout(() => camera.position.z = 5, 2000);
    });
});