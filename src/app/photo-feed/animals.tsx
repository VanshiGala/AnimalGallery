import { StaticImageData } from "next/image";
import p1 from "./photos/cat.jpg";
import p2 from "./photos/cheetah.jpeg";
import p3 from "./photos/deer.jpg";
import p4 from "./photos/elephants.jpeg";
import p5 from "./photos/fox.jpeg";
import p6 from "./photos/frog.jpg";
import p7 from "./photos/koala.jpg";
import p8 from "./photos/owl.jpg";
import p9 from "./photos/panda.jpg";
import p10 from "./photos/pig.webp";
import p11 from "./photos/tiger.jpg";
import p12 from "./photos/zebra.jpeg";

export type AnimalImage ={
    id : string,
    name : string,
    src : StaticImageData,
    location : string
}
const animalImages : AnimalImage[]=[
    {
        id : "1",
        name : "Cat",
        src : p1,
        location: "Thane"
    },
        {
        id : "2",
        name : "Cheetah",
        src : p2,
        location: "Thane"
    },
        {
        id : "3",
        name : "Deer",
        src : p3,
        location: "Thane"
    },
        {
        id : "4",
        name : "Elephant",
        src : p4,
        location: "Thane"
    },
        {
        id : "5",
        name : "Fox",
        src : p5,
        location: "Thane"
    },
        {
        id : "6",
        name : "Frog",
        src : p6,
        location: "Thane"
    },
        {
        id : "7",
        name : "Koala",
        src : p7,
        location: "Thane"
    },
        {
        id : "8",
        name : "Owl",
        src : p8,
        location: "Thane"
    },
        {
        id : "9",
        name : "Panda",
        src : p9,
        location: "Thane"
    },
        {
        id : "10",
        name : "Pig",
        src : p10,
        location: "Thane"
    },
        {
        id : "11",
        name : "Tiger",
        src : p11,
        location: "Thane"
    },
        {
        id : "12",
        name : "Zebra",
        src : p12,
        location: "Thane"
    },
]

export default animalImages;