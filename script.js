document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('actionBtn');
    const planeViewer = document.getElementById('planeViewer');

    btn.addEventListener('click', () => {
        btn.innerText = "جاري تفعيل المحركات...";
        
        // تدوير الطائرة بسرعة كأنها بتعمل مناورة
        let speed = 0;
        const interval = setInterval(() => {
            speed += 5;
            planeViewer.rotateBy(0, speed);
            if(speed > 100) clearInterval(interval);
        }, 50);

        setTimeout(() => {
            btn.innerText = "بدء المناورة القتالية";
        }, 2000);
    });

    console.log("Nemesis System Online 🚀");
});