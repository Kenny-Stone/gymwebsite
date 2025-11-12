// import { Component } from "react";

export class Widget {
    constructor(x, y, width, height, name, bgColor) {
        // super();
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.bgColor = bgColor;
        this.name = name;
        this._widgetsClassName = "widget";  //all widgets will have this classname unless changed
        this._allowNested = true;   //this is to decide if a widget can store other widgets
        this.style = `${this._widgetsName} ${this.x} ${this.y} ${this.width} ${this.height} ${bgColor}`
        this.children = []; // a widget can store other widgets
    }

    getName() {
        return this.name;
    }

    onClick() {
        console.log(this)
    }


    render() {
        return (
            <div draggable={"true"} className={this.style}>{this.name}</div>
        )
    }


    //task is what the widgets perform

}

export class TextWidget extends Widget {
    constructor(x, y, width, height, name, bgColor, placeholder) {
        super(x, y, width, height, name, bgColor)
        this._placeholder = placeholder
    }

    getPlaceholder() { return this._placeholder }

    //TODO: index is temporal
    render(index) {
        return (
            <input key={index} draggable={"true"} placeholder={this._placeholder} className={this.style}></input>
        )
    }
}



export class ButtonWidget extends Widget{
    constructor(x,y,width,height,name,bgColor) {
        super(x,y,width,height,name,bgColor)
    }

    render() {
        return (
            <button>{this.name}</button>
        )
    }
}