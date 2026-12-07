import {WorkshopEvent} from "./WorkshopEvent";
import {TimeFormatter} from "../TimeFormatter";

export class PackagingEvent implements WorkshopEvent {
    constructor(
        public timestamp: Date,
        public elf: string,
        public quantity: number,
        public toy: string
    ) {
    }

    toString(): string {
        return `[${TimeFormatter.formatTime(this.timestamp)}] ${this.elf} a emballé ${this.quantity} ${this.toy}`;
    }
}