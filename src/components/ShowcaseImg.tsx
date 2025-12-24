interface Props {
    i : number | string,
    img : string,
    heading : string,
    year : number | string,
    id? : string
}

function ShowcaseImg({i, img, heading, year, id} : Props) {
    return (
        <figure className="showcase-img" id={id ?? undefined}>
        <img src={img}/>
        <figcaption className="flex-hztl">
            <div className="flex-hztl">
                <p>({i.toString().padStart(2, '0')})</p>
                <p>{heading}</p>
            </div>
            <p>{year}</p>
        </figcaption>
        </figure>
    )
}

export default ShowcaseImg;