import {WorkshopEvent} from "./WorkshopEvent";
import {TimeFormatter} from "../TimeFormatter";

export class LoginEvent implements WorkshopEvent {
    constructor(
        public timestamp: Date,
        public elf: string
    ) {
    }

    toString(): string {
        return `[${TimeFormatter.formatTime(this.timestamp)}] ${this.elf} s’est connecté`;
    }
}