export default function AboutMe(){
    return (
        <div className="flex mb-2">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-lime-500 to-lime-600 flex items-center justify-center text-white text-xl font-medium mr-6">
                <img src="https://picsum.photos/id/1/200" alt="" className="rounded-full"/>
            </div>
            <div className="flex flex-col justify-center">
                <h1 className="text-xl font-bold">John Doe</h1>
                <p>Tech Lead</p>
            </div>
        </div>
    );
}