/* ========================================================
   Bank BJB Sales Monitoring Dashboard — Application Logic
   ======================================================== */

(function () {
    'use strict';

    // Greeting
    function setGreeting() {
        const hour = new Date().getHours();
        let text = 'Good Evening,';
        if (hour < 12) text = 'Good Morning,';
        else if (hour < 17) text = 'Good Afternoon,';
        document.getElementById('greeting').textContent = text;
    }

    function setDate() {
        const now = new Date();
        const opts = { day: '2-digit', month: 'short', year: '2-digit' };
        document.getElementById('filterDate').textContent = now.toLocaleDateString('en-GB', opts);
    }

    // Widget Registry
    const WIDGET_REGISTRY = {
        'disb-mtd': {
            title: 'Disb MTD',
            html: `<div class="widget-header"><h3>Disb MTD</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><div class="kpi-row">
<div class="kpi-item"><span class="kpi-label">Aktual</span><span class="kpi-value">24,355</span></div>
<div class="kpi-item"><span class="kpi-label">Target</span><span class="kpi-value">286,700</span></div>
<div class="kpi-item"><span class="kpi-label">ACV</span><span class="kpi-value"><span class="badge badge-danger">8.1%</span></span></div>
</div></div>`
        },
        'rr-sm-npl': {
            title: 'Goal Progress',
            hasChart: true,
            chartInit: 'renderRRSMNPLChart',
            html: `<div class="widget-header"><h3>Goal Progress</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><div class="goal-progress"><span class="goal-pct">91.16%</span><span class="goal-label">dari Goals</span>
<div class="progress-bar"><div class="progress-fill" style="width:91.16%"></div></div></div>
<div id="chartRRSMNPL"></div>
<div class="legend-row">
<span class="legend-item"><span class="legend-dot" style="background:#0055A4"></span>RR <strong>68.95%</strong></span>
<span class="legend-item"><span class="legend-dot" style="background:#D4A843"></span>SM <strong>13.33%</strong></span>
<span class="legend-item"><span class="legend-dot" style="background:#E53935"></span>NPL <strong>17.72%</strong></span>
</div></div>`
        },
        'success-rate': {
            title: 'Success Rate',
            hasChart: true,
            chartInit: 'renderSuccessRateChart',
            html: `<div class="widget-header"><h3>Success Rate</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><div id="chartSuccessRate"></div></div>`
        },
        'outstanding': {
            title: 'Outstanding',
            html: `<div class="widget-header"><h3>Outstanding</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><div class="kpi-row kpi-row-wrap">
<div class="kpi-item"><span class="kpi-label">Aktual</span><span class="kpi-value">3,985,033</span></div>
<div class="kpi-item"><span class="kpi-label">RBB 100%</span><span class="kpi-value">4,042,409</span></div>
<div class="kpi-item"><span class="kpi-label">ACV 100%</span><span class="kpi-value"><span class="badge badge-success">98%</span></span></div>
<div class="kpi-item"><span class="kpi-label">RBB 130%</span><span class="kpi-value">5,255,131</span></div>
<div class="kpi-item"><span class="kpi-label">ACV 130%</span><span class="kpi-value"><span class="badge badge-warning">76%</span></span></div>
</div></div>`
        },
        'kualitas': {
            title: 'Kualitas',
            html: `<div class="widget-header"><h3>Kualitas</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><div class="kpi-row kpi-row-wrap">
<div class="kpi-item"><span class="kpi-label">VOL CTX</span><span class="kpi-value">112,086</span></div>
<div class="kpi-item"><span class="kpi-label">Persen CTX</span><span class="kpi-value">4.11%</span></div>
<div class="kpi-item"><span class="kpi-label">VOL 3CNPL</span><span class="kpi-value">19,352</span></div>
<div class="kpi-item"><span class="kpi-label">Persen 3CNPL</span><span class="kpi-value">21.42%</span></div>
</div></div>`
        },
        'yield-nim': {
            title: 'Yield & NIM',
            html: `<div class="widget-header"><h3>Yield &amp; NIM</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><div class="metrics-table">
<div class="metric-row"><span>Yield (%)</span><span class="metric-val">10.53%</span></div>
<div class="metric-row"><span>Pendapatan Bunga**</span><span class="metric-val">9,477</span></div>
<div class="metric-row"><span>Beban Bunga</span><span class="metric-val">16,531</span></div>
<div class="metric-row"><span>Net Interest Income</span><span class="metric-val">13,112</span></div>
<div class="metric-row highlight"><span>Net Interest Margin</span><span class="metric-val">4.27%</span></div>
<div class="metric-row"><span>WAIR</span><span class="metric-val">12.99%</span></div>
<div class="metric-row"><span>SRAK</span><span class="metric-val">8.36%</span></div>
<div class="metric-row"><span>LAR (ABS)</span><span class="metric-val">1,140,054</span></div>
<div class="metric-row"><span>LAR (%)</span><span class="metric-val">30.94%</span></div>
</div></div>`
        },
        'top-perf': {
            title: 'Top Performance',
            html: `<div class="widget-header"><h3>Top Performance</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><p class="widget-subtitle">Performa Terbaik bulan ini</p>
<ul class="perf-list">
<li><span class="perf-rank gold">★</span><div class="perf-info"><strong>KANWIL V</strong><small>Top Kanwil Feb</small></div></li>
<li><span class="perf-rank gold">★</span><div class="perf-info"><strong>KC MAKASSAR</strong><small>Top Cabang Feb</small></div></li>
<li><span class="perf-rank gold">★</span><div class="perf-info"><strong>ANUGRAH PRATAMA ASWAR</strong><small>Top AO Feb</small></div></li>
</ul></div>`
        },
        'disb-produk': {
            title: 'Disb MTD Per Produk',
            html: `<div class="widget-header"><h3>Disb MTD Per Produk</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><div class="produk-grid">
<div class="produk-item"><span class="produk-label">KUKM</span><span class="produk-value">2,013</span></div>
<div class="produk-item"><span class="produk-label">KMU</span><span class="produk-value">12,177</span></div>
<div class="produk-item"><span class="produk-label">KUR</span><span class="produk-value">9,270</span></div>
<div class="produk-item"><span class="produk-label">KP</span><span class="produk-value">843</span></div>
<div class="produk-item"><span class="produk-label">Mesra</span><span class="produk-value">53</span></div>
<div class="produk-item"><span class="produk-label">Channeling</span><span class="produk-value">0</span></div>
<div class="produk-item"><span class="produk-label">Kemitraan</span><span class="produk-value">11,680</span></div>
</div></div>`
        },
        'ao-acv': {
            title: 'AO ACV Distribution',
            hasChart: true,
            chartInit: 'renderAOACVChart',
            html: `<div class="widget-header"><h3>AO ACV Distribution</h3><div class="widget-drag-handle">⋮⋮</div></div>
<div class="widget-body"><div id="chartAOACV"></div>
<div class="ao-legend">
<span class="ao-item"><span class="ao-dot" style="background:#E53935"></span>AO Zero ACV</span>
<span class="ao-item"><span class="ao-dot" style="background:#D4A843"></span>AO ACV &lt; 75%</span>
<span class="ao-item"><span class="ao-dot" style="background:#2E7D32"></span>AO ACV ≥ 75%</span>
</div></div>`
        }
    };

    // ── Persistence ──────────────────────────────────────
    const STORAGE_KEY = 'bjb_dashboard_state';
    // State: { order: [...widgetIds], visible: [...widgetIds] }
    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            return JSON.parse(raw);
        } catch (e) { return null; }
    }

    function saveState() {
        const grid = document.getElementById('dashboardGrid');
        const order = [...grid.children].map(w => w.dataset.widgetId);
        const state = { order, visible: order };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        refreshPickerStates();
    }


    const chartInstances = {};
    // Masonry Grid Logic
    function resizeGridItem(item) {
        const grid = document.getElementById('dashboardGrid');
        if (!grid) return;
        const rowHeight = parseInt(window.getComputedStyle(grid).getPropertyValue('grid-auto-rows'));
        item.style.gridRowEnd = 'auto';
        const contentHeight = item.scrollHeight;
        const span = Math.ceil(contentHeight / rowHeight) + 3;
        item.style.gridRowEnd = `span ${span}`;
    }

    function resizeAllGridItems() {
        const allItems = document.querySelectorAll('#dashboardGrid .widget');
        allItems.forEach(resizeGridItem);
    }

    window.addEventListener('resize', () => {
        resizeAllGridItems();
    });

    //Drag & Drop (grid reorder)
    let dragSrc = null;
    let dragFromPanel = false;

    function attachWidgetDrag(widget) {
        widget.addEventListener('dragstart', handleDragStart);
        widget.addEventListener('dragover', handleDragOver);
        widget.addEventListener('dragenter', handleDragEnter);
        widget.addEventListener('dragleave', handleDragLeave);
        widget.addEventListener('drop', handleDrop);
        widget.addEventListener('dragend', handleDragEnd);
    }

    function initDragDrop() {
        const grid = document.getElementById('dashboardGrid');
        grid.querySelectorAll('.widget').forEach(attachWidgetDrag);

        // Grid itself as drop zone for adding new widgets from panel
        grid.addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; });
        grid.addEventListener('drop', handleGridDrop);

        restoreState();
    }

    function isPanelOpen() {
        return document.getElementById('chartPickerPanel').classList.contains('open');
    }

    function handleDragStart(e) {
        dragSrc = this;
        dragFromPanel = false;
        this.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', this.dataset.widgetId);
    }

    function handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    }

    function handleDragEnter(e) {
        e.preventDefault();
        if (this !== dragSrc) this.classList.add('drag-over');
    }

    function handleDragLeave() {
        this.classList.remove('drag-over');
    }

    function handleDrop(e) {
        e.stopPropagation();
        e.preventDefault();
        this.classList.remove('drag-over');

        if (dragSrc && dragSrc !== this && !dragFromPanel) {
            // Reorder within grid
            const grid = this.parentNode;
            const allWidgets = [...grid.children];
            const fromIdx = allWidgets.indexOf(dragSrc);
            const toIdx = allWidgets.indexOf(this);

            if (fromIdx < toIdx) {
                grid.insertBefore(dragSrc, this.nextSibling);
            } else {
                grid.insertBefore(dragSrc, this);
            }
            saveState();
            setTimeout(() => {
                window.dispatchEvent(new Event('resize'));
                resizeAllGridItems();
            }, 100);
        }
    }

    // Drop onto the grid area (for adding from panel — only when panel is open)
    function handleGridDrop(e) {
        if (!dragFromPanel || !isPanelOpen()) return;
        e.preventDefault();
        e.stopPropagation();
        const widgetId = e.dataTransfer.getData('text/plain');
        if (!widgetId || !WIDGET_REGISTRY[widgetId]) return;
        // Check not already on dashboard
        if (document.querySelector(`#dashboardGrid [data-widget-id="${widgetId}"]`)) return;
        addWidgetToDashboard(widgetId);
    }

    function handleDragEnd() {
        this.classList.remove('dragging');
        document.querySelectorAll('.widget').forEach(w => w.classList.remove('drag-over'));
        const panel = document.getElementById('chartPickerPanel');
        panel.classList.remove('drop-ready');
        dragSrc = null;
        dragFromPanel = false;
    }

    function restoreState() {
        const state = loadState();
        if (!state) return;
        const grid = document.getElementById('dashboardGrid');
        const existing = {};
        [...grid.children].forEach(w => { existing[w.dataset.widgetId] = w; });

        // Remove widgets not in saved visible list
        Object.keys(existing).forEach(id => {
            if (!state.visible.includes(id)) {
                const w = existing[id];
                destroyWidgetChart(w);
                w.remove();
                delete existing[id];
            }
        });

        // Reorder according to saved order
        state.order.forEach(id => {
            if (existing[id]) {
                grid.appendChild(existing[id]);
            } else if (state.visible.includes(id) && WIDGET_REGISTRY[id]) {
                // Widget should exist but doesn't in DOM — recreate it
                addWidgetToDashboard(id, false);
            }
        });

        refreshPickerStates();
        setTimeout(resizeAllGridItems, 100);
    }

    // Add / Remove Widgets
    function addWidgetToDashboard(widgetId, persist = true) {
        const reg = WIDGET_REGISTRY[widgetId];
        if (!reg) return;

        const grid = document.getElementById('dashboardGrid');
        const widget = document.createElement('div');
        widget.className = 'widget';
        widget.draggable = true;
        widget.dataset.widgetId = widgetId;
        widget.innerHTML = reg.html;
        widget.style.animation = 'fadeInUp 0.35s ease both';

        grid.appendChild(widget);
        attachWidgetDrag(widget);

        // Initialize chart if needed
        if (reg.hasChart && reg.chartInit) {
            setTimeout(() => chartRenderers[reg.chartInit](), 50);
        }

        if (persist) saveState();
        setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
    }

    function removeWidgetFromDashboard(widgetId) {
        const widget = document.querySelector(`#dashboardGrid [data-widget-id="${widgetId}"]`);
        if (!widget) return;

        // Animate out
        widget.style.transition = 'opacity 0.25s, transform 0.25s';
        widget.style.opacity = '0';
        widget.style.transform = 'scale(0.9)';

        setTimeout(() => {
            destroyWidgetChart(widget);
            widget.remove();
            saveState();
            window.dispatchEvent(new Event('resize'));
            resizeAllGridItems();
        }, 250);
    }

    function destroyWidgetChart(widget) {
        const id = widget.dataset.widgetId;
        if (chartInstances[id]) {
            try { chartInstances[id].destroy(); } catch (e) { }
            delete chartInstances[id];
        }
    }

    // Chart Picker Panel
    function initPanel() {
        const panel = document.getElementById('chartPickerPanel');
        const overlay = document.getElementById('pickerOverlay');
        const toggleBtn = document.getElementById('pickerToggle');
        const closeBtn = document.getElementById('pickerClose');
        const list = document.getElementById('pickerList');

        Object.entries(WIDGET_REGISTRY).forEach(([id, reg]) => {
            const item = document.createElement('div');
            item.className = 'chart-picker-item';
            item.draggable = true;
            item.dataset.widgetId = id;
            item.innerHTML = `
                <span class="picker-label">${reg.title}</span>
                <span class="picker-status">✓ active</span>
            `;

            // Drag from panel to dashboard
            item.addEventListener('dragstart', (e) => {
                dragSrc = item;
                dragFromPanel = true;
                item.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', id);
            });
            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
                panel.classList.remove('drop-ready');
                dragSrc = null;
                dragFromPanel = false;
            });

            list.appendChild(item);
        });

        // Panel as drop zone (for removing widgets and only when panel is open)
        panel.addEventListener('dragover', (e) => {
            if (!isPanelOpen() || dragFromPanel) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            panel.classList.add('drop-ready');
        });
        panel.addEventListener('dragleave', (e) => {
            if (!panel.contains(e.relatedTarget)) {
                panel.classList.remove('drop-ready');
            }
        });
        panel.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            panel.classList.remove('drop-ready');
            if (!isPanelOpen() || dragFromPanel) return;
            const widgetId = e.dataTransfer.getData('text/plain');
            if (widgetId) removeWidgetFromDashboard(widgetId);
        });

        // Toggle open/close
        toggleBtn.addEventListener('click', () => {
            panel.classList.contains('open') ? closePanel() : openPanel();
        });
        closeBtn.addEventListener('click', closePanel);

        // Initial state sync
        refreshPickerStates();
    }

    function openPanel() {
        document.getElementById('chartPickerPanel').classList.add('open');
        document.getElementById('pickerOverlay').classList.add('visible');
    }

    function closePanel() {
        document.getElementById('chartPickerPanel').classList.remove('open');
        document.getElementById('pickerOverlay').classList.remove('visible');
    }

    function refreshPickerStates() {
        const modernDashboard = document.getElementById('dashboard-modern');
        const isModernVisible = modernDashboard && modernDashboard.style.display !== 'none';

        const widgets = document.querySelectorAll('#dashboard-modern .widget');
        const onDashboard = new Set([...widgets].map(w => w.dataset.widgetId));

        document.querySelectorAll('.chart-picker-item').forEach(item => {
            const id = item.dataset.widgetId;
            // Widget is active only if it's on the dashboard AND the modern view is visible
            if (isModernVisible && onDashboard.has(id)) {
                item.classList.add('on-dashboard');
            } else {
                item.classList.remove('on-dashboard');
            }
        });
    }

    // APEX CHARTS
    const BJB_COLORS = {
        blue: '#0055A4',
        blueMid: '#1A8FE3',
        blueLight: '#64B5F6',
        gold: '#D4A843',
        goldLight: '#F0D27A',
        navy: '#001F4D',
        green: '#43A047',
        red: '#E53935',
        gray: '#B0BEC5'
    };

    function chartDefaults() {
        return {
            chart: {
                fontFamily: "'Inter', sans-serif",
                toolbar: { show: false },
                redrawOnParentResize: true,
                redrawOnWindowResize: true
            },
            grid: { borderColor: 'rgba(0,0,0,0.06)', strokeDashArray: 4 },
            tooltip: { theme: 'light' }
        };
    }

    // 1. Disb MTD vs Target — bar + line (fixed-wide, not in registry)
    function renderDisbMTDChart() {
        const el = document.getElementById('chartDisbMTD');
        if (!el) return;

        const months = ['Feb 25', 'Mar 25', 'Apr 25', 'May 25', 'Jun 25', 'Jul 25', 'Aug 25', 'Sep 25', 'Oct 25', 'Nov 25', 'Dec 25', 'Jan 26', 'Feb 26'];
        const disbData = [206784, 112920, 247068, 270413, 110147, 174192, 135017, 172063, 131417, 118198, 160196, 263700, 24355];
        const rbbData = [295000, 295000, 295000, 295000, 295000, 295000, 268000, 268000, 295000, 295000, 268000, 295000, 295000];

        const opts = {
            ...chartDefaults(),
            chart: { ...chartDefaults().chart, type: 'line', height: 280 },
            series: [
                { name: 'Disb', type: 'bar', data: disbData },
                { name: 'RBB', type: 'line', data: rbbData }
            ],
            colors: [BJB_COLORS.blue, BJB_COLORS.green],
            stroke: { width: [0, 3], curve: 'smooth' },
            plotOptions: {
                bar: { borderRadius: 5, columnWidth: '50%' }
            },
            dataLabels: {
                enabled: true,
                enabledOnSeries: [0],
                formatter: v => (v / 1000).toFixed(0) + 'K',
                style: { fontSize: '9px', fontWeight: 600, colors: ['#000000ff'] },
                background: { enabled: true, foreColor: '#fff', borderRadius: 3, padding: 3, opacity: 0.75, borderColor: 'transparent' }
            },
            xaxis: { categories: months, labels: { style: { fontSize: '10px', colors: '#8896A6' } } },
            yaxis: { labels: { formatter: v => (v / 1000).toFixed(0) + 'K', style: { fontSize: '10px', colors: '#8896A6' } } },
            legend: { position: 'bottom', fontSize: '11px', fontWeight: 600, markers: { radius: 3 } },
            fill: {
                type: ['gradient', 'solid'],
                gradient: { shade: 'light', type: 'vertical', opacityFrom: 0.85, opacityTo: 0.65 }
            },
            tooltip: {
                y: {
                    formatter: function (val) {
                        return val.toLocaleString('id-ID');
                    }
                }
            }
        };

        new ApexCharts(el, opts).render();
    }

    // 2. RR / SM / NPL - radial bar
    function renderRRSMNPLChart() {
        const el = document.getElementById('chartRRSMNPL');
        if (!el) return;

        const opts = {
            ...chartDefaults(),
            chart: { ...chartDefaults().chart, type: 'radialBar', height: 170 },
            series: [68.95, 13.33, 17.72],
            labels: ['RR', 'SM', 'NPL'],
            colors: [BJB_COLORS.blue, BJB_COLORS.gold, BJB_COLORS.red],
            plotOptions: {
                radialBar: {
                    hollow: { size: '35%' },
                    track: { background: 'rgba(0,0,0,0.05)', strokeWidth: '100%' },
                    dataLabels: {
                        name: { fontSize: '12px', fontWeight: 600, offsetY: -2 },
                        value: { fontSize: '14px', fontWeight: 700, offsetY: 5, formatter: v => v + '%' },
                        total: {
                            show: true,
                            label: 'RR',
                            fontSize: '11px',
                            fontWeight: 600,
                            color: BJB_COLORS.blue,
                            formatter: () => '68.95%'
                        }
                    }
                }
            },
            stroke: { lineCap: 'round' }
        };

        const chart = new ApexCharts(el, opts);
        chart.render();
        chartInstances['rr-sm-npl'] = chart;
    }

    // 3. Success Rate - semi-circle gauge
    function renderSuccessRateChart() {
        const el = document.getElementById('chartSuccessRate');
        if (!el) return;

        const opts = {
            ...chartDefaults(),
            chart: { ...chartDefaults().chart, type: 'radialBar', height: 190 },
            series: [50],
            colors: [BJB_COLORS.red],
            plotOptions: {
                radialBar: {
                    startAngle: -135,
                    endAngle: 135,
                    hollow: { size: '60%', background: 'transparent' },
                    track: { background: 'rgba(0,0,0,0.06)', strokeWidth: '100%', margin: 0 },
                    dataLabels: {
                        name: { show: true, fontSize: '11px', color: '#8896A6', offsetY: 50 },
                        value: {
                            fontSize: '28px',
                            fontWeight: 800,
                            color: BJB_COLORS.red,
                            offsetY: 0,
                            formatter: v => v + '%'
                        }
                    }
                }
            },
            labels: ['Success Rate'],
            stroke: { lineCap: 'round' }
        };

        const chart = new ApexCharts(el, opts);
        chart.render();
        chartInstances['success-rate'] = chart;
    }

    // 4. AO ACV Distribution - donut
    function renderAOACVChart() {
        const el = document.getElementById('chartAOACV');
        if (!el) return;

        const opts = {
            ...chartDefaults(),
            chart: { ...chartDefaults().chart, type: 'donut', height: 170 },
            series: [12, 23, 48],
            labels: ['AO Zero ACV', 'AO ACV < 75%', 'AO ACV ≥ 75%'],
            colors: [BJB_COLORS.red, BJB_COLORS.gold, BJB_COLORS.green],
            plotOptions: {
                pie: {
                    donut: {
                        size: '60%',
                        labels: {
                            show: true,
                            total: {
                                show: true,
                                label: 'Total AO',
                                fontSize: '10px',
                                color: 'rgba(255,255,255,0.5)',
                                formatter: () => '83'
                            },
                            value: { fontSize: '18px', fontWeight: 700, color: '#fff' }
                        }
                    }
                }
            },
            dataLabels: { enabled: false },
            legend: { show: false },
            stroke: { width: 2, colors: ['rgba(0,20,60,0.3)'] },
            tooltip: {
                theme: 'dark',
                fillSeriesColor: false,
                y: { formatter: v => v + ' AO' }
            },
        };

        const chart = new ApexCharts(el, opts);
        chart.render();
        chartInstances['ao-acv'] = chart;
    }

    // Chart renderer map (for registry lookup by name string)
    const chartRenderers = {
        renderRRSMNPLChart,
        renderSuccessRateChart,
        renderAOACVChart
    };

    // Floating Chatbot
    function initChatbot() {
        const fab = document.getElementById('chatFab');
        const templates = document.getElementById('chatTemplates');
        const chatWindow = document.getElementById('chatWindow');
        const closeBtn = document.getElementById('chatCloseWindow');
        const templateBtns = document.querySelectorAll('.template-btn');
        const chatBody = document.getElementById('chatBody');

        function toggleChat() {
            const isWindowOpen = !chatWindow.classList.contains('hidden');
            const isTemplatesOpen = !templates.classList.contains('hidden');

            if (isWindowOpen || isTemplatesOpen) {
                chatWindow.classList.add('hidden');
                templates.classList.add('hidden');
            } else {
                templates.classList.remove('hidden');
            }
        }

        function addMessage(text, sender) {
            const msg = document.createElement('div');
            msg.className = `chat-msg ${sender}`;
            msg.innerHTML = text;
            chatBody.appendChild(msg);
            chatBody.scrollTop = chatBody.scrollHeight;
        }

        fab.addEventListener('click', toggleChat);

        closeBtn.addEventListener('click', () => {
            chatWindow.classList.add('hidden');
        });

        templateBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const question = btn.getAttribute('data-msg');
                templates.classList.add('hidden');
                chatWindow.classList.remove('hidden');

                addMessage(question, 'user');

                // Simulate processing delay
                setTimeout(() => {
                    let response = "Sedang memproses permintaan Anda...";

                    if (question.includes("Executive Summary")) {
                        response = "<strong>Executive Summary Raport Kanwil 1 - Q1 2026</strong><br><br>• <strong>Pencapaian:</strong> 105% dari target<br>• <strong>NPL:</strong> 2.1% (↓ 0.5% YoY)<br>• <strong>Disbursement:</strong> Rp 450 Miliar (+15% YoY)<br>• <strong>Cost of Fund:</strong> 3.8% (Stabil)";
                    } else if (question.includes("Ringkasan Kinerja")) {
                        response = "<strong>Ringkasan Kinerja AO Cabang Sarijadi - Q3 2025</strong><br><br>• <strong>Total Booking:</strong> Rp 12.5 Miliar<br>• <strong>% Target:</strong> 92%<br>• <strong>Top AO:</strong> Budi Santoso (115%)<br>• <strong>Pipeline:</strong> Rp 8 Miliar (High Probability)";
                    } else if (question.includes("PDF Laporan")) {
                        response = "Laporan Yield per Wilayah Q4 2025 berhasil digenerate.<br><br><span style='text-decoration: underline; cursor: pointer;'>📄 Download PDF (2.4 MB)</span>";
                    } else if (question.includes("Laporan Disbursement")) {
                        response = "Laporan disbursement seluruh AO Cabang Utama Bandung (YTD) telah dikirim ke email Anda:<br><strong>andrarieza@bankjb.co.id</strong>";
                    } else if (question.includes("Perbandingan Kinerja")) {
                        response = "<strong>Perbandingan Kinerja Cabang Sarijadi (QoQ 2025)</strong><br><br>• <strong>Kredit:</strong> ↑ 12% (Q3 vs Q2)<br>• <strong>DPK:</strong> ↓ 3% (Q3 vs Q2)<br>• <strong>Feebased:</strong> ↑ 8% (Q3 vs Q2)<br>• <strong>Growth Driver:</strong> Kredit Konsumer & UMKM";
                    }

                    addMessage(response, 'system');
                }, 1000);
            });
        });
    }

    // tab switching
    function initTabs() {
        document.querySelectorAll('.hero-tabs .tab, .widget-tabs .wtab').forEach(btn => {
            btn.addEventListener('click', function () {
                const siblings = this.parentElement.querySelectorAll('.tab, .wtab');
                siblings.forEach(s => s.classList.remove('active'));
                this.classList.add('active');
                // Tab change might affect height
                setTimeout(resizeAllGridItems, 50);
            });
        });
    }

    // init
    function init() {
        setGreeting();
        setDate();
        initPanel();
        initChatbot();
        initDragDrop();
        initTabs();
        renderDisbMTDChart();
        renderRRSMNPLChart();
        renderSuccessRateChart();
        renderAOACVChart();
        initLegacyDashboard();
        initUISwitcher();
        initDatePicker();
        refreshPickerStates();
        setTimeout(resizeAllGridItems, 600);
    }

    // Legacy Dashboard Logic
    function initLegacyDashboard() {
        renderLegacyDisbChart();
        renderLegacyRadialChart();
    }

    function renderLegacyDisbChart() {
        const el = document.getElementById('legacyChartDisb');
        if (!el) return;

        const months = ['Feb 25', 'Mar 25', 'Apr 25', 'May 25', 'Jun 25', 'Jul 25', 'Aug 25', 'Sep 25', 'Oct 25', 'Nov 25', 'Dec 25', 'Jan 26', 'Feb 26'];
        const disbData = [206784, 112920, 74301, 37016, 115367, 67018, 75367, 123212, 57241, 115417, 105463, 65202, 24355];
        const rbbData = [222580, 222580, 222580, 215003, 59000, 56000, 55000, 55000, 151708, 206708, 203808, 211983, 225310, 225310];

        const opts = {
            chart: {
                type: 'line',
                height: 380,
                fontFamily: "'Inter', sans-serif",
                toolbar: { show: false }
            },
            series: [
                { name: 'DISB', type: 'column', data: disbData },
                { name: 'RBB', type: 'line', data: rbbData.slice(0, 13) }
            ],
            colors: ['#0078D4', '#2E7D32'],
            stroke: { width: [0, 3], curve: 'straight' },
            plotOptions: {
                bar: { borderRadius: 2, columnWidth: '60%', dataLabels: { position: 'top' } }
            },
            dataLabels: {
                enabled: true,
                enabledOnSeries: [0, 1],
                formatter: v => v.toLocaleString('id-ID'),
                style: { fontSize: '9px', fontWeight: 700, colors: ['#fff', '#2E7D32'] },
                background: {
                    enabled: true,
                    foreColor: '#fff',
                    padding: 4,
                    borderRadius: 2,
                    borderWidth: 0,
                    borderColor: '#fff',
                    opacity: 0.9,
                    dropShadow: { enabled: false }
                }
            },
            grid: { borderColor: '#f0f0f0', strokeDashArray: 0, padding: { top: 20 } },
            xaxis: {
                categories: months,
                labels: { style: { fontSize: '10px', colors: '#666' } },
                axisBorder: { show: false },
                axisTicks: { show: false }
            },
            yaxis: { show: false },
            legend: { show: false },
            tooltip: {
                shared: true,
                intersect: false,
                y: { formatter: v => v.toLocaleString('id-ID') }
            }
        };

        new ApexCharts(el, opts).render();
    }

    function renderLegacyRadialChart() {
        const el = document.getElementById('legacyChartRadial');
        if (!el) return;

        const opts = {
            chart: {
                type: 'radialBar',
                height: 320,
                fontFamily: "'Inter', sans-serif"
            },
            series: [71.25, 10.58, 18.17],
            plotOptions: {
                radialBar: {
                    offsetY: 0,
                    startAngle: 0,
                    endAngle: 270,
                    hollow: {
                        margin: 5,
                        size: '30%',
                        background: 'transparent',
                        image: undefined,
                    },
                    dataLabels: {
                        name: { show: false },
                        value: { show: false }
                    },
                    track: { background: '#f0f0f0' }
                }
            },
            colors: ['#003F88', '#E8A317', '#E53935'],
            labels: ['RR', 'SM', 'NPL'],
            stroke: { lineCap: 'round' },
            legend: { show: false }
        };

        new ApexCharts(el, opts).render();
    }

    // UI Switcher Logic
    function initUISwitcher() {
        const btn = document.getElementById('uiSwitcherFab');
        if (!btn) return;

        const modern = document.getElementById('dashboard-modern');
        const legacy = document.getElementById('dashboard-legacy');

        // Initial State from LocalStorage
        const savedMode = localStorage.getItem('uiMode') || 'modern';

        if (savedMode === 'legacy') {
            document.body.classList.add('legacy-mode');
            modern.style.display = 'none';
            legacy.style.display = 'block';

        } else {
            document.body.classList.remove('legacy-mode');
            modern.style.display = 'block';
            legacy.style.display = 'none';

        }

        btn.addEventListener('click', () => {
            const isLegacy = document.body.classList.toggle('legacy-mode');

            if (isLegacy) {
                // Determine animation or simple toggle
                modern.style.display = 'none';
                legacy.style.display = 'block';

                localStorage.setItem('uiMode', 'legacy');
            } else {
                modern.style.display = 'block';
                legacy.style.display = 'none';

                localStorage.setItem('uiMode', 'modern');
            }

            // Trigger resize to ensure charts render correctly after visibility change
            window.dispatchEvent(new Event('resize'));

            // Sync Picker States since modern dashboard visibility changed
            refreshPickerStates();
        });
    }

    // Date Picker Logic
    function initDatePicker() {
        const modernInput = document.getElementById('filterDate');
        const legacyInput = document.getElementById('legacyDateDisplay');

        if (!modernInput || !legacyInput) return;

        // Set initial date (today)
        const today = new Date();
        const initialDateStr = today.toISOString().split('T')[0];

        modernInput.value = initialDateStr;
        legacyInput.value = initialDateStr;

        function syncDates(e) {
            const newVal = e.target.value;
            if (!newVal) return;

            if (e.target === modernInput) {
                legacyInput.value = newVal;
            } else {
                modernInput.value = newVal;
            }
        }

        modernInput.addEventListener('change', syncDates);
        legacyInput.addEventListener('change', syncDates);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
