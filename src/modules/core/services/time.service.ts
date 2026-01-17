
export class TimeService{
    timeToMinutes(time:string):number{
        const [hour , minute] = time.split(":").map(Number);
        if(!hour || !minute)
            return 0;
        return hour * 60 + minute;
    }

    minutesToTime(minutes:number):string{
        const hour = Math.floor(minutes/60);
        const minute = minutes % 60;
        return `${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}`;
    }

    // TODO: define is there overlap
    isObverLapping():boolean{
        return true
    }
}