interface AccordianItem {
    heading : string,
    body : string[] // Each element in the array corresponds to one paragraph, with <br/>s between.
    bgColor? : string
    textColor? : string
}

export type {AccordianItem};