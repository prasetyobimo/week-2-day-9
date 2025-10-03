// ===========================================================================//

// const projectForm = document.getElementById('projectForm');
// const projectsContainer = document.getElementById('projectsContainer');

// // Tambah project
// projectForm.addEventListener('submit', function(e) {
//     e.preventDefault();

//     const name = document.getElementById('projectName').value;
//     const start = document.getElementById('startDate').value;
//     const end = document.getElementById('endDate').value;
//     const desc = document.getElementById('description').value;
//     const techNodes = Array.from(document.querySelectorAll('.tech-group input:checked')).map(t => t.value);

//     const imageInput = document.getElementById('imageUpload');
//     const imageFile = imageInput.files[0];
//     const reader = new FileReader();

//     reader.onload = function() {
//         const imageUrl = reader.result;
//         const duration = Math.round((new Date(end) - new Date(start)) / (1000*60*60*24)) + ' days';

//         const project = { name, start, end, desc, tech: techNodes, imageUrl, duration };
//         let projects = JSON.parse(localStorage.getItem('projects')) || [];
//         projects.push(project);
//         localStorage.setItem('projects', JSON.stringify(projects));

//         projectForm.reset();
//         renderProjects();
//     };

//     if (imageFile) reader.readAsDataURL(imageFile);
// });

// // Render project list
// function renderProjects() {
//     let projects = JSON.parse(localStorage.getItem('projects')) || [];
//     projectsContainer.innerHTML = '';

//     projects.forEach((project, index) => {
//         const card = document.createElement('div');
//         card.className = 'card';
//         card.innerHTML = `
//             <img src="${project.imageUrl}" alt="${project.name}" width="150">
//             <h3>${project.name}</h3>
//             <p>${project.duration}</p>
//             <button onclick="deleteProject(${index})">Delete</button>
//         `;
//         card.addEventListener('click', (e) => {
//             if(e.target.tagName !== 'BUTTON'){
//                 window.location.href = `detail-project.html?id=${index}`;
//             }
//         });
//         projectsContainer.appendChild(card);
//     });
// }

// // Delete project
// function deleteProject(index){
//     let projects = JSON.parse(localStorage.getItem('projects')) || [];
//     projects.splice(index,1);
//     localStorage.setItem('projects', JSON.stringify(projects));
//     renderProjects();
// }

// // Render awal
// renderProjects();



// ===========================================================================//


// Mengambil elemen dari DOM
const projectForm = document.getElementById('projectForm');
const projectsContainer = document.getElementById('projectsContainer');

// --- Tambah Project ---
projectForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('projectName').value;
    const start = document.getElementById('startDate').value;
    const end = document.getElementById('endDate').value;
    const desc = document.getElementById('description').value;
    const techNodes = Array.from(document.querySelectorAll('.tech-group input:checked')).map(t => t.value);

    const imageInput = document.getElementById('imageUpload');
    const imageFile = imageInput.files[0];
    const reader = new FileReader();

    reader.onload = function() {
        const imageUrl = reader.result;

        // Hitung durasi project
        const duration = Math.round((new Date(end) - new Date(start)) / (1000*60*60*24)) + ' days';

        // Buat objek project
        const project = { name, start, end, desc, tech: techNodes, imageUrl, duration };

        // Ambil data lama dari LocalStorage
        let projects = JSON.parse(localStorage.getItem('projects')) || [];
        projects.push(project);
        localStorage.setItem('projects', JSON.stringify(projects));

        projectForm.reset();
        renderProjects(); // render ulang
    };

    if (imageFile) reader.readAsDataURL(imageFile);
});

// --- Render Projects Pakai map() ---
function renderProjects() {
    const projects = JSON.parse(localStorage.getItem('projects')) || [];

    // Buat HTML semua card
    projectsContainer.innerHTML = projects.map((project, index) => `
        <div class="card" data-index="${index}">
            <img src="${project.imageUrl}" alt="${project.name}" width="150">
            <h3>${project.name}</h3>
            <p>${project.duration}</p>
            <button class="delete-btn" data-index="${index}">Delete</button>
        </div>
    `).join(''); // menggabungkan semua string HTML jadi satu

    // Menambahkan event listener untuk klik card & delete
    projectsContainer.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', e => {
            const index = parseInt(card.dataset.index);
            if (e.target.classList.contains('delete-btn')) {
                deleteProject(index);
            } else {
                window.location.href = `detail-project?id=${index}`;
            }
        });
    });
}

// --- Delete Project ---
function deleteProject(index) {
    let projects = JSON.parse(localStorage.getItem('projects')) || [];
    projects.splice(index, 1); // hapus project
    localStorage.setItem('projects', JSON.stringify(projects));
    renderProjects(); // render ulang
}

// --- Render awal ---
renderProjects();
