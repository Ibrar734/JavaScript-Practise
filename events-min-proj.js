const canvas = document.getElementById("canvas");
const details = document.getElementById("details");

canvas.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    console.log("Right click prevented:", e.defaultPrevented);
});

canvas.addEventListener("click", (e) => {

    //target / currentTarget
    console.log("Target:", e.target);
    console.log("Current Target:", e.currentTarget);

    // Color 
    let color = "red";

    if (e.ctrlKey) color = "green";
    if (e.shiftKey) color = "blue";
    if (e.altKey) color = "purple";

    // 🔵 Create dot
    const dot = document.createElement("div");
    dot.className = "dot";
    dot.style.backgroundColor = color;
    dot.style.left = e.clientX - canvas.offsetLeft + "px";
    dot.style.top = e.clientY - canvas.offsetTop + "px";

    canvas.appendChild(dot);

    //event details
    details.innerHTML = `
        <p><b>Type:</b> ${e.type}</p>
        <p><b>Timestamp:</b> ${Math.round(e.timeStamp)} ms</p>
        <p><b>ClientX / ClientY:</b> ${e.clientX}, ${e.clientY}</p>
        <p><b>ScreenX / ScreenY:</b> ${e.screenX}, ${e.screenY}</p>
        <p><b>Ctrl:</b> ${e.ctrlKey} |
           <b>Shift:</b> ${e.shiftKey} |
           <b>Alt:</b> ${e.altKey}</p>
    `;
});

//Keyboard event 
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        canvas.innerHTML = "";
        details.innerHTML = "Canvas cleared using ESC key";
    }
});
