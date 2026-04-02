const canvas_document = document.getElementById("k0swel-shell");
canvas_document.width = canvas_document.offsetWidth;
canvas_document.height = canvas_document.offsetHeight;
const ctx_2 = canvas_document.getContext("2d");
const shellFontSize = Math.floor(canvas_document.height * 0.6);
ctx_2.font = `${shellFontSize}px monospace`;
ctx_2.fillStyle = "greenyellow";

function canvas_animation() {
    const text = "root@k0swel-pc:/home/ubuntu#";
    let tmp_text = "";
    let index = 0;
    let direction = 1; // 1 - добавляем, -1 - удаляем

    function animate() {
        console.log('test')
        ctx_2.clearRect(0, 0, canvas_document.width, canvas_document.height);
        
        if (direction === 1) {
            tmp_text += text[index];
            index++;
            if (index === text.length) direction = -1;
        } else {
            tmp_text = tmp_text.slice(0, -1);
            if (tmp_text.length === 0) {
                direction = 1;
                index = 0;
            }
        }
        
        ctx_2.fillText(tmp_text, 10, canvas_document.height * 0.8);
        setTimeout(animate, 30)
    }
    animate()
    
}

canvas_animation()