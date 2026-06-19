import AboutMe from "../../components/AboutMe";
import { Educations } from "../../components/Educations";
import Experiences from "../../components/Experiences";
import Introduction from "../../components/Introduction";

export function CVPage(){
    return (
                <div className="m-8">
                    <AboutMe/>
                    <div className="my-4">&nbsp;</div>
                    <Introduction/>
                    <Experiences />
                    <Educations/>
                </div>
    );
}