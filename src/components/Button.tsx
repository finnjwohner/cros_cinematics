import ArrowRight from '../assets/ArrowRight.svg';
import ArrowRightWhite from '../assets/ArrowRightWhite.svg';

interface Props {
    text: string,
    color: string
    bgColor: string,
    gridArea?: string,
    style?: React.CSSProperties
}

function Button({text, color, bgColor, gridArea, style} : Props) {
    const arrow = color == "#fff" ? ArrowRightWhite : ArrowRight;

    return (
        <a className="button" style={{color: color, backgroundColor: bgColor, gridArea: gridArea, ...style}}>
           <p>{text}</p>
           <img src={arrow}/>
        </a>
    );
}

export default Button;