import {useState, useEffect} from 'react';

function GeoClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const secondsUntilUpdate : number = 60 - time.getSeconds();
        console.log(secondsUntilUpdate);
        setTimeout(() => {
            setTime(new Date());
        }, secondsUntilUpdate * 1000);
    }, [time])

    const formatter = new Intl.DateTimeFormat("en-GB", {
        hour12: false,
        timeZone: 'Europe/London',
        hour: '2-digit',
        minute: '2-digit'
    })

    const timeString : string = formatter.format(time);

    return (
        <p className="gm-m" id="geo-clock"><time dateTime={timeString}>{timeString}</time> Edinburgh, UK</p>
    )
}

export default GeoClock;