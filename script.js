function update(){
    const now = new Date();
    const hour = now.getHours().toString().padStart(2, '0');
    const min = now.getMinutes().toString().padStart(2, '0');
    const sec = now.getSeconds().toString().padStart(2, '0');
    const time = `${hour}:${min}:${sec}`;
    document.getElementById("time").textContent = time;
}

update();
setInterval(update, 1000);
