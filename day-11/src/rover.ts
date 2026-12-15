export class Rover {
    x = 0;
    y = 0;
    direction: string = "N";

    execute(commands: string) {
        let lastResult: string | null = null;

        for (const command of commands) {
            if (command === "L") lastResult = this.turnLeft();
            if (command === "R") lastResult = this.turnRight();
            if (command === "M") lastResult = this.moveForward();
            if (command === "B") lastResult = this.moveBackward();
            if (command === "S") lastResult = this.scan();
            if (command === "T") lastResult = this.teleport();
				}

        return {
            position: this.getPosition(),
            direction: this.direction,
            lastScan: lastResult,
        };
    }

    turnLeft(): string {
        const order: string[] = ["N", "W", "S", "E"];
        this.direction = order[(order.indexOf(this.direction) + 1) % 4];
        return this.scan();
    }

    turnRight(): string {
        const order: string[] = ["N", "E", "S", "W"];
        this.direction = order[(order.indexOf(this.direction) + 1) % 4];
        return this.scan();
    }

    moveForward(): string {
        if (this.direction === "N") this.y++;
        if (this.direction === "S") this.y--;
        if (this.direction === "E") this.x++;
        if (this.direction === "W") this.x--;
        return this.scan();
    }

    moveBackward(): string {
        if (this.direction === "N") this.y--;
        if (this.direction === "S") this.y++;
        if (this.direction === "E") this.x--;
        if (this.direction === "W") this.x++;
        return this.scan();
    }

    scan(): string {
        if ((this.x + this.y) % 4 !== 0) {
            return "DANGER";
        } else {
            return "SAFE";
        }
    }

    teleport(): string {
        this.x = 0;
        this.y = 0;
        return this.scan();
    }

    getPosition() {
        // if (!(this.x === 0 && this.y === 0) && (this.x + this.y) % 4 === 0) {
        //     this.x++;
        // }
        return {x: this.x, y: this.y};
    }
}
