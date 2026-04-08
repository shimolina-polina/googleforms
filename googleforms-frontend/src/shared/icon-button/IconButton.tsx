import type {ButtonHTMLAttributes} from "react";
import styled from "styled-components";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {

}
export default function IconButton({disabled, style, ...rest}: ButtonProps) {
    return (
        <StyledButton
            disabled={disabled}
            style={{
                backgroundColor: 'transparent',
                border: 'none',
                fontSize: '1rem',
                padding: 0,
                aspectRatio: '1/1',
                cursor: !disabled ? 'pointer' : 'not-allowed',
                ...style
            }}
            {...rest}
        >
            {rest.children}
        </StyledButton>
    )
}

const StyledButton = styled.button`
    &:hover {
        opacity: 0.7;
    }
`