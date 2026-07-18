document.addEventListener("DOMContentLoaded", () => {
    const info = document.getElementById("info");
    info.innerHTML = `
        <p>构建时间：${new Date().toLocaleString()}</p>
        <p>环境：Jenkins CI</p>
    `;
});