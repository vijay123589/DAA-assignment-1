document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('nSlider');
    const nValueDisplay = document.getElementById('nValue');
    const ctx = document.getElementById('complexityChart').getContext('2d');
    const themeToggleBtn = document.getElementById('themeToggle');
    const resetBtn = document.getElementById('resetBtn');
    const scaleToggleBtn = document.getElementById('scaleToggle');

    let complexityChart = null;
    const DEFAULT_N = 20;
    let isLogScale = false;

    // Helper for factorial
    const factorial = (num) => {
        if (num === 0 || num === 1) return 1;
        let result = 1;
        for (let i = 2; i <= num; i++) {
            result *= i;
        }
        return result;
    };

    // Theme Management
    const initTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
        }
    };

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.getAttribute('data-theme') === 'dark') {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
        updateChart();
    });

    scaleToggleBtn.addEventListener('click', () => {
        isLogScale = !isLogScale;
        scaleToggleBtn.textContent = isLogScale ? 'Y-Axis: Logarithmic' : 'Y-Axis: Linear';
        updateChart();
    });

    // Reset functionality
    resetBtn.addEventListener('click', () => {
        slider.value = DEFAULT_N;
        isLogScale = false;
        scaleToggleBtn.textContent = 'Y-Axis: Linear';
        updateChart();
    });

    // Chart logic
    const calculateData = (n) => {
        const labels = [];
        const o1 = [], oLogN = [], oN = [], oNLogN = [], oN2 = [], o2N = [], oFact = [];

        for (let i = 1; i <= n; i++) {
            labels.push(i);
            o1.push(1);
            oLogN.push(Math.log2(i));
            oN.push(i);
            oNLogN.push(i * Math.log2(i));
            oN2.push(i * i);
            // Cap visual output for very large numbers if not on log scale to avoid chart flattening
            let val2N = Math.pow(2, i);
            let valFact = factorial(i);
            
            // To prevent JS infinity or unreadable linear charts, we cap it slightly if extremely large
            if (!isLogScale && valFact > 1e6) {
                valFact = null; // Don't draw past a certain point on linear scale
            }
            if (!isLogScale && val2N > 1e6) {
                val2N = null;
            }

            o2N.push(val2N);
            oFact.push(valFact);
        }

        return { labels, o1, oLogN, oN, oNLogN, oN2, o2N, oFact };
    };

    const drawChart = (n) => {
        nValueDisplay.textContent = n;
        const data = calculateData(n);

        const isDark = document.body.getAttribute('data-theme') === 'dark';
        const gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
        const textColor = isDark ? '#f1f1f1' : '#333';

        if (complexityChart) {
            complexityChart.destroy();
        }

        complexityChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: 'O(1) - Constant',
                        data: data.o1,
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        pointRadius: 0
                    },
                    {
                        label: 'O(log n) - Logarithmic',
                        data: data.oLogN,
                        borderColor: '#2196F3',
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        pointRadius: 0
                    },
                    {
                        label: 'O(n) - Linear',
                        data: data.oN,
                        borderColor: '#FFC107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        pointRadius: 0
                    },
                    {
                        label: 'O(n log n) - Linearithmic',
                        data: data.oNLogN,
                        borderColor: '#FF9800',
                        backgroundColor: 'rgba(255, 152, 0, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        pointRadius: 0
                    },
                    {
                        label: 'O(n²) - Quadratic',
                        data: data.oN2,
                        borderColor: '#F44336',
                        backgroundColor: 'rgba(244, 67, 54, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        pointRadius: 0
                    },
                    {
                        label: 'O(2ⁿ) - Exponential',
                        data: data.o2N,
                        borderColor: '#9C27B0',
                        backgroundColor: 'rgba(156, 39, 176, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        pointRadius: 0
                    },
                    {
                        label: 'O(n!) - Factorial',
                        data: data.oFact,
                        borderColor: '#E91E63',
                        backgroundColor: 'rgba(233, 30, 99, 0.1)',
                        borderWidth: 3,
                        tension: 0.4,
                        pointRadius: 0
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 800,
                    easing: 'easeOutQuart'
                },
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: textColor,
                            font: { family: 'Inter', size: 13, weight: '500' },
                            usePointStyle: true,
                            padding: 20
                        }
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: isDark ? 'rgba(16,24,32,0.9)' : 'rgba(255,255,255,0.9)',
                        titleColor: isDark ? '#fff' : '#000',
                        bodyColor: isDark ? '#ddd' : '#333',
                        borderColor: gridColor,
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        titleFont: { family: 'Inter', size: 14, weight: '600' },
                        bodyFont: { family: 'Inter', size: 13 }
                    }
                },
                scales: {
                    x: {
                        title: { display: true, text: 'Input Size (n)', color: textColor, font: { family: 'Inter', size: 14, weight: '600' } },
                        grid: { color: gridColor },
                        ticks: { color: textColor, font: { family: 'Inter' } }
                    },
                    y: {
                        title: { display: true, text: 'Operations', color: textColor, font: { family: 'Inter', size: 14, weight: '600' } },
                        grid: { color: gridColor },
                        ticks: { color: textColor, font: { family: 'Inter' } },
                        type: isLogScale ? 'logarithmic' : 'linear',
                        min: isLogScale ? 1 : 0
                    }
                }
            }
        });
    };

    const updateChart = () => {
        drawChart(parseInt(slider.value));
    };

    slider.addEventListener('input', updateChart);

    // Initial setup
    initTheme();
    updateChart();
});
