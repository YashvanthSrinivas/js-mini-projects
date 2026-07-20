renderStars();


// Generate Stars Dynamically
function renderStars() {

    let output = "";

    for (let i = 1; i <= 5; i++) {

        output += `
        <span
            id="star${i}"
            onclick="rate(${i})"
            class="cursor-pointer text-gray-400">

            ★

        </span>`;

    }

    document.getElementById("stars").innerHTML = output;

}


// Rating Function
function rate(rating) {

    for (let i = 1; i <= 5; i++) {

        if (i <= rating) {

            document.getElementById("star" + i)
                .classList.remove("text-gray-400");

            document.getElementById("star" + i)
                .classList.add("text-yellow-500");

        }

        else {

            document.getElementById("star" + i)
                .classList.remove("text-yellow-500");

            document.getElementById("star" + i)
                .classList.add("text-gray-400");

        }

    }

    document.getElementById("result").innerHTML =
        "Rating : " + rating + " / 5";

}