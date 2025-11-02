document.addEventListener('DOMContentLoaded', function() {
    // Elementy formulára
    const form = document.getElementById('filter-form');
    const searchInput = document.getElementById('search-input');
    const resetBtn = document.getElementById('reset-btn');
    
    // Slidery pre šírku
    const widthMinSlider = document.getElementById('width-min-slider');
    const widthMaxSlider = document.getElementById('width-max-slider');
    const widthValue = document.getElementById('width-value');
    const minWidthInput = document.getElementById('minWidth');
    const maxWidthInput = document.getElementById('maxWidth');
    
    // Slidery pre dĺžku
    const lengthMinSlider = document.getElementById('length-min-slider');
    const lengthMaxSlider = document.getElementById('length-max-slider');
    const lengthValue = document.getElementById('length-value');
    const minLengthInput = document.getElementById('minLength');
    const maxLengthInput = document.getElementById('maxLength');
    
    // Checkboxy
    const roughCheckbox = document.getElementById('rough-checkbox');
    const rubberizedCheckbox = document.getElementById('rubberized-checkbox');
    
    // Farby
    const colorButtons = document.querySelectorAll('.color-btn');
    const colorInput = document.getElementById('color-input');

    // Aktualizácia slideru šírky
    function updateWidthSliders() {
        let minVal = parseInt(widthMinSlider.value);
        let maxVal = parseInt(widthMaxSlider.value);
        
        if (minVal > maxVal) {
            [minVal, maxVal] = [maxVal, minVal];
            widthMinSlider.value = minVal;
            widthMaxSlider.value = maxVal;
        }
        
        widthValue.textContent = `${minVal} - ${maxVal}`;
        minWidthInput.value = minVal;
        maxWidthInput.value = maxVal;
    }
    
    widthMinSlider.addEventListener('input', updateWidthSliders);
    widthMaxSlider.addEventListener('input', updateWidthSliders);

    // Aktualizácia slideru dĺžky
    function updateLengthSliders() {
        let minVal = parseInt(lengthMinSlider.value);
        let maxVal = parseInt(lengthMaxSlider.value);
        
        if (minVal > maxVal) {
            [minVal, maxVal] = [maxVal, minVal];
            lengthMinSlider.value = minVal;
            lengthMaxSlider.value = maxVal;
        }
        
        lengthValue.textContent = `${minVal} - ${maxVal}`;
        minLengthInput.value = minVal;
        maxLengthInput.value = maxVal;
    }
    
    lengthMinSlider.addEventListener('input', updateLengthSliders);
    lengthMaxSlider.addEventListener('input', updateLengthSliders);

    // Výber farby
    colorButtons.forEach(button => {
        button.addEventListener('click', function() {
            const selectedColor = this.dataset.color;
            
            // Odstránenie aktívnej triedy zo všetkých tlačidiel
            colorButtons.forEach(btn => {
                btn.classList.remove('bg-primary/20', 'text-primary', 'font-medium');
            });
            
            // Ak je farba už vybraná, zruš výber
            if (colorInput.value === selectedColor) {
                colorInput.value = '';
            } else {
                // Inak označ novú farbu
                this.classList.add('bg-primary/20', 'text-primary', 'font-medium');
                colorInput.value = selectedColor;
            }
        });
    });

    // Reset filtrov
    resetBtn.addEventListener('click', function() {
        // Reset všetkých polí
        searchInput.value = '';
        
        widthMinSlider.value = 100;
        widthMaxSlider.value = 1200;
        updateWidthSliders();
        
        lengthMinSlider.value = 10;
        lengthMaxSlider.value = 500;
        updateLengthSliders();
        
        roughCheckbox.checked = false;
        rubberizedCheckbox.checked = false;
        
        colorInput.value = '';
        colorButtons.forEach(btn => {
            btn.classList.remove('bg-primary/20', 'text-primary', 'font-medium');
        });
        
        // Odoslanie formulára s vyprázdnenými filtrami
        window.location.href = '/';
    });

    // Inicializácia hodnôt pri načítaní stránky
    updateWidthSliders();
    updateLengthSliders();
});
