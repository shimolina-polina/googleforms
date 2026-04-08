import type {ButtonHTMLAttributes} from "react";
import styled from "styled-components";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {

}
export default function Button ({style, disabled, children, ...rest} : ButtonProps) {
    return (
        <StyledButton
            type={"button"}
            style={{
                cursor: !disabled ? 'pointer' : 'not-allowed',
                backgroundColor: 'transparent',
                fontSize: '2rem',
                padding: '0.5rem 1rem',
                borderRadius: '1rem',
                border: disabled ? '1px solid var(--font-color-disabled)' : '1px solid var(--font-color)',
                width: 'fit-content',
                ...style
            }}
            disabled={disabled}
            {...rest}
        >
            {children}
        </StyledButton>
    )
}

const StyledButton = styled.button`
    &:hover {
        opacity: 0.7;
    }
`