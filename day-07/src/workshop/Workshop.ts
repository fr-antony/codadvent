import {WorkshopEvent} from "./events/WorkshopEvent";
import {LoginEvent} from "./events/LoginEvent";
import {LogoutEvent} from "./events/LogoutEvent";
import {AssemblyEvent} from "./events/AssemblyEvent";
import {PackagingEvent} from "./events/PackagingEvent";
import {RepairEvent} from "./events/RepairEvent";

export class Workshop {
    private readonly _events: WorkshopEvent[] = [];

    login(elf: string) {
        this._events.push(new LoginEvent(new Date(), elf));
    }

    logout(elf: string) {
        this._events.push(new LogoutEvent(new Date(), elf));
    }

    assemble(elf: string, quantity: number, toy: string) {
        this._events.push(new AssemblyEvent(new Date(), elf, quantity, toy));
    }

    packageToys(elf: string, quantity: number, toy: string) {
        this._events.push(new PackagingEvent(new Date(), elf, quantity, toy));
    }

    repair(elf: string, object: string) {
        this._events.push(new RepairEvent(new Date(), elf, object));
    }

    events(): readonly WorkshopEvent[] {
        return this._events;
    }
}
