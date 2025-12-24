import type { AccordianItem } from "../util/interfaces";
import ArrowRightWhite from '../assets/ArrowRightWhite.svg';

import { useState } from "react";

import Button from "./Button";

interface Props {
    items : AccordianItem[]
}

function Accordian({items} : Props) {
    const [openItem, setOpenItem] = useState<string>(items[0].heading);

    return (
        <div className="accordian">
            {items.map((item) =>
                <div key={item.heading} className="accordian-item flex-vert" onClick={() => {setOpenItem(item.heading)}}>
                    <div className={`accordian-item-a flex-hztl ${openItem != item.heading ? 'accordian-item-a-openable' : ''}`} style={{"--bg-color": item.bgColor, "--text-color": item.textColor} as React.CSSProperties}>
                        <div className="accordian-item-a-text flex-hztl">
                            <img src={ArrowRightWhite}/>
                            <p className="g-m">{item.heading}</p>
                        </div>
                        <img src={ArrowRightWhite} style={{transform: openItem == item.heading ? 'rotate(90deg)' : undefined}}/>
                    </div>
                    <div className="accordian-item-body-wrapper" style={{gridTemplateRows: openItem == item.heading ? '1fr' : '0fr'}}>
                        <div className="accordian-item-body-wrapper-inner">
                            <div className="accordian-item-body flex-hztl">
                                <div className="accordian-item-body-text">
                                    {
                                        item.body.map((para, i) => 
                                            <>
                                                <p key={i * 2}>{para}</p>
                                                {i == item.body.length - 1 ? null : <br key={i * 2 + 1}/>}
                                            </>
                                        )
                                    }
                                </div>
                                <Button text="LEARN ABOUT THE PROCESS" color="#000" bgColor="#fff"/>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Accordian;