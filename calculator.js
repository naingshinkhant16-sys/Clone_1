export function initCalculator() {
    const mapTypeSelect = document.getElementById('map-type');
    const formatTypeSelect = document.getElementById('format-type');
    const totalPriceDisplay = document.getElementById('total-price');

    let pricingData = null;

    async function loadPricingData() {
        try {
            const response = await fetch('data/pricing.json');
            pricingData = await response.json();
            populateSelects();
            calculatePrice();
        } catch (error) {
            console.error('Error loading pricing data:', error);
        }
    }

    function populateSelects() {
        if (!pricingData) return;

        mapTypeSelect.innerHTML = pricingData.mapTypes.map(type => 
            `<option value="${type.id}" data-price="${type.basePrice}">${type.name}</option>`
        ).join('');

        formatTypeSelect.innerHTML = pricingData.formats.map(format => 
            `<option value="${format.id}" data-multiplier="${format.multiplier}">${format.name}</option>`
        ).join('');
    }

    function calculatePrice() {
        if (!pricingData) return;

        const selectedMap = mapTypeSelect.options[mapTypeSelect.selectedIndex];
        const selectedFormat = formatTypeSelect.options[formatTypeSelect.selectedIndex];

        const basePrice = parseFloat(selectedMap.dataset.price);
        const multiplier = parseFloat(selectedFormat.dataset.multiplier);

        const total = basePrice * multiplier;
        
        // Animate price update
        animateValue(totalPriceDisplay, parseInt(totalPriceDisplay.innerText.replace(/,/g, '')), total, 500);
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            obj.innerHTML = current.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    mapTypeSelect.addEventListener('change', calculatePrice);
    formatTypeSelect.addEventListener('change', calculatePrice);

    loadPricingData();
}
