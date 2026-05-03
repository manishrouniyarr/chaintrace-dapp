function trackAsset() {
    const input = document.getElementById('trackInput');
    const display = document.getElementById('resultDisplay');

    let id = input ? input.value.trim() : "";

    // 👉 ALSO read from URL (?batch=...)
    const params = new URLSearchParams(window.location.search);
    const urlBatch = params.get("batch");

    // Priority: URL > Input field
    if (urlBatch) {
        id = urlBatch;
        if (input) input.value = urlBatch; // autofill input
    }

    // --- Validation ---
    if (!id) {
        display.innerHTML = `<p class="track-error">Please enter a valid Product ID.</p>`;
        return;
    }

    // --- Simulated blockchain data ---
    const mockData = {
        name: "Arabica Coffee",
        batch: id,
        origin: "Ethiopia",
        currentLocation: "Rotterdam",
        status: "In Transit",
        timeline: [
            { step: "Farm", location: "Ethiopia", date: "2026-01-10", hash: "0xabc...001" },
            { step: "Mill", location: "Addis Ababa", date: "2026-01-18", hash: "0xabc...002" },
            { step: "Port of Djibouti", location: "Djibouti", date: "2026-02-01", hash: "0xabc...003" },
            { step: "Arrival Port", location: "Rotterdam", date: "2026-02-20", hash: "0xabc...004", current: true }
        ]
    };

    // --- Timeline HTML ---
    const timelineHTML = mockData.timeline.map(item => `
        <div class="timeline-step ${item.current ? 'timeline-current' : ''}">
            <div class="timeline-dot ${item.current ? 'dot-amber' : 'dot-teal'}"></div>
            <div class="timeline-content">
                <strong>${item.step}</strong> — ${item.location}
                <span class="timeline-date">${item.date}</span>
                <span class="timeline-hash">${item.hash}</span>
            </div>
        </div>
    `).join('');

    // --- Render Result ---
    display.innerHTML = `
        <div class="result-header">
            Product Result: ${mockData.name} — Batch #${mockData.batch}
        </div>

        <div class="result-body">
            <div class="result-summary">
                <h3 class="summary-title">Product Summary</h3>
                <ul class="summary-list">
                    <li><span>Name</span><strong>${mockData.name}</strong></li>
                    <li><span>Origin</span><strong>${mockData.origin}</strong></li>
                    <li><span>Batch</span><strong>${mockData.batch}</strong></li>
                    <li><span>Current Location</span><strong>${mockData.currentLocation}</strong></li>
                    <li><span>Status</span>
                        <strong class="status-badge">${mockData.status}</strong>
                    </li>
                </ul>
            </div>

            <div class="result-map">
                <div class="map-placeholder">
                    🗺️ Interactive Map<br>
                    <small>Google Maps / Leaflet.js loads here</small>
                </div>
            </div>
        </div>

        <div class="result-timeline">
            <h3 class="summary-title">Journey History</h3>
            <div class="timeline">
                ${timelineHTML}
            </div>
        </div>

        <div class="fee-notice">
            ⚠️ A small transaction fee (gas) is charged per lookup — paid via connected wallet.
        </div>
    `;
}


// 🚀 AUTO RUN when page loads (IMPORTANT)
document.addEventListener("DOMContentLoaded", () => {
    trackAsset();
});