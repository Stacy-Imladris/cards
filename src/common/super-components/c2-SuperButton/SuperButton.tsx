import {ButtonHTMLAttributes, DetailedHTMLProps, memo} from 'react'
import styles from './SuperButton.module.css'

type DefaultButtonProps = DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>

type Props = DefaultButtonProps & {
    red?: boolean
}

export const SuperButton = memo(({red, className, ...restProps}: Props) => {

    return (
        <button className={`${red ? styles.red : styles.default} ${className}`} {...restProps} />
    )
})