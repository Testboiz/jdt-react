export interface IExperience {
    company: string
    duration: string
    role: string
}

export function Experience(props : IExperience){
    return (
        <>
            <div className="flex justify-between">
                <div className="flex flex-col">
                    <h1 className="text-xl font-bold ">{props.role}</h1>
                    <h2>{props.company}</h2>
                </div>
                <p className="self-center">{props.duration}</p>
            </div>
            <p className="mb-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis voluptatum mollitia ipsam nulla esse, laudantium distinctio itaque quisquam harum ipsum nemo voluptate unde, nesciunt commodi. Impedit veniam repellendus temporibus? Harum.</p>
        </>
    );
}