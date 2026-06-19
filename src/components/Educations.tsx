import { Education, type IEducation } from "./Education"

const educations: IEducation[] = [
    {
        name: "John University",
        duration: "2014-2018"
    },
    {
        name: "John High School",
        duration: "2011-2014"
    },
    {
        name: "John Middle School",
        duration: "2008-2011"
    },
    {
        name: "John Pre K-9",
        duration: "1999-2008"
    }
]

export function Educations(){
    return (
        <div className="flex flex-col gap-2">
            <h1 className="text-xl font-bold mb-2">Education</h1>
            {educations.map((education) => <Education name={education.name} duration={education.duration}/>)}
        </div>
    )
}