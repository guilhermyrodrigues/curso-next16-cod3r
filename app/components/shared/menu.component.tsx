import Link from "next/link";
import { MenuItem } from "./menu-item-component";

export default function Menu() {
    return (
        <ul>
           <MenuItem titulo="Início" link="/" />
           <MenuItem titulo="Contador" link="/contador" />
           <MenuItem titulo="To-Do List" link="/todo" />
        </ul>
    )
}