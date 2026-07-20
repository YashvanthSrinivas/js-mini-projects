function startHighlight() {

    let start = Number(document.getElementById("start").value);

    let end = Number(document.getElementById("end").value);

    let output = "";

    for (let i = start; i <= end; i++) {

        output += `<span id="num${i}"
            class="px-3 py-2 border rounded">
            ${i}
        </span>`;

    }

    document.getElementById("result").innerHTML = output;

    highlight(start, end);

}


// Recursive Function
function highlight(current, end) {

    // Base Case
    if (current > end) {

        return;

    }

    document.getElementById("num" + current).classList.add(
        "bg-green-500",
        "text-white"
    );

    setTimeout(function () {

        highlight(current + 1, end);

    }, 1000);

}