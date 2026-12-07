import {WorkshopEvent} from "./WorkshopEvent";
import {TimeFormatter} from "../TimeFormatter";

export class RepairEvent implements WorkshopEvent {
    constructor(
        public timestamp: Date,
        public elf: string,
        public object: string
    ) {
    }

    toString(): string {
        return `[${TimeFormatter.formatTime(this.timestamp)}] ${this.elf} a réparé 1 ${this.object}`;
    }
}