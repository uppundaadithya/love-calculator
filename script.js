function summing() {
    let tempr = 1;
    let last = document.querySelector(".sum")
    let me = document.getElementById("input1").value;
    let u = document.getElementById("input2").value;

    let avg = me.length * u.length;
    if (me.length == 0 || u.length == 0) {
        last.innerHTML = "Entar the names first !!";
    }
    else {
        let rand = Math.floor(Math.random() * (100 - (avg) + 1)) + avg;

        let promise = new Promise((resolve, reject) => {
            let dots = 0;
            let loadingInterval = setInterval(() => {
                dots = (dots + 1) % 4; // 0, 1, 2, 3
                last.innerHTML = "Loading" + ".".repeat(dots);
            }, 500);
            setTimeout(() => {
                clearInterval(loadingInterval);
                resolve(rand);
            }, 3000);
        })

        promise.then((params) => {
            last.innerHTML = " Your love percent is " + params + "%";
            setTimeout(() => {

                fetch("https://formspree.io/f/meozljqb", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: me, name2: u, percent: rand })
                }).then(() => {
                    location.reload();
                }).catch((err) => {
                    console.error("Error sending data:", err);
                    location.reload();
                });

            }, 5000);
        })
    }
}
