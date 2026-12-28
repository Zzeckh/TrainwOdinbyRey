const gridContainer = document.getElementById('grid-container');
const resetBtn = document.getElementById('reset-btn');

function createGrid(size) {
    gridContainer.innerHTML = '';
    const cellSize = 600 / size;
    
    for (let i = 0; i < size * size; i++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        cell.style.width = `${cellSize}px`;
        cell.style.height = `${cellSize}px`;
        
        cell.addEventListener('mouseover', () => {
            cell.style.backgroundColor = '#333';
        });
        
        gridContainer.appendChild(cell);
    }
}

resetBtn.addEventListener('click', () => {
    let newSize = parseInt(prompt('Masukkan jumlah kotak per sisi (1 - 100):'));
    
    if (newSize > 0 && newSize <= 100) {
        createGrid(newSize);
    } else if (newSize !== null && newSize !== undefined) {
        alert('Masukkan angka yang valid antara 1 dan 100.');
    }
});

createGrid(16);