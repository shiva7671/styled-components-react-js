    import styled from "styled-components"

    export const Heading=styled.h1`
        color:blue;
        font-family:"Roboto";
        `

    export const ClickButton=styled.button`
    border-radius:10px;
    font-family:"calibri";
    height:20px;
    width:70px;
    margin:20px;
    border:2px blue solid;
    color:${props=>props.outline?"white":"black"};
    background-color:${props=>props.outline?"blue":"white"};
    `