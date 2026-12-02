import Container from '../components/ui/Container'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center">
      <p className="font-display text-6xl font-semibold text-ouro">404</p>
      <h1 className="mt-4 text-3xl font-semibold">Página não encontrada</h1>
      <p className="mt-3 text-fumaca">O endereço que você acessou não existe ou foi movido.</p>
      <Button to="/" className="mt-8">
        Voltar ao início
      </Button>
    </Container>
  )
}
