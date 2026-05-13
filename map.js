export function initMap() {
    // Initialize map centered on Myanmar
    const map = L.map('map-container').setView([16.8661, 96.1951], 12); // Centered on Yangon

    // Add dark theme tiles (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Custom SVG Marker
    const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="w-6 h-6 bg-accent rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <div class="w-2 h-2 bg-white rounded-full animate-ping"></div>
               </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });

    // Sample POIs
    const locations = [
        {
            coords: [16.7848, 96.1735],
            title: "DPS Office (Pazundaung)",
            desc: "Rm:307, Yae Kyaw Complex, Yae Kyaw Road"
        },
        {
            coords: [16.8661, 96.1951],
            title: "Yangon City Center",
            desc: "Main GIS Data Hub"
        },
        {
            coords: [16.8052, 96.1561],
            title: "Shwedagon Pagoda Area",
            desc: "Detailed Tourist Mapping"
        }
    ];

    locations.forEach(loc => {
        L.marker(loc.coords, { icon: customIcon })
            .addTo(map)
            .bindPopup(`
                <div class="popup-card">
                    <h3 class="text-navy font-bold">${loc.title}</h3>
                    <p class="text-slate text-sm">${loc.desc}</p>
                    <button class="mt-2 text-accent text-xs font-bold hover:underline">View Details</button>
                </div>
            `);
    });

    // Smooth map loading
    map.on('load', () => {
        document.getElementById('map-container').classList.add('opacity-100');
    });
}
