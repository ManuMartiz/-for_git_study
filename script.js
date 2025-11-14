// Presentation state
let currentSlide = 0;
const totalSlides = 6;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideCounter = document.getElementById('slideCounter');

// Three.js scenes array
const scenes = [];

// Initialize all 3D scenes
function initScenes() {
    // Scene 1: Floating particles
    initScene1();
    // Scene 2: Rotating cube
    initScene2();
    // Scene 3: Sphere with lighting
    initScene3();
    // Scene 4: Torus knot
    initScene4();
    // Scene 5: Multiple objects
    initScene5();
    // Scene 6: Final scene with particles
    initScene6();
}

// Scene 1: Floating particles
function initScene1() {
    const container = document.getElementById('canvas-container-1');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    
    // Create particles
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const colors = [];
    
    for (let i = 0; i < 1000; i++) {
        vertices.push(
            Math.random() * 600 - 300,
            Math.random() * 600 - 300,
            Math.random() * 600 - 300
        );
        
        colors.push(
            Math.random(),
            Math.random() * 0.5 + 0.5,
            1
        );
    }
    
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    
    const material = new THREE.PointsMaterial({
        size: 3,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });
    
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    
    camera.position.z = 200;
    
    scenes[0] = { scene, camera, renderer, objects: [particles] };
}

// Scene 2: Rotating cube
function initScene2() {
    const container = document.getElementById('canvas-container-2');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    
    // Create cube
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const material = new THREE.MeshPhongMaterial({
        color: 0x3b82f6,
        shininess: 100,
        specular: 0x444444
    });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    
    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);
    
    camera.position.z = 5;
    
    scenes[1] = { scene, camera, renderer, objects: [cube] };
}

// Scene 3: Sphere with lighting
function initScene3() {
    const container = document.getElementById('canvas-container-3');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    
    // Create sphere
    const geometry = new THREE.SphereGeometry(1.5, 32, 32);
    const material = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        metalness: 0.7,
        roughness: 0.2
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);
    
    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0xff00ff, 0.5);
    pointLight.position.set(-5, -5, 5);
    scene.add(pointLight);
    
    camera.position.z = 5;
    
    scenes[2] = { scene, camera, renderer, objects: [sphere] };
}

// Scene 4: Torus knot
function initScene4() {
    const container = document.getElementById('canvas-container-4');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    
    // Create torus knot
    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const material = new THREE.MeshPhongMaterial({
        color: 0x10b981,
        shininess: 100,
        specular: 0x555555
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);
    
    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight1 = new THREE.PointLight(0xff0000, 1);
    pointLight1.position.set(5, 0, 0);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0x00ff00, 1);
    pointLight2.position.set(-5, 0, 0);
    scene.add(pointLight2);
    
    camera.position.z = 5;
    
    scenes[3] = { scene, camera, renderer, objects: [torusKnot] };
}

// Scene 5: Multiple objects
function initScene5() {
    const container = document.getElementById('canvas-container-5');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    
    const objects = [];
    
    // Create multiple objects
    const geometries = [
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.SphereGeometry(0.5, 32, 32),
        new THREE.ConeGeometry(0.5, 1, 32),
        new THREE.TorusGeometry(0.5, 0.2, 16, 100)
    ];
    
    const colors = [0xef4444, 0xf59e0b, 0x10b981, 0x3b82f6];
    
    for (let i = 0; i < 4; i++) {
        const material = new THREE.MeshPhongMaterial({
            color: colors[i],
            shininess: 100
        });
        const mesh = new THREE.Mesh(geometries[i], material);
        
        const angle = (i / 4) * Math.PI * 2;
        mesh.position.x = Math.cos(angle) * 3;
        mesh.position.z = Math.sin(angle) * 3;
        
        scene.add(mesh);
        objects.push(mesh);
    }
    
    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(0, 5, 0);
    scene.add(pointLight);
    
    camera.position.set(0, 3, 8);
    camera.lookAt(0, 0, 0);
    
    scenes[4] = { scene, camera, renderer, objects };
}

// Scene 6: Final scene
function initScene6() {
    const container = document.getElementById('canvas-container-6');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    
    // Create spiral of cubes
    const objects = [];
    for (let i = 0; i < 20; i++) {
        const geometry = new THREE.BoxGeometry(0.3, 0.3, 0.3);
        const material = new THREE.MeshPhongMaterial({
            color: new THREE.Color().setHSL(i / 20, 1, 0.5)
        });
        const cube = new THREE.Mesh(geometry, material);
        
        const angle = (i / 20) * Math.PI * 4;
        const radius = 2 + i * 0.1;
        cube.position.x = Math.cos(angle) * radius;
        cube.position.y = i * 0.2 - 2;
        cube.position.z = Math.sin(angle) * radius;
        
        scene.add(cube);
        objects.push(cube);
    }
    
    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(0, 5, 5);
    scene.add(pointLight);
    
    camera.position.set(0, 0, 8);
    
    scenes[5] = { scene, camera, renderer, objects };
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    scenes.forEach((sceneData, index) => {
        if (sceneData && sceneData.objects) {
            sceneData.objects.forEach((obj, i) => {
                if (index === 0) {
                    // Particles rotation
                    obj.rotation.y += 0.001;
                } else if (index === 1) {
                    // Cube rotation
                    obj.rotation.x += 0.01;
                    obj.rotation.y += 0.01;
                } else if (index === 2) {
                    // Sphere rotation
                    obj.rotation.y += 0.005;
                } else if (index === 3) {
                    // Torus knot rotation
                    obj.rotation.x += 0.01;
                    obj.rotation.y += 0.01;
                } else if (index === 4) {
                    // Multiple objects orbit
                    const angle = Date.now() * 0.001 + (i / sceneData.objects.length) * Math.PI * 2;
                    obj.position.x = Math.cos(angle) * 3;
                    obj.position.z = Math.sin(angle) * 3;
                    obj.rotation.y += 0.02;
                } else if (index === 5) {
                    // Spiral rotation
                    obj.rotation.x += 0.01;
                    obj.rotation.y += 0.01;
                }
            });
            
            sceneData.renderer.render(sceneData.scene, sceneData.camera);
        }
    });
}

// Navigation functions
function showSlide(n) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = n;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    updateControls();
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        showSlide(currentSlide + 1);
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        showSlide(currentSlide - 1);
    }
}

function updateControls() {
    slideCounter.textContent = `${currentSlide + 1} / ${totalSlides}`;
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
}

// Event listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => showSlide(index));
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    scenes.forEach((sceneData) => {
        if (sceneData) {
            const container = sceneData.renderer.domElement.parentElement;
            sceneData.camera.aspect = container.clientWidth / container.clientHeight;
            sceneData.camera.updateProjectionMatrix();
            sceneData.renderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
});

// Initialize
initScenes();
animate();
updateControls();
