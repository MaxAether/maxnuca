[![Maxnuca · A Última Ficha, sinuca arcade solo e 1 × 1 local](assets/capa.png)](https://maxaether.github.io/maxnuca/)

<div align="center">

**[Ver o portfólio](https://maxaether.github.io/maxnuca/)**　·　**[Ver os lances](https://maxaether.github.io/maxnuca/#lances)**　·　**[Roadmap](ROADMAP.md)**　·　**[Playtest por convite](#playtest)**

</div>

# Maxnuca · A Última Ficha

Um jogo de sinuca de bar por **[MaxAether](https://github.com/MaxAether)**. Três adversários, duas escolhas de tampinhas e uma ficha a mais se a noite der errado. Também dá pra dividir o mouse com alguém e jogar um contra um no mesmo computador.

[![A 3 bate na tabela, derrete o gelo e a bola atravessa a poça](clipes/banho-maria-02410.webp)](https://maxaether.github.io/maxnuca/#lances)

**0.24.10 · Banho-maria**　A água reduz o atrito até o fim da tacada seguinte. Se você errar, quem ganha a pista molhada é o adversário.

## Três bolas, três decisões

| No pano | Vale a pena tentar? |
| :---: | :--- |
| <img src="assets/bola-28.png" width="60" alt="28"> | **Ctrl+C, Ctrl+V** · A 28 fotografa uma vizinha. Acerte a 28 pra lançar a fotografada na mesma direção. A cópia atravessa o gelo até de mansinho. [Ver os cacos virarem fotos](clipes/arquivo-corrompido-0249.webp). |
| <img src="assets/bola-68.png" width="60" alt="Ego"> | **Pedágio** · A Ego cobra um ponto por tacada com queda. Quem encaçapa a Ego leva o pote. Deixa ela engordar ou pega o dinheiro agora? |
| <img src="assets/bola-42.png" width="60" alt="42"> | **Nome na lista?** · Branca → 4 → 2 chama a 42. Guarde a segurança do bar pra roubar a coroa da Sigma. Depois da primeira rachadura, outro toque da branca na Sigma em nova tacada [derruba a mesa](clipes/colapso-02461.webp). |

## Por dentro do jogo

- **Física em Godot 4.8** · A simulação tem passo de 1/240 s. Giro, colisões e o formato das bocas decidem se a bola cai, rebate ou para pendurada.
- **Animação e som** · A mira usa pontos de giz. O ângulo da tabela orienta o impacto e o som acompanha a posição da bola. Em Conforto, a câmera fica parada e os clarões desaparecem.
- **Design e testes** · Em 300 partidas simuladas na 0.24.8, a 69 empilhou bolas 32 vezes. Nenhuma pilha terminou num pouso especial. [A próxima pista que quero testar](ROADMAP.md) fica na própria bola.

## Playtest

O jogo funciona offline em **Windows e Linux x86-64**. A fase atual é por convite. Quem já aceitou pode [baixar a versão de teste](https://github.com/MaxAether/maxnuca-playtest/releases/latest) usando a conta convidada. Sem acesso, o GitHub mostra 404.

Este é o portfólio público. O projeto Godot e os pacotes de teste ficam privados.

---

**[MaxAether](https://github.com/MaxAether)** · Criação e desenvolvimento de Maxnuca　/　[Barlow](fontes/barlow-OFL.txt) e [Bungee](fontes/bungee-OFL.txt)
