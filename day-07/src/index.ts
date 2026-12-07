import {Workshop} from "./workshop/Workshop";

const TIKO = "Tiko";
const LUMA = "Luma";
const BRUM = "Brum";

const workshop = new Workshop();

workshop.login(LUMA);

// Simule le temps de réparation éclair des lutins
setTimeout(() => {
    workshop.repair(BRUM, "traîneau");

    workshop.login(TIKO);

    setTimeout(() => {
        workshop.assemble(TIKO, 1, "train");
        workshop.logout(TIKO);

        workshop.events().forEach(e => console.log(e.toString()));
    }, 1000);

}, 1000);
