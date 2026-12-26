import styled from 'styled-components'
import { buttonStyles, type ButtonStyleProps } from '../Button/buttonStyles'

export const ButtonLink = styled.a<ButtonStyleProps>`
  ${buttonStyles}
  display: inline-flex;
  text-decoration: none;
`
