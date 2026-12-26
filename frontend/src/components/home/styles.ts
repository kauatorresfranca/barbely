import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { colors } from '../../../styles'

export const Container = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background:
        radial-gradient(circle at 80% 10%, rgba(0, 193, 254, 0.12), transparent 28%),
        ${colors.cinzaEscuro};
`

export const Header = styled.header`
    width: min(1120px, calc(100% - 3rem));
    margin: 1.25rem auto 0;
    padding: 0.8rem 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    background: rgba(46, 51, 58, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 18px;
    backdrop-filter: blur(12px);
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.22);
    z-index: 10;

    @media (max-width: 600px) {
        width: calc(100% - 2rem);
        margin-top: 1rem;
        padding: 0.65rem;
    }
`

export const Brand = styled(Link)`
    display: inline-flex;
    align-items: center;

    img {
        width: 145px;
        height: 48px;
        object-fit: contain;

        @media (max-width: 600px) {
            width: 110px;
            height: 42px;
        }
    }
`

export const Navigation = styled.nav`
    display: flex;
    align-items: center;
    gap: 0.65rem;

    @media (max-width: 600px) {
        gap: 0.35rem;
    }
`

export const Button = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0.7rem 1.15rem;
    color: ${colors.branco};
    font-weight: 600;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 12px;
    transition: 0.2s ease;

    &:hover {
        background: rgba(255, 255, 255, 0.08);
        transform: translateY(-1px);
    }

    @media (max-width: 600px) {
        min-height: 42px;
        padding: 0.65rem 0.85rem;
        font-size: 0.86rem;
    }
`

export const PrimaryButton = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0.8rem 1.35rem;
    background: ${colors.corPrimaria};
    color: ${colors.cinzaEscuro};
    font-weight: 700;
    border: 1px solid ${colors.corPrimaria};
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(0, 193, 254, 0.18);
    transition: 0.2s ease;

    &:hover {
        background: #43d1ff;
        border-color: #43d1ff;
        transform: translateY(-2px);
    }

    @media (max-width: 600px) {
        min-height: 42px;
        padding: 0.65rem 0.85rem;
        font-size: 0.86rem;
    }
`

export const SecondaryButton = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0.8rem 1.35rem;
    color: ${colors.branco};
    font-weight: 600;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 12px;
    transition: 0.2s ease;

    &:hover {
        background: rgba(255, 255, 255, 0.08);
        transform: translateY(-2px);
    }

    @media (max-width: 600px) {
        min-height: 42px;
        padding: 0.65rem 0.85rem;
        font-size: 0.86rem;
    }
`

export const Main = styled.main`
    flex: 1;
    width: min(1120px, calc(100% - 3rem));
    margin: 0 auto;

    @media (max-width: 600px) {
        width: calc(100% - 2rem);
    }
`

export const Hero = styled.section`
    min-height: calc(100vh - 180px);
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(360px, 0.85fr);
    align-items: center;
    gap: clamp(3rem, 7vw, 6rem);
    padding: 4.5rem 0;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        min-height: auto;
        padding-top: 4rem;
    }

    @media (max-width: 600px) {
        padding: 3.5rem 0;
    }
`

export const HeroContent = styled.div`
    h1 {
        max-width: 720px;
        margin: 1.25rem 0;
        font-size: clamp(2.8rem, 6vw, 5.2rem);
        line-height: 1.02;
        letter-spacing: -0.045em;

        span {
            color: ${colors.corPrimaria};
        }

        @media (max-width: 600px) {
            font-size: clamp(2.45rem, 13vw, 3.4rem);
        }
    }

    > p {
        max-width: 620px;
        color: ${colors.texto};
        font-size: clamp(1.05rem, 2vw, 1.25rem);
        line-height: 1.7;
    }

    @media (max-width: 900px) {
        text-align: center;

        > p {
            margin: 0 auto;
        }
    }
`

export const Badge = styled.span`
    display: inline-flex;
    padding: 0.55rem 0.85rem;
    color: ${colors.corPrimaria};
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    background: rgba(0, 193, 254, 0.09);
    border: 1px solid rgba(0, 193, 254, 0.24);
    border-radius: 999px;
`

export const HeroActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 2rem;

    @media (max-width: 900px) {
        justify-content: center;
    }

    @media (max-width: 600px) {
        flex-direction: column;
    }
`

export const Highlights = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    margin-top: 1.35rem;
    color: ${colors.texto};
    font-size: 0.88rem;

    span {
        position: relative;
        padding-left: 1.15rem;
    }

    span::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.45em;
        width: 7px;
        height: 7px;
        background: ${colors.corPrimaria};
        border-radius: 50%;
    }

    @media (max-width: 900px) {
        justify-content: center;
    }

    @media (max-width: 600px) {
        gap: 0.75rem;
        flex-direction: column;
        align-items: center;
    }
`

export const HeroVisual = styled.div`
    position: relative;

    @media (max-width: 900px) {
        max-width: 620px;
        width: 100%;
        margin: 0 auto;
    }
`

export const ImageFrame = styled.div`
    position: relative;
    min-height: 520px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 28px;
    box-shadow: 0 30px 70px rgba(0, 0, 0, 0.35);

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, transparent 48%, rgba(24, 27, 32, 0.55));
        pointer-events: none;
    }

    img {
        width: 100%;
        height: 100%;
        min-height: 520px;
        object-fit: cover;

        @media (max-width: 600px) {
            min-height: 390px;
        }
    }

    @media (max-width: 600px) {
        min-height: 390px;
    }
`

export const FloatingCard = styled.div`
    position: absolute;
    right: -1.5rem;
    bottom: 2.5rem;
    width: 220px;
    padding: 1.15rem;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    background: rgba(46, 51, 58, 0.94);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 16px;
    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.35);

    strong {
        color: ${colors.corPrimaria};
        font-size: 1.1rem;
    }

    span {
        color: ${colors.texto};
        font-size: 0.85rem;
        line-height: 1.4;
    }

    @media (max-width: 600px) {
        right: 1rem;
        bottom: 1rem;
        width: calc(100% - 2rem);
    }
`

export const Features = styled.section`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    padding: 1rem 0 5rem;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
    }
`

export const Feature = styled.article`
    display: flex;
    gap: 1rem;
    padding: 1.5rem;
    background: rgba(46, 51, 58, 0.68);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 18px;

    > strong {
        color: ${colors.corPrimaria};
        font-size: 0.85rem;
    }

    h2 {
        margin-bottom: 0.55rem;
        font-size: 1.08rem;
    }

    p {
        color: ${colors.texto};
        font-size: 0.92rem;
        line-height: 1.55;
    }
`

export const CallToAction = styled.section`
    margin-bottom: 5rem;
    padding: clamp(2rem, 5vw, 3.5rem);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    background: linear-gradient(120deg, ${colors.cinzaClaro}, #25333a);
    border: 1px solid rgba(0, 193, 254, 0.18);
    border-radius: 24px;

    span {
        color: ${colors.corPrimaria};
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    h2 {
        margin-top: 0.65rem;
        font-size: clamp(1.8rem, 4vw, 3rem);
    }

    @media (max-width: 600px) {
        flex-direction: column;
        align-items: flex-start;
    }
`

export const Footer = styled.footer`
    width: min(1120px, calc(100% - 3rem));
    margin: auto auto 0;
    padding: 1.5rem 0;
    color: ${colors.texto};
    font-size: 0.86rem;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.08);

    @media (max-width: 600px) {
        width: calc(100% - 2rem);
    }
`
