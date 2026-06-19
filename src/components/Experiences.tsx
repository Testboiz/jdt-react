import { Experience, type IExperience } from "./Experience";

const experiencesList : IExperience[] = [
    {
        company: "Acme Corp",
        role: "Tech Lead",
        duration: "2020-present",
    },
    {
        company: "DOE Corp",
        role: "JAWA Developer",
        duration: "2018-2020",
    }
]

export default function Experiences(){
    return (
        <div className="flex flex-col gap-2">
            <h1 className="text-xl font-bold mb-2">Experiences</h1>
            {experiencesList.map((experience) => <Experience company={experience.company} duration={experience.duration} role={experience.role}/>)}
        </div>
    );
}