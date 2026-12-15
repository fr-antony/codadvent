import {Rover} from "../src/rover";

describe("Rover — évolution de la position", () => {
    let rover: Rover;

    beforeEach(() => {
        rover = new Rover();
    });

    function assertResultForCommands(commands: string, expectedResult: {
        direction: string;
        lastScan: string;
        position: { x: number; y: number; };
    }) {
        expect(rover.execute(commands))
            .toStrictEqual(expectedResult)
    }

    it("should start at origin facing North", () => {
        assertResultForCommands("", {
                direction: "N",
                lastScan: null,
                position: {x: 0, y: 0}
            }
        );
    });

    it("should move forward when facing North", () => {
        assertResultForCommands("M", {
                direction: "N",
                lastScan: "DANGER",
                position: {x: 0, y: 1}
            }
        );
    });

    it("should turn right and move east", () => {
        assertResultForCommands("RM", {
                direction: "E",
                lastScan: "DANGER",
                position: {x: 1, y: 0}
            }
        );
    });

    it("should turn left and move west", () => {
        assertResultForCommands("LM", {
                direction: "W",
                lastScan: "DANGER",
                position: {x: -1, y: 0}
            }
        );
    });

    it("should move backward correctly when facing North", () => {
        assertResultForCommands("B", {
                direction: "N",
                lastScan: "DANGER",
                position: {x: 0, y: -1}
            }
        );
    });

    it("should follow a complex sequence of commands", () => {
        assertResultForCommands("MMRMMLM", {
                direction: "N",
                lastScan: "DANGER",
                position: {x: 2, y: 3}
            }
        );
    });

    it("teleportation should reset position to origin", () => {
        assertResultForCommands("MMRMMT", {
                direction: "E",
                lastScan: "SAFE",
                position: {x: 0, y: 0}
            }
        );
    });

    it("scanning should not change the position", () => {
        assertResultForCommands("MMS", {
                direction: "N",
                lastScan: "DANGER",
                position: {x: 0, y: 2}
            }
        );
    });
});