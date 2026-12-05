
const formulari = document.getElementById("bookingForm");
const mesazhi = document.getElementById("mesazhi");

if (formulari) {

    const fushaData = document.getElementById("data");

    if (fushaData) {
        let sot = new Date();
        let viti = sot.getFullYear();
        let muaji = String(sot.getMonth() + 1).padStart(2, "0");
        let dita = String(sot.getDate()).padStart(2, "0");

        fushaData.min = `${viti}-${muaji}-${dita}`;
    }

    function kontrolloFormularin() {

        const emri = document.getElementById("emri").value.trim();
        const email = document.getElementById("email").value.trim();
        const destinacioni = document.getElementById("destinacioni").value;
        const data = document.getElementById("data").value;
        const personat = Number(document.getElementById("personat").value);

        const klasa = document.querySelector(
            'input[name="klasa"]:checked'
        );

        const kushtet = document.getElementById("kushtet").checked;

        if (emri.length < 3) {
            shfaqMesazh("Emri duhet te kete se paku 3 karaktere!", "red");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            shfaqMesazh("Ju lutem shkruani nje email te sakte!", "red");
            return false;
        }

        if (destinacioni === "") {
            shfaqMesazh("Ju lutem zgjidhni destinacionin!", "red");
            return false;
        }

        if (data === "" || data < fushaData.min) {
            shfaqMesazh("Zgjidhni nje date te vlefshme!", "red");
            return false;
        }

        if (!Number.isInteger(personat) || personat < 1 || personat > 10) {
            shfaqMesazh("Numri i personave duhet te jete nga 1 deri ne 10!", "red");
            return false;
        }

        if (!klasa) {
            shfaqMesazh("Ju lutem zgjidhni klasen e udhetimit!", "red");
            return false;
        }

        if (!kushtet) {
            shfaqMesazh("Duhet te pranoni kushtet e rezervimit!", "red");
            return false;
        }

        shfaqMesazh(
            "Urime " + emri +
            "! Rezervimi juaj per " + destinacioni +
            " eshte regjistruar me sukses.",
            "green"
        );

        return true;
    }

    function shfaqMesazh(teksti, ngjyra) {
        mesazhi.textContent = teksti;
        mesazhi.style.color = ngjyra;
    }

    formulari.addEventListener("submit", function(event) {
        event.preventDefault();

        if (kontrolloFormularin()) {
            formulari.reset();
        }
    });
}


const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const emri = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const mesazhi = document.getElementById("contactMessage").value.trim();

        if (emri === "" || email === "" || mesazhi === "") {
            document.getElementById("contactResult").textContent =
                "Ju lutem plotesoni te gjitha fushat!";
        } else {
            document.getElementById("contactResult").textContent =
                "Faleminderit " + emri + "! Mesazhi juaj u regjistrua.";

            contactForm.reset();
        }
    });
}
