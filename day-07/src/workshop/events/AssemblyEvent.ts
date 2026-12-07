import {WorkshopEvent} from "./WorkshopEvent";
import {TimeFormatter} from "../TimeFormatter";

export class AssemblyEvent implements WorkshopEvent {
    constructor(
        public timestamp: Date,
        public elf: string,
        public quantity: number,
        public toy: string
    ) {
    }

    toString(): string {
        return `[${TimeFormatter.formatTime(this.timestamp)}] ${this.elf} a assemblé ${this.quantity} ${this.toy}`;
    }
}
