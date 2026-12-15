import {readFileSync} from "node:fs";
import {Rover} from "../src/rover";

describe("Rover - snapshot test", () => {
    it("should always produce the same final state for the same inputs", () => {
        const commands = readFileSync(
            "./tests/commands",
            "utf-8"
        );

        const rover = new Rover();
        expect(rover.execute(commands)).toStrictEqual(
            {
                direction: "E",
                lastScan: "SAFE",
                position: {x: 24, y: 4}
            }
        )
    });
});
