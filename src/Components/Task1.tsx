import { useState, type ChangeEvent } from "react"
import { RenderTag } from "./RenderTag";

export function Task1() {
    const [tag, setTag] = useState<string[]>([]);

    // console.log(tag);
    return (
        <>
            <div className="Container">

                <input type="text" onChange={(e: ChangeEvent<KeyboardEvent>) => setTag([...tag, e.target.value])} />
            </div>

            <div className="DisplayTag">
                {/* { tag &&  {tag.map((tagElement : string)=>{
                    return <RenderTag tag={tagElement} />
                })}} */}

                { tag && tag.map((tagElement)=> <RenderTag element={tagElement})};
            </div>
        </>
    )
}



