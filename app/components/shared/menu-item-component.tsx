import Link from "next/link";

export function MenuItem(props: any) {
    return (
        <li className="">
        <Link href={props.link}>{props.titulo}</Link>
        </li>
    )
}