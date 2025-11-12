// import { useRef } from "react";
import { TextWidget, Widget } from "./Widgets";
const hooks = []; //stores all widget objects and calls the render function
//this uses tailwindcss for styling
// hooks.push(new Widget(0, 0, "w-full", "h-full", "Paul"))
// hooks.push(new Widget(0, 0, "w-full", "h-full", "Michael"))

//allow user to add widget to global
export function storeHook(Widget) {
    hooks.push(Widget)
}



const widgetsStyle = "border-2 cursor-grab rounded-2xl text-center bg-gray-100 w-1/2 mx-1.5 my-1.5"

export const SideWindow = () => {
    // const isRendered = useRef(false);
    // if(!isRendered.current) {
    storeHook(new Widget(0, 0, "w-full", "h-full", "Paul", "bg-red-500"));
    storeHook(new Widget(0, 0, "w-full", "h-full", "Jamie", "bg-red-500"));
    storeHook(new TextWidget(0,0,"w-full","h-full","Text","bg-red-500","Enter your name"))

    // isRendered.current = true;
    // }



    console.log(hooks)
    return (
        <div className="side-window bg-gray-400 h-full w-[20%] absolute shadow-2xl rounded-2xl shadow-black">
            <div className="widgets flex">
                {hooks.map((Widget, index) => (
                    //this displays the widgets available and nothing else
                    <div key={index}
                        draggable={"true"}
                        onClick={() => Widget.onClick()}
                        className={widgetsStyle}>
                        {Widget.getName()}
                    </div>
                    // Widget.render(index)
                ))}
                {/* <div className={widgetsStyle} draggable={"true"}>Text</div> */}
                {/* <div className={widgetsStyle} draggable={"true"}>Image</div> */}
            </div>
        </div>
    )


}


