import classes from './Header.module.scss'
//import clsx from 'clsx'
type HeaderType = {
    title: string
    num?: number
}
const Header = ({ title, num }: HeaderType) => {
    return (
        <h1
            // className={clsx('title', {
            //     red: num === 10,
            // })}
            // className={`title ${num === 10 ? `red` : ``}`}
            className={classes.title}
        >
            Hello world, {title} {num}
        </h1>
    )
}
export default Header
