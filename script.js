// SLTB Real-Time Bus Tracker Logic - V3 Enterprise
document.addEventListener('DOMContentLoaded', () => {
    // --- National Configuration & State ---
    const state = {
        language: 'en',
        userLocation: [7.8731, 80.7718], // Center of Sri Lanka
        buses: [],
        routes: [
            {
                id: '01',
                color: '#CE1126',
                name: { en: 'Colombo - Kandy', si: 'කොළඹ - මහනුවර' },
                stops: [
                    { name: 'Pettah', pos: [6.9344, 79.8451] },
                    { name: 'Warakapola', pos: [7.2241, 80.1983] },
                    { name: 'Kegalle', pos: [7.2520, 80.3450] },
                    { name: 'Mawanella', pos: [7.2519, 80.4442] },
                    { name: 'Kandy', pos: [7.2906, 80.6337] }
                ],
                path: [[6.9344, 79.8451], [7.0917, 79.9983], [7.2241, 80.1983], [7.2519, 80.4442], [7.2906, 80.6337]]
            },
            {
                id: '02',
                color: '#3b82f6',
                name: { en: 'Colombo - Matara (Expressway)', si: 'කොළඹ - මාතර (අධිවේගී)' },
                stops: [
                    { name: 'Makumbura', pos: [6.8407, 79.9658] },
                    { name: 'Galle', pos: [6.0367, 80.2170] },
                    { name: 'Matara', pos: [5.9549, 80.5550] }
                ],
                path: [[6.8407, 79.9658], [6.3980, 80.0528], [6.0367, 80.2170], [5.9549, 80.5550]]
            },
            {
                id: '15',
                color: '#f59e0b',
                name: { en: 'Colombo - Jaffna', si: 'කොළඹ - යාපනය' },
                stops: [
                    { name: 'Pettah', pos: [6.9344, 79.8451] },
                    { name: 'Kurunegala', pos: [7.4818, 80.3609] },
                    { name: 'Anuradhapura', pos: [8.3114, 80.4037] },
                    { name: 'Vavuniya', pos: [8.7542, 80.4982] },
                    { name: 'Jaffna', pos: [9.6615, 80.0255] }
                ],
                path: [[6.9344, 79.8451], [7.4818, 80.3609], [8.3114, 80.4037], [8.7542, 80.4982], [9.3803, 80.3770], [9.6615, 80.0255]]
            },
            {
                id: '48',
                color: '#10b981',
                name: { en: 'Colombo - Trincomalee', si: 'කොළඹ - ත්‍රිකුණාමලය' },
                stops: [
                    { name: 'Pettah', pos: [6.9344, 79.8451] },
                    { name: 'Kurunegala', pos: [7.4818, 80.3609] },
                    { name: 'Habarana', pos: [8.0374, 80.7516] },
                    { name: 'Trincomalee', pos: [8.5711, 81.2335] }
                ],
                path: [[6.9344, 79.8451], [7.4818, 80.3609], [7.8524, 80.4883], [8.0374, 80.7516], [8.3114, 80.9922], [8.5711, 81.2335]]
            },
            {
                id: '32',
                color: '#06b6d4',
                name: { en: 'Colombo - Katharagama', si: 'කොළඹ - කතරගම' },
                stops: [
                    { name: 'Pettah', pos: [6.9344, 79.8451] },
                    { name: 'Ratnapura', pos: [6.6828, 80.3992] },
                    { name: 'Embilipitiya', pos: [6.3386, 80.8437] },
                    { name: 'Katharagama', pos: [6.4131, 81.3323] }
                ],
                path: [[6.9344, 79.8451], [6.7119, 80.0617], [6.6828, 80.3992], [6.3386, 80.8437], [6.4131, 81.3323]]
            },
            {
                id: '99',
                color: '#8b5cf6',
                name: { en: 'Colombo - Badulla', si: 'කොළඹ - බදුල්ල' },
                stops: [
                    { name: 'Pettah', pos: [6.9344, 79.8451] },
                    { name: 'Avissawella', pos: [6.9536, 80.2114] },
                    { name: 'Kegalle', pos: [7.2520, 80.3450] },
                    { name: 'Ratnapura', pos: [6.6828, 80.3992] },
                    { name: 'Bandarawela', pos: [6.8300, 80.9880] },
                    { name: 'Badulla', pos: [6.9934, 81.0550] }
                ],
                path: [[6.9344, 79.8451], [6.9536, 80.2114], [6.6828, 80.3992], [6.7500, 80.7500], [6.8300, 80.9880], [6.9934, 81.0550]]
            },
            {
                id: '12',
                color: '#ec4899',
                name: { en: 'Colombo - Nuwara Eliya', si: 'කොළඹ - නුවරඑළිය' },
                stops: [
                    { name: 'Pettah', pos: [6.9344, 79.8451] },
                    { name: 'Gampuri', pos: [6.9800, 80.1200] },
                    { name: 'Hatton', pos: [6.8900, 80.5900] },
                    { name: 'Nuwara Eliya', pos: [6.9497, 80.7891] }
                ],
                path: [[6.9344, 79.8451], [6.9800, 80.1200], [7.1000, 80.3500], [6.8900, 80.5900], [6.9497, 80.7891]]
            },
            {
                id: '03',
                color: '#ef4444',
                name: { en: 'Colombo - Katunayake (Express)', si: 'කොළඹ - කටුනායක' },
                stops: [{ name: 'Pettah', pos: [6.9344, 79.8451] }, { name: 'Katunayake Airport', pos: [7.1810, 79.8837] }],
                path: [[6.9344, 79.8451], [7.0500, 79.8800], [7.1810, 79.8837]]
            },
            {
                id: '08',
                color: '#f59e0b',
                name: { en: 'Colombo - Matale', si: 'කොළඹ - මාතලේ' },
                stops: [{ name: 'Pettah', pos: [6.9344, 79.8451] }, { name: 'Kandy', pos: [7.2906, 80.6337] }, { name: 'Matale', pos: [7.4675, 80.6234] }],
                path: [[6.9344, 79.8451], [7.2906, 80.6337], [7.4675, 80.6234]]
            },
            {
                id: '49',
                color: '#10b981',
                name: { en: 'Colombo - Trincomalee', si: 'කොළඹ - ත්‍රිකුණාමලය' },
                stops: [{ name: 'Pettah', pos: [6.9344, 79.8451] }, { name: 'Habarana', pos: [8.0333, 80.7500] }, { name: 'Trincomalee', pos: [8.5711, 81.2335] }],
                path: [[6.9344, 79.8451], [7.4818, 80.3609], [8.0333, 80.7500], [8.5711, 81.2335]]
            },
            {
                id: '60',
                color: '#3b82f6',
                name: { en: 'Colombo - Batticaloa', si: 'කොළඹ - මඩකලපුව' },
                stops: [{ name: 'Pettah', pos: [6.9344, 79.8451] }, { name: 'Polonnaruwa', pos: [7.9333, 81.0000] }, { name: 'Batticaloa', pos: [7.7170, 81.7010] }],
                path: [[6.9344, 79.8451], [7.9333, 81.0000], [7.7170, 81.7010]]
            },
            {
                id: '87',
                color: '#6366f1',
                name: { en: 'Colombo - Mannar', si: 'කොළඹ - මන්නාරම' },
                stops: [{ name: 'Pettah', pos: [6.9344, 79.8451] }, { name: 'Puttalam', pos: [8.0330, 79.8333] }, { name: 'Mannar', pos: [8.9810, 79.9044] }],
                path: [[6.9344, 79.8451], [8.0330, 79.8333], [8.9810, 79.9044]]
            },
            {
                id: '57',
                color: '#ec4899',
                name: { en: 'Colombo - Mullaitivu', si: 'කොළඹ - මුලතිව්' },
                stops: [{ name: 'Pettah', pos: [6.9344, 79.8451] }, { name: 'Vavuniya', pos: [8.7542, 80.4982] }, { name: 'Mullaitivu', pos: [9.2671, 80.8142] }],
                path: [[6.9344, 79.8451], [8.7542, 80.4982], [9.2671, 80.8142]]
            },
            {
                id: '22',
                color: '#14b8a6',
                name: { en: 'Colombo - Ampara', si: 'කොළඹ - අම්පාර' },
                stops: [{ name: 'Pettah', pos: [6.9344, 79.8451] }, { name: 'Maha Oya', pos: [7.5333, 81.3500] }, { name: 'Ampara', pos: [7.2911, 81.6747] }],
                path: [[6.9344, 79.8451], [7.5333, 81.3500], [7.2911, 81.6747]]
            },
            {
                id: '17',
                color: '#6366f1',
                name: { en: 'Kandy - Jaffna', si: 'මහනුවර - යාපනය' },
                stops: [{ name: 'Kandy', pos: [7.2906, 80.6337] }, { name: 'Dambulla', pos: [7.8608, 80.6517] }, { name: 'Anuradhapura', pos: [8.3114, 80.4037] }, { name: 'Jaffna', pos: [9.6615, 80.0255] }],
                path: [[7.2906, 80.6337], [7.8608, 80.6517], [8.3114, 80.4037], [9.3800, 80.3800], [9.6615, 80.0255]]
            },
            {
                id: '02-K',
                color: '#ec4899',
                name: { en: 'Matara - Kandy', si: 'මාතර - මහනුවර' },
                stops: [{ name: 'Matara', pos: [5.9549, 80.5550] }, { name: 'Ratnapura', pos: [6.6828, 80.3992] }, { name: 'Avissawella', pos: [6.9536, 80.2114] }, { name: 'Kandy', pos: [7.2906, 80.6337] }],
                path: [[5.9549, 80.5550], [6.1500, 80.5000], [6.6828, 80.3992], [6.9536, 80.2114], [7.2906, 80.6337]]
            },
            {
                id: '58',
                color: '#84cc16',
                name: { en: 'Anuradhapura - Trincomalee', si: 'අනුරාධපුරය - ත්‍රිකුණාමලය' },
                stops: [{ name: 'Anuradhapura', pos: [8.3114, 80.4037] }, { name: 'Horowpathana', pos: [8.5714, 80.8653] }, { name: 'Trincomalee', pos: [8.5711, 81.2335] }],
                path: [[8.3114, 80.4037], [8.5714, 80.8653], [8.5711, 81.2335]]
            },
            {
                id: '06',
                color: '#f97316',
                name: { en: 'Kurunegala - Kandy', si: 'කුරුණෑගල - මහනුවර' },
                stops: [{ name: 'Kurunegala', pos: [7.4818, 80.3609] }, { name: 'Galagedara', pos: [7.3667, 80.5167] }, { name: 'Kandy', pos: [7.2906, 80.6337] }],
                path: [[7.4818, 80.3609], [7.3667, 80.5167], [7.2906, 80.6337]]
            },
            {
                id: '350',
                color: '#ec4899',
                name: { en: 'Galle - Matara (Normal)', si: 'ගාල්ල - මාතර (සාමාන්‍ය)' },
                stops: [{ name: 'Galle', pos: [6.0367, 80.2170] }, { name: 'Ahangama', pos: [5.9722, 80.3639] }, { name: 'Weligama', pos: [5.9722, 80.4286] }, { name: 'Matara', pos: [5.9549, 80.5550] }],
                path: [[6.0367, 80.2170], [5.9722, 80.3639], [5.9722, 80.4286], [5.9549, 80.5550]]
            }
        ],
        timetables: [
            { routeId: '01', type: 'Intercity', schedule: ['05:00', '06:00', '07:30', '09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '20:00'] },
            { routeId: '02', type: 'Express', schedule: ['04:30', '06:30', '08:30', '10:30', '12:30', '14:30', '16:30', '18:30', '21:00'] },
            { routeId: '06', type: 'Normal', schedule: ['05:30', '07:30', '09:30', '11:30', '13:30', '15:30', '17:30', '19:30'] },
            { routeId: '350', type: 'Normal', schedule: ['05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
            { routeId: '17', type: 'Normal', schedule: ['05:45', '09:45', '13:45', '17:45'] },
            { routeId: '02-K', type: 'Luxury', schedule: ['06:00', '10:00', '14:00', '18:00'] },
            { routeId: '58', type: 'Normal', schedule: ['07:00', '11:00', '15:00', '19:00'] },
            { routeId: '15', type: 'Normal', schedule: ['05:30', '08:30', '11:30', '14:30', '17:30', '20:30'] },
            { routeId: '48', type: 'Intercity', schedule: ['06:15', '09:45', '13:15', '16:45', '20:15'] },
            { routeId: '32', type: 'Luxury', schedule: ['07:00', '10:00', '13:00', '16:00', '19:00', '22:00'] },
            { routeId: '99', type: 'Expressway', schedule: ['05:00', '08:00', '11:00', '14:00', '17:00', '20:00'] },
            { routeId: '49', type: 'Normal', schedule: ['06:30', '09:30', '12:30', '15:30', '18:30', '21:30'] },
            { routeId: '60', type: 'Intercity', schedule: ['05:45', '08:45', '11:45', '14:45', '17:45', '20:45'] },
            { routeId: '87', type: 'Normal', schedule: ['04:30', '07:30', '10:30', '13:30', '16:30', '19:30'] }
        ],
        activeTab: 'live', // 'live' or 'timetable'
        selectedSeat: null,
        currentBookingBus: null,
        bookingStep: 1,
        onBoardBusId: null
    };

    // --- Initialize Map Layers (Google Style) ---
    const streetLayer = L.tileLayer('https://{s}.tile.osm.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' });
    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri'
    });
    const hybridLayer = L.layerGroup([
        satelliteLayer,
        L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', { opacity: 0.5 })
    ]);

    // --- Initialize Map ---
    const slBounds = L.latLngBounds([5.8, 79.5], [10.0, 82.0]); // Sri Lanka Bounding Box

    const map = L.map('map', {
        layers: [streetLayer],
        zoomControl: false,
        attributionControl: false,
        maxBounds: slBounds,
        maxBoundsViscosity: 1.0,
        minZoom: 8
    }).setView(state.userLocation, 8);

    // --- District & City Labels (25 Districts) ---
    const districts = [
        { name: { en: 'Colombo', si: 'කොළඹ' }, pos: [6.9271, 79.8612] },
        { name: { en: 'Gampaha', si: 'ගම්පහ' }, pos: [7.0840, 79.9912] },
        { name: { en: 'Kalutara', si: 'කළුතර' }, pos: [6.5854, 79.9607] },
        { name: { en: 'Kandy', si: 'මහනුවර' }, pos: [7.2906, 80.6337] },
        { name: { en: 'Matale', si: 'මාතලේ' }, pos: [7.4675, 80.6234] },
        { name: { en: 'Nuwara Eliya', si: 'නුවරඑළිය' }, pos: [6.9497, 80.7891] },
        { name: { en: 'Galle', si: 'ගාල්ල' }, pos: [6.0367, 80.2170] },
        { name: { en: 'Matara', si: 'මාතර' }, pos: [5.9549, 80.5550] },
        { name: { en: 'Hambantota', si: 'හම්බන්තොට' }, pos: [6.1246, 81.1245] },
        { name: { en: 'Jaffna', si: 'යාපනය' }, pos: [9.6615, 80.0255] },
        { name: { en: 'Kilinochchi', si: 'කිලිනොච්චිය' }, pos: [9.3900, 80.4000] },
        { name: { en: 'Mannar', si: 'මන්නාරම' }, pos: [8.9810, 79.9044] },
        { name: { en: 'Vavuniya', si: 'වවුනියාව' }, pos: [8.7542, 80.4982] },
        { name: { en: 'Mullaitivu', si: 'මුලතිව්' }, pos: [9.2671, 80.8142] },
        { name: { en: 'Batticaloa', si: 'මඩකලපුව' }, pos: [7.7170, 81.7010] },
        { name: { en: 'Ampara', si: 'අම්පාර' }, pos: [7.2911, 81.6747] },
        { name: { en: 'Trincomalee', si: 'ත්‍රිකුණාමලය' }, pos: [8.5711, 81.2335] },
        { name: { en: 'Kurunegala', si: 'කුරුණෑගල' }, pos: [7.4818, 80.3609] },
        { name: { en: 'Puttalam', si: 'පුත්තලම' }, pos: [8.0330, 79.8333] },
        { name: { en: 'Anuradhapura', si: 'අනුරාධපුරය' }, pos: [8.3114, 80.4037] },
        { name: { en: 'Polonnaruwa', si: 'පොළොන්නරුව' }, pos: [7.9333, 81.0000] },
        { name: { en: 'Badulla', si: 'බදුල්ල' }, pos: [6.9934, 81.0550] },
        { name: { en: 'Moneragala', si: 'මොනරාගල' }, pos: [6.8724, 81.3507] },
        { name: { en: 'Ratnapura', si: 'රත්නපුරය' }, pos: [6.6828, 80.3992] },
        { name: { en: 'Kegalle', si: 'කෑගල්ල' }, pos: [7.2520, 80.3450] }
    ];

    const districtLayer = L.layerGroup();
    districts.forEach(district => {
        const labelIcon = L.divIcon({
            className: 'city-label-container',
            html: `<div class="city-label">
                        <div class="city-dot"></div>
                        <span class="city-name-si">${district.name.si}</span>
                        <span class="city-name-en">${district.name.en}</span>
                   </div>`,
            iconSize: [120, 40],
            iconAnchor: [10, 20]
        });
        L.marker(district.pos, { icon: labelIcon, zIndexOffset: -500 }).addTo(districtLayer);
    });

    // Layer Toggle Control
    const baseMaps = {
        "Default View": streetLayer,
        "Satellite View": satelliteLayer,
        "Hybrid Concept": hybridLayer
    };
    const overlayMaps = {
        "Show Districts": districtLayer
    };
    L.control.layers(baseMaps, overlayMaps, { position: 'topright' }).addTo(map);
    districtLayer.addTo(map);

    // --- Bus & Route Visuals ---
    const createBusIcon = (heading = 0, color = '#CE1126') => {
        return L.divIcon({
            className: 'bus-marker-container',
            html: `<div style="transform: rotate(${heading}deg);" class="bus-icon-3d">
                        <div class="bus-body" style="background: ${color};">
                            <div class="bus-window"></div>
                            <div class="bus-stripe"></div>
                        </div>
                        <div class="bus-glow" style="box-shadow: 0 0 15px ${color}88;"></div>
                   </div>`,
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });
    };

    // Draw Routes with simulated 'Traffic'
    state.routes.forEach(route => {
        const polyline = L.polyline(route.path, {
            color: route.color,
            weight: 5,
            opacity: 0.3,
            dashArray: '10, 10'
        }).addTo(map);

        // Add Stops
        route.stops.forEach(stop => {
            L.marker(stop.pos, {
                icon: L.divIcon({ className: 'stop-marker', iconSize: [12, 12] })
            }).addTo(map).bindPopup(`<b class="font-bold">${stop.name}</b><br>Stop on Route ${route.id}`);
        });
    });

    // --- Logic & Simulation ---
    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };

    const initializeBuses = () => {
        state.routes.forEach((route) => {
            // Increased density: 3 buses per route for full coverage
            for (let i = 0; i < 3; i++) {
                const startIndex = Math.floor(Math.random() * (route.path.length - 1));
                const bus = {
                    id: `${route.id}-${i}`,
                    routeId: route.id,
                    routeName: route.name,
                    color: route.color,
                    position: [...route.path[startIndex]],
                    targetNodeIndex: startIndex + 1,
                    heading: 0,
                    speed: Math.floor(Math.random() * 40) + 30, // Optimized speed
                    status: Math.random() > 0.4 ? 'On Time' : 'Delayed (+5m)',
                    // PASSENGER FEATURES
                    seats: Math.floor(Math.random() * 35),
                    facilities: {
                        ac: Math.random() > 0.3,
                        wifi: Math.random() > 0.6,
                        usb: Math.random() > 0.4
                    },
                    baseFare: 50 + Math.floor(Math.random() * 30),
                    marker: null
                };
                bus.marker = L.marker(bus.position, { icon: createBusIcon(0, bus.color) }).addTo(map);
                state.buses.push(bus);
            }
        });
    };

    const updateBusPositions = () => {
        state.buses.forEach(bus => {
            const route = state.routes.find(r => r.id === bus.routeId);
            const currentNode = bus.position;
            const targetNode = route.path[bus.targetNodeIndex];

            const lerp = 0.002 + (Math.random() * 0.002);
            const newLat = currentNode[0] + (targetNode[0] - currentNode[0]) * lerp;
            const newLng = currentNode[1] + (targetNode[1] - currentNode[1]) * lerp;

            const dy = targetNode[1] - currentNode[1];
            const dx = targetNode[0] - currentNode[0];
            bus.heading = Math.atan2(dy, dx) * 180 / Math.PI + 90;
            bus.speed = Math.floor(Math.random() * 10) + 35;

            bus.position = [newLat, newLng];
            bus.marker.setLatLng(bus.position);
            bus.marker.setIcon(createBusIcon(bus.heading, bus.color));

            const distStop = calculateDistance(newLat, newLng, targetNode[0], targetNode[1]);
            if (distStop < 0.1) {
                bus.targetNodeIndex = (bus.targetNodeIndex + 1) % route.path.length;
            }
        });

        // Use the smart render if the live tab is active
        if (state.activeTab === 'live') {
            updateDashboard();
        }

        // AUTO-FOLLOW IF ON BOARD
        if (state.onBoardBusId) {
            const boardedBus = state.buses.find(b => b.id === state.onBoardBusId);
            if (boardedBus) {
                map.panTo(boardedBus.position, { animate: true, duration: 0.5 });
            }
        }
    };

    // --- UI Logic ---
    const updateDashboard = (filter = '') => {
        if (state.activeTab === 'live') {
            const from = document.getElementById('origin-search').value.toLowerCase().trim();
            const to = document.getElementById('destination-search').value.toLowerCase().trim();
            if (from || to) {
                findBuses();
            } else {
                renderBuses(state.buses);
            }
        } else {
            renderTimetables();
        }
    };

    const formatToAMPM = (time24) => {
        const [h, m] = time24.split(':');
        let hours = parseInt(h);
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        return `${hours}:${m} ${ampm}`;
    };

    const getPeriodInfo = (time) => {
        const hour = parseInt(time.split(':')[0]);
        if (hour >= 5 && hour < 12) return { icon: '🌤️', label: 'Morning', color: 'text-orange-500' };
        if (hour >= 12 && hour < 17) return { icon: '☀️', label: 'Midday', color: 'text-yellow-600' };
        if (hour >= 17 && hour < 21) return { icon: '🌇', label: 'Evening', color: 'text-blue-500' };
        return { icon: '🌙', label: 'Night', color: 'text-indigo-600' };
    };

    // --- City Coordinates Database for Location Search ---
    const cityCoords = {
        'colombo': [6.9271, 79.8612], 'pettah': [6.9344, 79.8451], 'kandy': [7.2906, 80.6337],
        'galle': [6.0367, 80.2170], 'matara': [5.9549, 80.5550], 'jaffna': [9.6615, 80.0255],
        'trincomalee': [8.5711, 81.2335], 'anuradhapura': [8.3114, 80.4037], 'kurunegala': [7.4818, 80.3609],
        'ratnapura': [6.6828, 80.3992], 'badulla': [6.9934, 81.0550], 'nuwara eliya': [6.9497, 80.7891],
        'kegalle': [7.2520, 80.3450], 'warakapola': [7.2241, 80.1983], 'mawanella': [7.2519, 80.4442],
        'makumbura': [6.8407, 79.9658], 'vavuniya': [8.7542, 80.4982], 'habarana': [8.0374, 80.7516],
        'avissawella': [6.9536, 80.2114], 'embilipitiya': [6.3386, 80.8437], 'katharagama': [6.4131, 81.3323],
        'bandarawela': [6.8300, 80.9880], 'hatton': [6.8900, 80.5900], 'katunayake': [7.1810, 79.8837],
        'matale': [7.4675, 80.6234], 'batticaloa': [7.7170, 81.7010], 'polonnaruwa': [7.9333, 81.0000],
        'mannar': [8.9810, 79.9044], 'puttalam': [8.0330, 79.8333], 'mullaitivu': [9.2671, 80.8142],
        'ampara': [7.2911, 81.6747], 'maha oya': [7.5333, 81.3500], 'dambulla': [7.8608, 80.6517],
        'horowpathana': [8.5714, 80.8653], 'galagedara': [7.3667, 80.5167], 'ahangama': [5.9722, 80.3639],
        'weligama': [5.9722, 80.4286]
    };

    const renderTimetables = () => {
        const busList = document.getElementById('bus-list');
        const from = document.getElementById('origin-search').value.toLowerCase().trim();
        const to = document.getElementById('destination-search').value.toLowerCase().trim();

        let filteredRoutes = state.routes.filter(route => {
            const stopsNames = route.stops.map(s => s.name.toLowerCase());
            const routeNameEn = route.name.en.toLowerCase();
            const routeNameSi = route.name.si.toLowerCase();

            // Check if From matches either stop name or route name
            const fromMatch = from === '' ||
                stopsNames.some(s => s.includes(from)) ||
                routeNameEn.includes(from) ||
                routeNameSi.includes(from);

            // Check if To matches either stop name or route name
            const toMatch = to === '' ||
                stopsNames.some(s => s.includes(to)) ||
                routeNameEn.includes(to) ||
                routeNameSi.includes(to);

            if (!fromMatch || !toMatch) return false;

            // Strict sequence check: if both From and To provided as stops, verify order
            if (from !== '' && to !== '') {
                const fIndex = stopsNames.findIndex(s => s.includes(from));
                const tIndex = stopsNames.findIndex(s => s.includes(to));

                // If both are found in the stops, from MUST be before to
                if (fIndex !== -1 && tIndex !== -1 && fIndex >= tIndex) return false;

                // Special case: If From is in name (e.g. "Colombo") but not specific stop,
                // and To is a stop, it's a match. (e.g. Colombo -> Kurunegala)
                // This is generally handled by the name match above.
            }

            return true;
        });

        if (filteredRoutes.length === 0) {
            busList.innerHTML = `
                <div class="text-center py-12">
                    <p class="text-gray-400 font-bold uppercase text-[10px] tracking-widest">${state.language === 'en' ? 'No schedules found' : 'කාලසටහන් හමු නොවීය'}</p>
                    <button onclick="document.getElementById('origin-search').value='';document.getElementById('destination-search').value='';updateDashboard();" class="mt-4 px-4 py-2 bg-gray-100 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-200 transition-all">Clear Search</button>
                </div>`;
            return;
        }

        busList.innerHTML = filteredRoutes.map(route => {
            const table = state.timetables.find(t => t.routeId === route.id);
            const now = new Date();
            const currentTotalMins = now.getHours() * 60 + now.getMinutes();

            // Trip calculation
            const tripDist = route.path.length * 15; // Rough estimate
            const tripTime = Math.ceil(tripDist / 5) + (route.stops.length * 5); // Rough min duration

            // Find next bus
            let nextBus = null;
            let timeRemainingMsg = "";

            for (let time of table.schedule) {
                const [h, m] = time.split(':').map(Number);
                const busTotalMins = h * 60 + m;
                if (busTotalMins > currentTotalMins) {
                    nextBus = time;
                    const diff = busTotalMins - currentTotalMins;
                    timeRemainingMsg = diff < 60 ? `In ${diff} mins` : `In ${Math.floor(diff / 60)}h ${diff % 60}m`;
                    break;
                }
            }
            if (!nextBus) { nextBus = table.schedule[0]; timeRemainingMsg = "Tomorrow"; }

            // Check for a real bus on this route nearby
            const activeBus = state.buses.find(b => b.routeId === route.id);

            return `
                <div class="timetable-card relative bg-white/70 dark:bg-gray-800/70 p-6 rounded-[32px] flex flex-col gap-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all mb-4 overflow-hidden group">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-gray-50 dark:bg-gray-700/30 rounded-full -mr-16 -mt-16 transition-all group-hover:scale-110"></div>

                    <div class="flex justify-between items-start relative z-10">
                        <div class="flex items-center gap-4">
                            <div class="text-white w-12 h-12 flex items-center justify-center rounded-2xl font-black text-lg shadow-lg" style="background: ${route.color}">
                                ${route.id}
                            </div>
                            <div>
                                <h3 class="font-black text-gray-900 dark:text-white text-base leading-tight">
                                    ${state.language === 'en' ? route.name.en : route.name.si}
                                </h3>
                                <div class="flex items-center gap-3 mt-1.5">
                                    <span class="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-700 text-[9px] font-black text-gray-500 uppercase">${table.type}</span>
                                    <div class="flex items-center gap-1 text-[9px] font-bold text-gray-400">
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                        Est. ${Math.floor(tripTime / 60)}h ${tripTime % 60}m
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="text-right">
                            <span class="text-[8px] font-black text-gray-400 uppercase tracking-widest">Next Departure</span>
                            <div class="text-xl font-black text-red-600 dark:text-red-400 mt-0.5">${formatToAMPM(nextBus)}</div>
                            <span class="inline-block mt-1 px-3 py-0.5 rounded-full bg-red-50 dark:bg-red-900/20 text-[9px] font-black text-red-500 animate-pulse">${timeRemainingMsg}</span>
                        </div>
                    </div>

                    <!-- Stops Timeline (Mini) -->
                    <div class="flex items-center gap-2 px-1 py-1">
                        ${route.stops.map((stop, idx) => `
                            <div class="flex items-center gap-1">
                                <span class="w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-blue-500' : idx === route.stops.length - 1 ? 'bg-red-500' : 'bg-gray-300 dark:bg-gray-600'}"></span>
                                ${idx === 0 || idx === route.stops.length - 1 ? `<span class="text-[8px] font-bold text-gray-400 uppercase truncate max-w-[50px]">${stop.name}</span>` : ''}
                                ${idx < route.stops.length - 1 ? `<div class="w-4 h-[1px] bg-gray-100 dark:bg-gray-700"></div>` : ''}
                            </div>
                        `).join('')}
                    </div>

                    <div class="timetable-grid-enhanced gap-3 relative z-10">
                        ${table.schedule.map(time => {
                const [h, m] = time.split(':').map(Number);
                const startTimeMins = h * 60 + m;
                const endTimeMins = startTimeMins + tripTime;

                const endH = Math.floor(endTimeMins / 60) % 24;
                const endM = endTimeMins % 60;
                const endTime = `${endH.toString().padStart(2, '0')}:${endM.toString().padStart(2, '0')}`;

                const isPast = startTimeMins < currentTotalMins;
                const isNext = time === nextBus;
                const period = getPeriodInfo(time);

                return `
                                <div class="relative group/slot">
                                    <div class="time-slot-next flex flex-col items-center py-2 px-1 rounded-2xl transition-all shadow-sm border
                                        ${isPast ? 'bg-gray-50/50 dark:bg-gray-800/20 border-transparent opacity-40 grayscale' :
                        isNext ? 'bg-white dark:bg-gray-700 border-red-500 dark:border-red-400 ring-4 ring-red-50 dark:ring-red-900/10 scale-105 z-10' :
                            'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:-translate-y-1'}">
                                        
                                        <span class="text-[7px] ${period.color} font-black uppercase mb-1">
                                            ${period.icon} ${period.label}
                                        </span>
                                        
                                        <div class="flex flex-col items-center leading-none gap-0.5">
                                            <span class="text-[10px] font-black text-gray-900 dark:text-gray-100">${formatToAMPM(time).split(' ')[0]}</span>
                                            <div class="h-2 w-[1px] bg-gray-300 dark:bg-gray-600"></div>
                                            <span class="text-[10px] font-black text-red-600 dark:text-red-400">${formatToAMPM(endTime).split(' ')[0]}</span>
                                        </div>
                                        
                                        <span class="text-[7px] font-bold text-gray-400 uppercase mt-1">${formatToAMPM(time).split(' ')[1]}</span>

                                        ${activeBus && isNext ? `
                                            <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[5px] font-black px-1.5 py-0.5 rounded-full whitespace-nowrap shadow-md z-20">LIVE</div>
                                        ` : ''}
                                    </div>
                                </div>
                            `;
            }).join('')}
                    </div>
                </div>
            `;
        }).join('');
    };

    window.focusBus = (busId) => {
        const bus = state.buses.find(b => b.id === busId);
        if (bus) {
            map.flyTo(bus.position, 16, { duration: 2 });
            bus.marker.bindPopup(`<div class="p-2 font-bold text-center">Bus ${bus.id}<br><span class="text-xs text-green-600">${bus.speed} km/h</span></div>`).openPopup();
        }
    };

    window.boardBus = (busId) => {
        if (state.onBoardBusId === busId) {
            state.onBoardBusId = null;
            alert(state.language === 'en' ? "You have ended your trip." : "ඔබගේ ගමන අවසන් කරන ලදී.");
        } else {
            state.onBoardBusId = busId;
            const bus = state.buses.find(b => b.id === busId);
            map.flyTo(bus.position, 17, { duration: 1.5 });
            alert(state.language === 'en' ? `Welcome On Board! Live tracking active for Bus ${bus.id}` : `ඔබ දැන් බස් රථයේ සිටී! සජීවී පිහිටීම සක්‍රීය කර ඇත.`);
        }
        updateDashboard();
    };

    // --- Weather & Time ---
    const updateTime = () => {
        const now = new Date();
        document.getElementById('current-time').innerText = now.toLocaleTimeString('en-US', { hour12: false });
    };

    // --- Weather Visual Layers ---
    let weatherLayers = [];
    const weatherZones = [
        { name: 'Colombo Area', pos: [6.9271, 79.8612], radius: 25000 },
        { name: 'Central Highlands', pos: [7.2906, 80.6337], radius: 40000 },
        { name: 'Southern Coast', pos: [6.0367, 80.2170], radius: 30000 }
    ];

    const updateWeatherMap = (active) => {
        // Clear existing
        weatherLayers.forEach(l => map.removeLayer(l));
        weatherLayers = [];

        if (active) {
            weatherZones.forEach(zone => {
                // Circular Area
                const zoneCircle = L.circle(zone.pos, {
                    radius: zone.radius,
                    color: '#3b82f6',
                    fillColor: '#60a5fa',
                    fillOpacity: 0.15,
                    weight: 1,
                    className: 'weather-zone-animate'
                }).addTo(map);
                weatherLayers.push(zoneCircle);

                // 3D Cloud Marker
                const cloudIcon = L.divIcon({
                    className: 'cloud-marker-container',
                    html: `<div class="cloud-marker">
                                <div class="cloud-body">
                                    <span>☁️</span>
                                    <span class="cloud-depth">☁️</span>
                                </div>
                           </div>`,
                    iconSize: [50, 50],
                    iconAnchor: [25, 25]
                });

                const cloudMarker = L.marker([zone.pos[0] + 0.02, zone.pos[1] + 0.02], {
                    icon: cloudIcon,
                    zIndexOffset: 1000
                }).addTo(map);
                weatherLayers.push(cloudMarker);
            });
            // Add a subtle blue tint to the whole map area
            document.getElementById('map').style.filter = 'saturate(1.2) hue-rotate(5deg) brightness(0.9)';
        } else {
            document.getElementById('map').style.filter = 'none';
        }
    };

    const fetchWeather = async () => {
        try {
            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=7.8731&longitude=80.7718&current_weather=true`);
            const data = await res.json();
            const w = data.current_weather;
            const temp = Math.round(w.temperature);
            document.getElementById('current-temp').innerText = `${temp}°C`;

            const codes = { 0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️', 61: '🌧️', 63: '🌧️', 65: '🌧️', 80: '🌧️', 95: '⛈️' };
            const icon = codes[w.weathercode] || '🌤️';
            document.getElementById('weather-icon').innerText = icon;

            // Trigger Rain UI if code matches rain
            const isRaining = [61, 63, 65, 80, 95].includes(w.weathercode);
            // FOR DEMO: If current code isn't rain, randomly simulate it to show the user
            const finalRain = isRaining || Math.random() > 0.7;

            toggleRainUI(finalRain, icon);
            updateWeatherMap(finalRain);
            document.getElementById('weather-desc').innerText = finalRain ? "Rainy (Live)" : "Clear Sky";
        } catch (e) {
            document.getElementById('weather-desc').innerText = "Active";
        }
    };

    const toggleRainUI = (active, icon) => {
        const body = document.getElementById('body-root');
        const container = document.getElementById('rain-container');

        if (active) {
            body.classList.add('rain-active');
            if (container.children.length === 0) {
                for (let i = 0; i < 150; i++) {
                    const drop = document.createElement('div');
                    drop.className = 'rain-drop';
                    drop.style.left = Math.random() * 100 + '%';
                    drop.style.animationDuration = (0.5 + Math.random() * 0.5) + 's';
                    drop.style.animationDelay = Math.random() * 2 + 's';
                    container.appendChild(drop);
                }
            }

            // Add Weather Alert if not present
            if (!document.getElementById('weather-alert-badge')) {
                const alert = document.createElement('div');
                alert.id = 'weather-alert-badge';
                alert.className = 'weather-alert';
                alert.innerHTML = `
                    <span class="text-xl">${icon}</span>
                    <div class="flex flex-col">
                        <span class="text-[10px] font-black text-white uppercase tracking-tighter">Weather Alert: Heavy Rain</span>
                        <span class="text-[8px] font-bold text-blue-400 uppercase tracking-widest">Precipitation Detected on Satellite</span>
                    </div>
                `;
                document.querySelector('main').appendChild(alert);
            }
        } else {
            body.classList.remove('rain-active');
            container.innerHTML = '';
            const alert = document.getElementById('weather-alert-badge');
            if (alert) alert.remove();
        }
    };

    // --- Route Planner Logic ---
    const findBuses = () => {
        const from = document.getElementById('origin-search').value.toLowerCase().trim();
        const to = document.getElementById('destination-search').value.toLowerCase().trim();
        const busList = document.getElementById('bus-list');

        if (!from && !to) {
            renderBuses(state.buses);
            return;
        }

        let filteredBuses = state.buses.filter(bus => {
            const route = state.routes.find(r => r.id === bus.routeId);
            const stopsNames = route.stops.map(s => s.name.toLowerCase());
            const routeNameEn = route.name.en.toLowerCase();
            const routeNameSi = route.name.si.toLowerCase();

            // Logic: Is searched location part of this route's stops or path?
            const fromMatch = from === '' ||
                stopsNames.some(s => s.includes(from)) ||
                routeNameEn.includes(from) ||
                routeNameSi.includes(from);

            const toMatch = to === '' ||
                stopsNames.some(s => s.includes(to)) ||
                routeNameEn.includes(to) ||
                routeNameSi.includes(to);

            if (!fromMatch || !toMatch) return false;

            // sequence check
            if (from !== '' && to !== '') {
                const fIndex = stopsNames.findIndex(s => s.includes(from));
                const tIndex = stopsNames.findIndex(s => s.includes(to));
                if (fIndex !== -1 && tIndex !== -1 && fIndex >= tIndex) return false;
            }

            return true;
        });

        // Calculate metadata for filtered results
        filteredBuses.forEach(bus => {
            const route = state.routes.find(r => r.id === bus.routeId);
            let searchPt = state.userLocation;

            // If from search, find coordinate for that city
            if (from && cityCoords[from]) {
                searchPt = cityCoords[from];
            } else if (from) {
                // Try partial match in city database
                const cityKey = Object.keys(cityCoords).find(k => k.includes(from));
                if (cityKey) searchPt = cityCoords[cityKey];
            }

            const distToSearch = calculateDistance(searchPt[0], searchPt[1], bus.position[0], bus.position[1]);
            bus.currentDist = distToSearch;
            bus.currentEta = Math.ceil(distToSearch * 6);
            bus.targetHaltName = from ? (from.toUpperCase()) : (state.language === 'en' ? 'Your Location' : 'ඔබගේ ස්ථානය');

            // Destination calc
            let destPos = route.stops[route.stops.length - 1].pos;
            if (to && cityCoords[to]) destPos = cityCoords[to];
            const distDest = calculateDistance(destPos[0], destPos[1], bus.position[0], bus.position[1]);
            const arrivalDate = new Date(new Date().getTime() + Math.ceil(distDest * 6) * 60000);
            bus.destArrivalTime = arrivalDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
        });

        filteredBuses.sort((a, b) => a.currentEta - b.currentEta);
        renderBuses(filteredBuses, true);

        if (filteredBuses.length > 0) {
            const topBus = filteredBuses[0];
            highlightRouteOnMap(topBus.routeId);
            const group = new L.featureGroup(filteredBuses.map(b => b.marker));
            map.fitBounds(group.getBounds().pad(0.2));
        }
    };

    let activeRouteLayer = null;
    const highlightRouteOnMap = (routeId) => {
        if (activeRouteLayer) map.removeLayer(activeRouteLayer);

        const route = state.routes.find(r => r.id === routeId);
        if (route) {
            activeRouteLayer = L.polyline(route.path, {
                color: '#CE1126',
                weight: 8,
                opacity: 0.8,
                lineJoin: 'round',
                dashArray: null
            }).addTo(map);

            // Add a glowing effect to the active route
            activeRouteLayer.bindTooltip(`Route ${routeId}: ${route.name.en}`, { sticky: true });
        }
    };

    const renderBuses = (busesToRender, highlightFirst = false) => {
        const busList = document.getElementById('bus-list');

        if (busesToRender.length === 0) {
            busList.innerHTML = `
                <div class="text-center py-12">
                    <p class="text-gray-400 font-bold uppercase text-[10px] tracking-widest">${state.language === 'en' ? 'No direct buses found' : 'ඍජු බස් රථ හමු නොවීය'}</p>
                    <p class="text-[9px] text-gray-400 mt-2 px-6 italic">Try searching for major cities like "Kurunegala", "Kegalle" or "Colombo"</p>
                    <button onclick="location.reload()" class="mt-4 px-4 py-2 bg-gray-100 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-gray-200 transition-all">Clear All</button>
                </div>`;
            return;
        }

        // --- SMART UPDATE LOGIC ---
        // Instead of replacing innerHTML every second (which kills scrolling), 
        // we check if we need to create the list or just update values.
        const existingCards = busList.querySelectorAll('.bus-card');

        // If the number of buses changed or it's first render, rebuild the list
        if (existingCards.length !== busesToRender.length) {
            busList.innerHTML = busesToRender.map((bus, index) => {
                const dist = bus.currentDist || calculateDistance(state.userLocation[0], state.userLocation[1], bus.position[0], bus.position[1]);
                const eta = bus.currentEta || Math.ceil(dist * 6);
                const fare = Math.max(40, Math.ceil(dist * 5.5) + bus.baseFare);
                const isDelayed = bus.status.includes('Delayed');
                const isBestMatch = highlightFirst && index === 0;
                const isLongDistance = ['01', '15', '48', '32'].includes(bus.routeId);
                const targetHalt = bus.targetHaltName || (state.language === 'en' ? 'Your Location' : 'ඔබගේ ස්ථානය');

                const isArrivingSoon = eta < 5;

                return `
                    <div class="bus-card relative bg-white/60 p-5 rounded-[28px] flex flex-col gap-3 cursor-pointer shadow-sm hover:shadow-md ${isBestMatch ? 'ring-2 ring-sltb ring-offset-4 ring-offset-white' : ''}" 
                         id="card-${bus.id}" onclick="window.focusBus('${bus.id}')" style="border-left: 8px solid ${bus.color}">
                        
                        ${isBestMatch ? `
                            <div class="absolute -top-3 right-5 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-[9px] font-black px-4 py-1.5 rounded-full shadow-lg border-2 border-white flex items-center gap-1.5 animate-pulse">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                                ARRIVING NEXT AT ${targetHalt.toUpperCase()}
                            </div>` : ''}
                        
                        ${isArrivingSoon && !isBestMatch ? `
                            <div class="absolute -top-3 right-5 bg-green-500 text-white text-[9px] font-black px-3 py-1 rounded-full shadow-md animate-bounce">ARRIVING SOON</div>
                        ` : ''}

                        <div class="flex justify-between items-start">
                            <div class="flex items-center gap-3">
                                <div class="text-white px-3 py-1 rounded-lg font-black" style="background: ${bus.color}">${bus.routeId}</div>
                                <div>
                                    <h3 class="font-bold text-gray-900 leading-none">${state.language === 'en' ? bus.routeName.en : bus.routeName.si}</h3>
                                    <div class="flex items-center gap-2 mt-1.5">
                                        <span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider speed-val">${bus.speed} km/h</span>
                                        <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
                                        <span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider dist-val">${dist.toFixed(1)} km away</span>
                                    </div>
                                </div>
                            </div>
                            <div class="px-2 py-1 rounded-md text-[9px] font-black uppercase ${isDelayed ? 'status-delayed' : 'status-ontime'}">${bus.status}</div>
                        </div>

                        <div class="flex items-center justify-between border-y border-gray-100/50 py-3 my-1">
                            <div class="flex gap-2">
                                ${bus.facilities.ac ? `<span title="AC" class="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-[10px]">❄️</span>` : ''}
                                ${bus.facilities.wifi ? `<span title="WiFi" class="w-6 h-6 rounded-lg bg-indigo-50 flex items-center justify-center text-[10px]">📶</span>` : ''}
                                ${bus.facilities.usb ? `<span title="USB" class="w-6 h-6 rounded-lg bg-orange-50 flex items-center justify-center text-[10px]">🔌</span>` : ''}
                            </div>
                            <div class="flex items-center gap-2">
                                <span class="text-[10px] font-bold text-gray-500 uppercase">${state.language === 'en' ? 'Seats' : 'ආසන'}</span>
                                <span class="px-3 py-1 ${bus.seats > 5 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} rounded-full text-[10px] font-black">${bus.seats}</span>
                            </div>
                        </div>

                        <div class="flex justify-between items-end">
                            <div class="flex flex-col">
                                <span class="text-[9px] font-bold text-gray-400 uppercase tracking-widest">${state.language === 'en' ? 'Est. Fare' : 'ටිකට් මිල'}</span>
                                <span class="text-sm font-black text-gray-800 fare-val">Rs. ${fare}.00</span>
                            </div>
                            <div class="flex flex-col items-end gap-2 text-right">
                                    <div class="flex gap-2">
                                        <button onclick="event.stopPropagation(); window.boardBus('${bus.id}')" 
                                                class="flex items-center gap-1.5 ${state.onBoardBusId === bus.id ? 'bg-red-600' : 'bg-sltb'} text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-red-200">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                            ${state.onBoardBusId === bus.id ? (state.language === 'en' ? 'End Trip' : 'ගමන අවසන්') : (state.language === 'en' ? 'Board Bus' : 'බස් එකට නගින්න')}
                                        </button>
                                        ${isLongDistance ? `
                                            <button onclick="event.stopPropagation(); window.openBooking('${bus.id}', ${fare})" class="bg-gray-900 text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-sltb transition-colors shadow-lg shadow-gray-200">${state.language === 'en' ? 'Book Seat' : 'ආසනයක් වෙන් කරන්න'}</button>
                                        ` : ''}
                                    </div>
                                    <span class="text-2xl font-black text-gray-900 eta-val">${eta} <small class="text-xs text-gray-400 uppercase">min</small></span>
                                    <div class="text-[8px] font-black text-[#CE1126] tracking-[0.2em] mt-0.5 uppercase">ARRIVAL AT ${targetHalt.toUpperCase()}</div>
                                    <div class="mt-2 flex items-center gap-1.5 py-1 px-2 bg-gray-900 text-white rounded-lg shadow-md animate-pulse">
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M12 2v10l4.5 4.5"/></svg>
                                        <span class="text-[9px] font-black uppercase whitespace-nowrap dest-time-val">Dest. Arrival: ${bus.destArrivalTime}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Extra Passenger Info -->
                        <div class="flex items-center gap-4 mt-2 px-1 opacity-60">
                            <div class="flex items-center gap-1">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                <span class="text-[8px] font-bold uppercase">Safe Journey Insured</span>
                            </div>
                            <div class="flex items-center gap-1">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                <span class="text-[8px] font-bold uppercase tracking-tighter">Real-Time Sync</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        } else {
            // Update individual values of existing cards to prevent scroll jump
            busesToRender.forEach(bus => {
                const card = document.getElementById(`card-${bus.id}`);
                if (!card) return;

                const dist = bus.currentDist || calculateDistance(state.userLocation[0], state.userLocation[1], bus.position[0], bus.position[1]);
                const eta = bus.currentEta || Math.ceil(dist * 6);
                const fare = Math.max(40, Math.ceil(dist * 5.5) + bus.baseFare);

                card.querySelector('.speed-val').innerText = `${bus.speed} km/h`;
                card.querySelector('.dist-val').innerText = `${dist.toFixed(1)} km away`;
                card.querySelector('.eta-val').innerHTML = `${eta} <small class="text-xs text-gray-400 uppercase">min</small>`;
                card.querySelector('.fare-val').innerText = `Rs. ${fare}.00`;

                const destTimeEl = card.querySelector('.dest-time-val');
                if (destTimeEl) destTimeEl.innerText = `Dest. Arrival: ${bus.destArrivalTime}`;
            });
        }
    };

    // --- Theme Logic ---
    const initTheme = () => {
        const themeToggle = document.getElementById('theme-toggle');
        const sunIcon = document.getElementById('sun-icon');
        const moonIcon = document.getElementById('moon-icon');
        const body = document.getElementById('body-root');

        themeToggle.addEventListener('click', () => {
            const isDark = body.classList.toggle('dark');
            sunIcon.classList.toggle('hidden', !isDark);
            moonIcon.classList.toggle('hidden', isDark);

            // Map tile adjustment if necessary
            // For now, Leaflet tiles stay standard but we could swap them here
        });
    };

    // --- Sidebar Tabs Logic ---
    const setupTabs = () => {
        const tabLive = document.getElementById('tab-live');
        const tabTimetable = document.getElementById('tab-timetable');

        const setActiveTab = (active) => {
            state.activeTab = active;
            const activeClass = 'flex-1 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all bg-white dark:bg-gray-700 shadow-sm text-gray-800 dark:text-white';
            const inactiveClass = 'flex-1 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400';

            tabLive.className = (active === 'live') ? activeClass : inactiveClass;
            tabTimetable.className = (active === 'timetable') ? activeClass : inactiveClass;

            if (active === 'live') {
                document.getElementById('dash-title').setAttribute('data-en', 'Nearby Buses');
                document.getElementById('dash-title').setAttribute('data-si', 'අවට ඇති බස් රථ');
                document.getElementById('dash-subtitle').setAttribute('data-en', 'Live GPS Satellite Network');
                document.getElementById('dash-subtitle').setAttribute('data-si', 'සජීවී GPS දත්ත ජාලය');
            } else {
                document.getElementById('dash-title').setAttribute('data-en', 'Bus Timetable');
                document.getElementById('dash-title').setAttribute('data-si', 'බස් කාලසටහන');
                document.getElementById('dash-subtitle').setAttribute('data-en', 'Scheduled Departure Times');
                document.getElementById('dash-subtitle').setAttribute('data-si', 'නියමිත පිටත්වීමේ වේලාවන්');
            }
            translateUI();
            updateDashboard();
        };

        tabLive.addEventListener('click', () => setActiveTab('live'));
        tabTimetable.addEventListener('click', () => setActiveTab('timetable'));
    };

    // --- Event Listeners ---
    initTheme();
    setupTabs();
    document.getElementById('find-route-btn').addEventListener('click', updateDashboard);
    document.getElementById('origin-search').addEventListener('input', updateDashboard);
    document.getElementById('destination-search').addEventListener('input', updateDashboard);

    document.getElementById('btn-en').addEventListener('click', () => {
        state.language = 'en';
        translateUI();
        updateDashboard();
    });
    document.getElementById('btn-si').addEventListener('click', () => {
        state.language = 'si';
        translateUI();
        updateDashboard();
    });

    const translateUI = () => {
        document.querySelectorAll('[data-en]').forEach(el => {
            if (el.tagName === 'INPUT') {
                el.placeholder = state.language === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-si');
            } else {
                el.innerText = state.language === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-si');
            }
        });

        // Update active language button
        document.getElementById('btn-en').classList.toggle('active-lang', state.language === 'en');
        document.getElementById('btn-si').classList.toggle('active-lang', state.language === 'si');
    };

    document.getElementById('locate-me').addEventListener('click', () => {
        navigator.geolocation.getCurrentPosition(p => {
            state.userLocation = [p.coords.latitude, p.coords.longitude];
            map.flyTo(state.userLocation, 14);
            L.marker(state.userLocation, { icon: L.divIcon({ className: 'user-marker', iconSize: [20, 20] }) }).addTo(map);
        });
    });
    // --- Booking Logic ---
    window.openBooking = (busId, price) => {
        const bus = state.buses.find(b => b.id === busId);
        state.currentBookingBus = bus;
        state.bookingStep = 1;
        state.selectedSeat = null;

        document.getElementById('booking-modal').classList.remove('hidden');
        document.getElementById('booking-step-1').classList.remove('hidden');
        document.getElementById('booking-step-2').classList.add('hidden');
        document.getElementById('booking-step-success').classList.add('hidden');
        document.getElementById('modal-footer').classList.remove('hidden');
        document.getElementById('booking-price').innerText = `Rs. ${price}.00`;
        document.getElementById('selected-seat-label').innerText = 'NONE';
        document.getElementById('next-booking-step').disabled = true;
        document.getElementById('next-booking-step').innerText = 'Proceed to Checkout';

        renderSeatGrid();
    };

    const renderSeatGrid = () => {
        const grid = document.getElementById('seat-grid');
        const seats = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2', 'C3', 'C4', 'D1', 'D2', 'D3', 'D4'];

        grid.innerHTML = seats.map(s => {
            const isTaken = Math.random() > 0.7;
            return `<button onclick="window.selectSeat('${s}')" class="seat w-full aspect-square rounded-xl border-2 flex items-center justify-center font-bold text-xs ${isTaken ? 'taken' : 'available bg-white border-gray-100'}" ${isTaken ? 'disabled' : ''}>${s}</button>`;
        }).join('');
    };

    window.selectSeat = (seatId) => {
        state.selectedSeat = seatId;
        document.getElementById('selected-seat-label').innerText = seatId;
        document.getElementById('next-booking-step').disabled = false;

        // Highlight selected seat in UI
        document.querySelectorAll('.seat').forEach(el => {
            if (el.innerText === seatId) {
                el.classList.add('selected');
                el.classList.remove('bg-white', 'border-gray-100');
            } else if (!el.classList.contains('taken')) {
                el.classList.remove('selected');
                el.classList.add('bg-white', 'border-gray-100');
            }
        });
    };

    document.getElementById('close-booking').addEventListener('click', () => {
        document.getElementById('booking-modal').classList.add('hidden');
    });

    document.getElementById('next-booking-step').addEventListener('click', () => {
        if (state.bookingStep === 1) {
            state.bookingStep = 2;
            document.getElementById('booking-step-1').classList.add('hidden');
            document.getElementById('booking-step-2').classList.remove('hidden');
            document.getElementById('next-booking-step').innerText = 'Pay Now';
        } else if (state.bookingStep === 2) {
            processPayment();
        }
    });

    const processPayment = () => {
        const btn = document.getElementById('next-booking-step');
        btn.disabled = true;
        btn.innerText = 'Processing...';

        setTimeout(() => {
            state.bookingStep = 3;
            document.getElementById('booking-step-2').classList.add('hidden');
            document.getElementById('booking-step-success').classList.remove('hidden');
            document.getElementById('modal-footer').classList.add('hidden');

            // Set confirmation details
            document.getElementById('confirmed-seat').innerText = state.selectedSeat;
            document.getElementById('confirmed-route').innerText = state.language === 'en' ? state.currentBookingBus.routeName.en : state.currentBookingBus.routeName.si;
        }, 2000);
    };

    // --- Initialization ---
    initializeBuses();
    setInterval(updateBusPositions, 1000);
    setInterval(updateTime, 1000);
    setInterval(fetchWeather, 300000);
    updateTime();
    fetchWeather();
    translateUI();
    updateDashboard();
});
