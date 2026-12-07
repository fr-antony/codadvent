import {Workshop} from "../src/workshop/Workshop";

describe("Workshop timeline", () => {
    const TIKO = "Tiko";
    const LUMA = "Luma";
    const BRUM = "Brum";

    let workshop: Workshop;

    beforeEach(() => {
        workshop = new Workshop();
    });

    test("timeline should contain all business events", () => {
        workshop.login(TIKO);
        workshop.assemble(TIKO, 1, "train");
        workshop.login(LUMA);
        workshop.packageToys(LUMA, 3, "poupées");
        workshop.login(BRUM);
        workshop.repair(BRUM, "traîneau");
        workshop.logout(TIKO);

        expect(workshop.events().length).toBe(7);
    });

    test("timeline should be readable for humans", () => {
        workshop.login(TIKO);
        workshop.assemble(TIKO, 1, "train");
        workshop.logout(TIKO);

        const lines = workshop.events().map(e => e.toString());

        expect(lines[0]).toContain("Tiko s’est connecté");
        expect(lines[1]).toContain("Tiko a assemblé 1 train");
        expect(lines[2]).toContain("Tiko s’est déconnecté");
    });
});