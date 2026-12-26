import * as S from './styles'

import logo from '../../assets/images/logo.png'
import bannerImg from '../../assets/images/bb.avif'

const Home = () => {
    return (
        <S.Container>
            <S.Header>
                <S.Brand to="/">
                    <img src={logo} alt="Barberly" />
                </S.Brand>
                <S.Navigation aria-label="Navegação principal">
                    <S.Button to="/login">Login</S.Button>
                    <S.PrimaryButton to="/cadastro">Criar conta</S.PrimaryButton>
                </S.Navigation>
            </S.Header>

            <S.Main>
                <S.Hero>
                    <S.HeroContent>
                        <S.Badge>Gestão simples para barbearias modernas</S.Badge>
                        <h1>
                            Sua barbearia mais <span>organizada</span> e lucrativa.
                        </h1>
                        <p>
                            Centralize agendamentos, clientes e profissionais em uma
                            plataforma feita para você cuidar do que realmente importa.
                        </p>
                        <S.HeroActions>
                            <S.PrimaryButton to="/cadastro">
                                Começar gratuitamente
                            </S.PrimaryButton>
                            <S.SecondaryButton to="/login">
                                Acessar minha conta
                            </S.SecondaryButton>
                        </S.HeroActions>
                        <S.Highlights>
                            <span>Sem cartão de crédito</span>
                            <span>Configuração rápida</span>
                        </S.Highlights>
                    </S.HeroContent>

                    <S.HeroVisual>
                        <S.ImageFrame>
                            <img
                                src={bannerImg}
                                alt="Barbeiro trabalhando em uma barbearia"
                            />
                        </S.ImageFrame>
                        <S.FloatingCard>
                            <strong>+ eficiência</strong>
                            <span>Mais tempo para atender seus clientes</span>
                        </S.FloatingCard>
                    </S.HeroVisual>
                </S.Hero>

                <S.Features aria-label="Principais benefícios">
                    <S.Feature>
                        <strong>01</strong>
                        <div>
                            <h2>Agendamentos online</h2>
                            <p>Clientes agendam quando quiserem, sem filas ou ligações.</p>
                        </div>
                    </S.Feature>
                    <S.Feature>
                        <strong>02</strong>
                        <div>
                            <h2>Gestão centralizada</h2>
                            <p>Serviços, horários e profissionais em um só lugar.</p>
                        </div>
                    </S.Feature>
                    <S.Feature>
                        <strong>03</strong>
                        <div>
                            <h2>Mais presença digital</h2>
                            <p>Uma página própria para divulgar sua barbearia.</p>
                        </div>
                    </S.Feature>
                </S.Features>

                <S.CallToAction>
                    <div>
                        <span>Pronto para evoluir?</span>
                        <h2>Transforme sua barbearia hoje.</h2>
                    </div>
                    <S.PrimaryButton to="/cadastro">Criar minha conta</S.PrimaryButton>
                </S.CallToAction>
            </S.Main>

            <S.Footer>
                <p>&copy; {new Date().getFullYear()} Barberly. Todos os direitos reservados.</p>
            </S.Footer>
        </S.Container>
    )
}

export default Home
