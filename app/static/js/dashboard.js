// HUD navigation
const hudButtons = document.querySelectorAll(".hudBtn");
hudButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        const targetEl = document.getElementById(targetId);
        if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    });
});

// Creator button
document.getElementById("creatorBtn").addEventListener("click", () => {
    window.open("https://github.com/GrayLeaphart", "_blank");
});

// Helper functions
function getRecoveryColor(score) {
    if (score > 85) return "lime";
    if (score > 70) return "yellow";
    return "red";
}

function convertToCSV(data) {
    if (!data || data.length === 0) return "";
    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(",")];
    data.forEach(row => {
        const values = headers.map(header => row[header]);
        csvRows.push(values.join(","));
    });
    return csvRows.join("\n");
}

// Fetch all sleep data
fetch("/sleep/all")
    .then(res => res.json())
    .then(data => {
        if (!data || data.length === 0) return;

        // ------------------- Daily Metrics Chart -------------------
        const dates = data.map(d => d.recorded_at);
        const sleepHours = data.map(d => d.sleep_duration);
        const sleepScore = data.map(d => d.sleep_score);
        const restlessness = data.map(d => d.restlessness);
        const avgTemp = data.map(d => d.avg_temp);

        new Chart(document.getElementById("sleepChart"), {
            type: "line",
            data: {
                labels: dates,
                datasets: [
                    { label: "Sleep Duration", data: sleepHours, borderColor: "#0ff", borderWidth: 3, tension: 0.4, fill: true, backgroundColor: "rgba(0,255,255,0.1)" },
                    { label: "Sleep Score", data: sleepScore, borderColor: "#0f0", borderWidth: 3, tension: 0.4, fill: true, backgroundColor: "rgba(0,255,0,0.1)" },
                    { label: "Restlessness", data: restlessness, borderColor: "#ff0", borderWidth: 3, tension: 0.4, fill: true, backgroundColor: "rgba(255,255,0,0.1)" },
                    { label: "Avg Temp", data: avgTemp, borderColor: "#f0f", borderWidth: 3, tension: 0.4, fill: true, backgroundColor: "rgba(255,0,255,0.1)" }
                ]
            },
            options: { responsive: true, animation: { duration:1500, easing:"easeOutQuart" }, scales: { y: { beginAtZero:true } }, plugins: { legend:{ labels:{ color:"#fff" } } } }
        });

        // ------------------- Recovery Badges -------------------
        const badgeContainer = document.getElementById("dailyBadges");
        badgeContainer.innerHTML = "";
        data.forEach(item => {
            const badge = document.createElement("span");
            badge.classList.add("badge");
            badge.style.backgroundColor = "#222"; 
            badge.style.borderColor = "#555";     
            badge.innerText = `${item.recorded_at}: ${item.sleep_score}`;
            badgeContainer.appendChild(badge);
        });

        // Enable manual drag scroll for badges
        let isDown=false, startX, scrollLeft;
        badgeContainer.addEventListener("mousedown", e => { isDown=true; startX=e.pageX-badgeContainer.offsetLeft; scrollLeft=badgeContainer.scrollLeft; });
        badgeContainer.addEventListener("mouseleave", ()=>isDown=false);
        badgeContainer.addEventListener("mouseup", ()=>isDown=false);
        badgeContainer.addEventListener("mousemove", e => { if(!isDown)return; e.preventDefault(); badgeContainer.scrollLeft=scrollLeft-(e.pageX-startX)*2; });
        badgeContainer.addEventListener("touchstart", e => { isDown=true; startX=e.touches[0].pageX-badgeContainer.offsetLeft; scrollLeft=badgeContainer.scrollLeft; });
        badgeContainer.addEventListener("touchend", ()=>isDown=false);
        badgeContainer.addEventListener("touchmove", e => { if(!isDown)return; badgeContainer.scrollLeft=scrollLeft-(e.touches[0].pageX-startX)*2; });

        // ------------------- Weekly Summary -------------------
        const totalSleep = data.reduce((sum,d)=>sum+d.sleep_duration,0);
        const avgSleep = (totalSleep/data.length).toFixed(2);
        const avgScore = (data.reduce((sum,d)=>sum+d.sleep_score,0)/data.length).toFixed(1);
        const bestNight = data.reduce((max,d)=>d.sleep_score>max.sleep_score?d:max,data[0]);
        const worstNight = data.reduce((min,d)=>d.sleep_score<min.sleep_score?d:min,data[0]);
        const summaryCards = document.getElementById("summaryCards");
        summaryCards.innerHTML = `
            <div class="summary-card">Avg Sleep: ${avgSleep} hrs</div>
            <div class="summary-card">Avg Score: ${avgScore}</div>
            <div class="summary-card">Best Night: ${bestNight.recorded_at} (${bestNight.sleep_score})</div>
            <div class="summary-card">Worst Night: ${worstNight.recorded_at} (${worstNight.sleep_score})</div>
        `;

        // ------------------- Export Buttons -------------------
        document.getElementById("exportBtn").addEventListener("click", () => {
            const csv = convertToCSV(data);
            const blob = new Blob([csv], { type: "text/csv" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "weekly_sleep_report.csv";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });

        document.getElementById("exportPDFBtn").addEventListener("click", () => {
            const { jsPDF } = window.jspdf;
            html2canvas(document.body, { scale: 2 }).then(canvas => {
                const imgData = canvas.toDataURL("image/png");
                const pdf = new jsPDF("p", "pt", "a4");
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (canvas.height*pdfWidth)/canvas.width;
                pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
                pdf.save("weekly_sleep_report.pdf");
            });
        });

        // ------------------- 7-DAY Trend Chart -------------------
        const last7 = data.slice(-7); // last 7 records
        const avgSleep7 = (last7.reduce((sum,d)=>sum+d.sleep_duration,0)/last7.length).toFixed(1);
        const avgScore7 = (last7.reduce((sum,d)=>sum+d.sleep_score,0)/last7.length).toFixed(0);
        const labels7 = ["Avg Sleep Duration","Avg Sleep Score"];
        const values7 = [avgSleep7, avgScore7];
        const scoreColor = avgScore7 > 85 ? "lime" : avgScore7 > 70 ? "yellow" : "red";

        const ctx7 = document.getElementById("sleepTrendChart");
        if(ctx7) {
            new Chart(ctx7, {
                type: "bar",
                data: {
                    labels: labels7,
                    datasets: [{ label: "7-Day Average", data: values7, backgroundColor: ["#0ff", scoreColor] }]
                },
                options: { responsive:true, animation:{duration:1500}, scales:{y:{beginAtZero:true}}, plugins:{legend:{labels:{color:"#fff"}}} }
            });
        }

    })
    .catch(err => console.error("Dashboard Fetch Error:", err));
