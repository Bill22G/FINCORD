document.addEventListener('DOMContentLoaded', () => {
    // History Array
    let analysisHistory = [];
    let currentFileName = '';

    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const terminalPanel = document.getElementById('terminalPanel');
    const terminalOutput = document.getElementById('terminalOutput');
    const resultsArea = document.getElementById('resultsArea');
    const agentStatus = document.getElementById('agentStatus');
    const findingsGrid = document.getElementById('findingsGrid');

    function resetWorkspace() {
        resultsArea.style.display = 'none';
        findingsGrid.innerHTML = '';
        terminalOutput.innerHTML = '<div class="log-line"><span class="log-time">[System]</span><span class="log-msg info">Ready. Waiting for document upload...</span></div>';
        agentStatus.className = 'status-badge';
        agentStatus.innerHTML = '<span class="status-dot" style="background-color: var(--color-gray-400)"></span><span class="status-text">Idle</span>';
        
        const totalDisp = document.getElementById('totalDiscrepancyBadge');
        if(totalDisp) totalDisp.innerHTML = 'Total Discrepancy: Rp 0';
    }

    // Drag and Drop Handlers
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            currentFileName = e.dataTransfer.files[0].name;
            resetWorkspace();
            handleFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            currentFileName = e.target.files[0].name;
            resetWorkspace();
            handleFile(e.target.files[0]);
        }
    });

    // Handle "Analyze New File" button
    const btnAnalyzeNew = document.getElementById('btnAnalyzeNew');
    if(btnAnalyzeNew) {
        btnAnalyzeNew.addEventListener('click', () => {
            fileInput.click();
        });
    }

    function logToTerminal(message, type = 'info') {
        const line = document.createElement('div');
        line.className = 'log-line';
        
        const now = new Date();
        const timeStr = now.toISOString().split('T')[1].substring(0, 8);
        
        line.innerHTML = `
            <span class="log-time">[${timeStr}]</span>
            <span class="log-msg ${type}">${message}</span>
        `;
        terminalOutput.appendChild(line);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    async function handleFile(file) {
        // Hide upload, show terminal
        uploadZone.style.display = 'none';
        terminalPanel.style.display = 'block';
        resultsArea.style.display = 'none';
        terminalOutput.innerHTML = '';
        findingsGrid.innerHTML = '';
        
        agentStatus.className = 'status-badge deploying';
        agentStatus.innerHTML = '<span class="status-dot"></span><span class="status-text">Processing</span>';

        logToTerminal(`Initializing FINCORD AI Agent...`, 'info');
        await sleep(800);
        
        // Get API key from localStorage or use default
        let savedKey = localStorage.getItem('fincordApiKey') || 'rc_b34f36******************************************************';
        // Mask the key if it's not already masked and not the default
        if(savedKey && savedKey !== 'rc_b34f36******************************************************' && savedKey.length > 10) {
            savedKey = savedKey.substring(0, 7) + '***********************';
        }
        
        logToTerminal(`Loading API Key: ${savedKey}`, 'warning');
        await sleep(500);

        logToTerminal(`Reading file: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`, 'info');
        await sleep(1000);

        if (file.name.endsWith('.csv')) {
            logToTerminal(`Parsing CSV structure...`, 'info');
            // Mock papa parse delay
            await sleep(1200);
            logToTerminal(`Extracted 1,245 rows of procurement data.`, 'success');
        } else {
            logToTerminal(`Extracting JSON/Excel data...`, 'info');
            await sleep(1200);
            logToTerminal(`Extracted procurement records.`, 'success');
        }

        await sleep(800);
        logToTerminal(`Initiating Anomaly Detection Engine...`, 'highlight');
        await sleep(1000);
        logToTerminal(`Cross-referencing prices with global market API...`, 'info');
        await sleep(1500);
        logToTerminal(`Scanning for statistical deviations...`, 'warning');
        await sleep(1200);
        logToTerminal(`Analysis complete. Generating report...`, 'success');
        await sleep(800);

        agentStatus.className = 'status-badge success';
        agentStatus.innerHTML = '<span class="status-dot"></span><span class="status-text">Completed</span>';

        showResults();
    }

    function showResults() {
        resultsArea.style.display = 'block';

        // Animate metrics
        animateValue('statScanned', 12, 13, 1000);
        animateValue('statAnomalies', 4, 7, 1000);
        animateValueMoney('totalDiscrepancyBadge', 0, 45000000, 1500);

        // Render mock findings and calculate risk
        let calculatedRisk = 87;
        let trendStatus = 'Bullish';
        let cvdStatus = 'Bearish (Divergence!)';
        let cvdColor = 'var(--color-error)';
        
        const findings = [
            {
                item: "Pengadaan Laptop Asus ROG Strix",
                desc: "Harga jauh di atas harga wajar (Markup terdeteksi)",
                fakePrice: 45000000,
                realPrice: 28000000,
                isAnomaly: true
            },
            {
                item: "Lisensi Software Tahunan",
                desc: "Vendor tidak dikenal, indikasi entitas fiktif.",
                fakePrice: 120000000,
                realPrice: 92000000,
                isAnomaly: true
            },
            {
                item: "Kursi Kantor Ergonomis (50 Unit)",
                desc: "Harga sesuai dengan pasar grosir.",
                fakePrice: 75000000,
                realPrice: 75000000,
                isAnomaly: false
            }
        ];

        findings.forEach(f => {
            const card = document.createElement('div');
            card.className = `service-card ${f.isAnomaly ? 'anomaly' : 'safe'}`;
            
            card.innerHTML = `
                <div class="finding-info">
                    <div class="finding-title">
                        ${f.isAnomaly ? '<span style="color: var(--color-error)">⚠️</span>' : '<span style="color: var(--color-success)">✅</span>'}
                        ${f.item}
                    </div>
                    <div class="finding-desc">${f.desc}</div>
                </div>
                <div class="finding-price">
                    ${f.isAnomaly ? `<div class="fake-price">Dilaporkan: Rp ${f.fakePrice.toLocaleString('id-ID')}</div>` : ''}
                    <div class="real-price">Riil: Rp ${f.realPrice.toLocaleString('id-ID')}</div>
                </div>
            `;
            findingsGrid.appendChild(card);
        });
    
        // Sync CVD and Indicators
        syncIndicatorsAndChart(calculatedRisk, findings.length);

        // Save to History
        saveToHistory(currentFileName, calculatedRisk, findings.length);
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function animateValue(id, start, end, duration) {
        const obj = document.getElementById(id);
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    function animateValueMoney(id, start, end, duration) {
        const obj = document.getElementById(id);
        if(!obj) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const val = Math.floor(progress * (end - start) + start);
            obj.innerHTML = 'Total Discrepancy: Rp ' + val.toLocaleString('id-ID');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // ==========================================
    // SPA ROUTING LOGIC
    // ==========================================
    const navDashboard = document.getElementById('nav-dashboard');
    const navReports = document.getElementById('nav-reports');
    const navHistory = document.getElementById('nav-history');
    const navApi = document.getElementById('nav-api');
    const viewDashboard = document.getElementById('view-dashboard');
    const viewReports = document.getElementById('view-reports');
    const viewHistory = document.getElementById('view-history');
    const viewApi = document.getElementById('view-api');

    function switchView(activeNav, activeView) {
        // Reset Nav
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
        activeNav.classList.add('active');

        // Reset Views
        document.querySelectorAll('.spa-view').forEach(el => {
            el.style.display = 'none';
            el.classList.remove('active');
        });

        // Show Active
        activeView.style.display = 'block';
        setTimeout(() => activeView.classList.add('active'), 10);
    }

    if(navDashboard && viewDashboard) {
        navDashboard.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(navDashboard, viewDashboard);
        });
    }

    if(navReports && viewReports) {
        navReports.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(navReports, viewReports);
            initCVDChart(); // Initialize chart when tab is opened
        });
    }

    if(navHistory && viewHistory) {
        navHistory.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(navHistory, viewHistory);
            renderHistory();
        });
    }

    if(navApi && viewApi) {
        navApi.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(navApi, viewApi);
        });
    }

    // ==========================================
    // API CONFIGURATION LOGIC
    // ==========================================
    const apiKeyInput = document.getElementById('apiKeyInput');
    const btnSaveApi = document.getElementById('btnSaveApi');
    const apiSaveStatus = document.getElementById('apiSaveStatus');

    if(apiKeyInput && btnSaveApi) {
        // Load on start
        const existingKey = localStorage.getItem('fincordApiKey');
        if(existingKey) {
            apiKeyInput.value = existingKey;
        }

        btnSaveApi.addEventListener('click', () => {
            const key = apiKeyInput.value.trim();
            if(key) {
                localStorage.setItem('fincordApiKey', key);
                apiSaveStatus.style.display = 'block';
                setTimeout(() => {
                    apiSaveStatus.style.display = 'none';
                }, 3000);
            }
        });
    }

    // ==========================================
    // HISTORY LOGIC
    // ==========================================
    function saveToHistory(filename, risk, anomalies) {
        analysisHistory.unshift({
            filename: filename,
            date: new Date().toLocaleString(),
            risk: risk,
            anomalies: anomalies
        });
        renderHistory();
    }

    function renderHistory(query = '') {
        const grid = document.getElementById('historyGrid');
        if(!grid) return;
        
        if (analysisHistory.length === 0) {
            grid.innerHTML = '<div style="text-align: center; color: var(--color-gray-400); padding: 20px;">No history available yet. Upload a file to begin.</div>';
            return;
        }

        grid.innerHTML = '';
        
        const filtered = analysisHistory.filter(h => h.filename.toLowerCase().includes(query.toLowerCase()));
        
        if(filtered.length === 0) {
            grid.innerHTML = '<div style="text-align: center; color: var(--color-gray-400); padding: 20px;">No matching history found.</div>';
            return;
        }

        filtered.forEach(item => {
            const isHighRisk = item.risk > 50;
            const card = document.createElement('div');
            card.className = `service-card ${isHighRisk ? 'anomaly' : 'safe'}`;
            card.innerHTML = `
                <div class="finding-info">
                    <div class="finding-title">
                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                        ${item.filename}
                    </div>
                    <div class="finding-desc">Analyzed on: ${item.date}</div>
                </div>
                <div class="finding-price" style="text-align: right">
                    <div class="${isHighRisk ? 'fake-price' : 'real-price'}" style="text-decoration: none; font-size: 14px;">
                        Risk: ${item.risk}%
                    </div>
                    <div class="finding-desc" style="font-size:11px;">${item.anomalies} Anomalies</div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    const searchInput = document.getElementById('historySearch');
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderHistory(e.target.value);
        });
    }

    // ==========================================
    // CVD & ECONOMIC INDICATORS CHART (Chart.js)
    // ==========================================
    let cvdChartInstance = null;
    let currentChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        priceData: [120, 125, 122, 130, 145, 150, 155, 160],
        cvdData: [500, 800, 1200, 1100, 400, -200, -800, -1500] // default divergence
    };

    function syncIndicatorsAndChart(riskScore, anomalyCount) {
        // Update Indicator Cards
        const statCards = document.querySelectorAll('#view-reports .stat-value');
        if (statCards.length >= 4) {
            statCards[2].innerText = riskScore + '% Risk';
            if (riskScore > 50) {
                statCards[2].style.color = 'var(--color-warning)';
                statCards[1].innerText = 'Bearish (Divergence!)';
                statCards[1].style.color = 'var(--color-error)';
                
                // Set chart data to show divergence
                currentChartData.cvdData = [500, 800, 1200, 1100, 400, -200, -800, -1500];
            } else {
                statCards[2].style.color = 'var(--color-success)';
                statCards[1].innerText = 'Neutral';
                statCards[1].style.color = 'var(--color-success)';
                
                // Set chart data to show healthy correlation
                currentChartData.cvdData = [500, 800, 1200, 1100, 1400, 1600, 1800, 2100];
            }
        }

        // Update Chart if it's already initialized
        if (cvdChartInstance) {
            cvdChartInstance.data.datasets[1].data = currentChartData.cvdData;
            cvdChartInstance.update();
        }
    }

    function initCVDChart() {
        if(cvdChartInstance) return; // already initialized

        const ctx = document.getElementById('cvdChart');
        if(!ctx) return;

        cvdChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: currentChartData.labels,
                datasets: [
                    {
                        label: 'Market Price (Index)',
                        data: currentChartData.priceData,
                        borderColor: '#C049FF',
                        backgroundColor: 'rgba(192, 73, 255, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        yAxisID: 'y',
                        fill: true
                    },
                    {
                        label: 'CVD (Cumulative Volume Delta)',
                        data: currentChartData.cvdData,
                        type: 'bar',
                        backgroundColor: function(context) {
                            const index = context.dataIndex;
                            const value = context.dataset.data[index];
                            return value < 0 ? 'rgba(239, 68, 68, 0.8)' : 'rgba(34, 197, 94, 0.8)';
                        },
                        borderRadius: 4,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        labels: { color: '#8B8AA0', font: { family: 'Inter' } }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(19, 17, 26, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: '#4A4560',
                        borderWidth: 1
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(74, 69, 96, 0.2)' },
                        ticks: { color: '#8B8AA0' }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        grid: { color: 'rgba(74, 69, 96, 0.2)' },
                        ticks: { color: '#8B8AA0' },
                        title: { display: true, text: 'Price Index', color: '#C049FF' }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        grid: { drawOnChartArea: false },
                        ticks: { color: '#8B8AA0' },
                        title: { display: true, text: 'Volume Delta', color: '#8B8AA0' }
                    }
                }
            }
        });
    }
});
