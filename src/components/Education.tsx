export interface IEducation {
    name: string
    duration: string
}

export function Education(props : IEducation){
    return (
        <>
            <div className="flex justify-between">
                <h1 className="text-xl font-bold ">{props.name}</h1>              
                <p className="self-center">{props.duration}</p>
            </div>
            <p className="mb-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis voluptatum mollitia ipsam nulla esse, laudantium distinctio itaque quisquam harum ipsum nemo voluptate unde, nesciunt commodi. Impedit veniam repellendus temporibus? Harum.</p>
        </>
    )
}