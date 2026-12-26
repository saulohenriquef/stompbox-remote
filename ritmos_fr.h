// ============================================================
// RITMOS_FR.H — OS SEUS RITMOS DO FR (firmware v68.0 em diante)
// ============================================================
// VERSÃO DESTE ARQUIVO: ritmos_stompbox_v70_1_26-12-2026_14h05.h (26/12/2026 14:05), pro firmware v70.1. Na pasta do .ino o nome tem de ser
// ritmos_fr.h: cole este conteúdo nele.
// O QUE MUDOU: entraram a GUARANIA, a GUARANIA2 e a PRIMAVERA. No arquivo de 26/12/2026 13:49, o ROCK LATIN: o cowbell só nos tempos.
//
// Fica na mesma pasta do .ino, ao lado do estados.h. É SEU: numa versão nova do
// firmware, copie este arquivo pra pasta nova e os seus ritmos continuam.
//
// PRA PÔR UM RITMO: na StompBox Remote, em "Gravação de ritmos", peça o ritmo ao LOOPER,
// marque o tempo 1, escolha os tempos e a condução, toque em COPIAR O CÓDIGO e cole aqui
// embaixo, na linha marcada. Compile e grave: ele aparece no FR depois do MODA B.
// PRA MEXER NOTA POR NOTA: abra este arquivo na StompBox Partitura (o partitura.html). Ela
// mostra cada ritmo como partitura, toca, e baixa o ritmos_fr.h pronto.
//
// COMO LER (os seus ritmos entram na lista na ordem em que estão aqui):
//
//   { "MEU SAMBA", 4, 0, {                    o nome (até 10 letras, sem acento), os tempos, o swing
//     //               1...2...3...4...
//     { IDX_BB24,     "9..7..8...9....." },        um som por linha, um caractere por passo:
//     { IDX_CHIMBAL,  "7.5.7.5.7.5.7.5.", TAP },   . = silêncio; de 1 (fraco) a 9 (forte)
//     { IDX_ARO_CX,   "....9.......9..." },
//   } },
//
//   - TODAS as linhas de um ritmo têm o mesmo número de passos, e ele tem de dar certinho
//     nos tempos (16 passos em 4 tempos = 4 por tempo; 12 em 4 = tercinas).
//   - Cabem 50 ritmos; em cada um, até 12 sons, 64 tempos e 255 passos.
//   - TAP marca o som do TAP com som: é a linha que o seu pé toca, uma pisada por nota. Os
//     sons que caem no mesmo passo saem junto. Uma linha por ritmo, só uma.
//   - O SWING vai de -50 a 50 (% de um passo): atrasa o "e" e o "a". 0 = reto. O controle de
//     swing da página, quando não está em 0, vale por cima.
//   - Os nomes dos timbres (IDX_...) são os do firmware; o código copiado já vem com eles.
//   - Errou alguma coisa? A compilação para e diz o que é. O número que ela mostra em
//     "reduces to (N == 0)" é o do ritmo com o erro, contando de cima.
//   - Tire um ritmo apagando o bloco dele. Os que vêm depois andam uma posição: se um deles
//     estiver na cena gravada no pedal, escolha de novo e grave a cena.
//
constexpr RitmoGravado RITMOS_GRAVADOS[] = {

  // ----- COLE OS SEUS RITMOS AQUI EMBAIXO -----

  // ROCK: dois compassos de 4 por 4: chimbal em colcheias, prato na cabeça, virada no fim. De 90 a 140 BPM.
  { "ROCK", 8, 0, {
    //                 1...2...3...4...5...6...7...8...
    { IDX_BB24,       "9.......9.9.....9.....9.9.9....." },
    { IDX_CAIXA_ZEZE, "....9.......9.......9.......9.67" },
    { IDX_CHIMBAL,    "9.6.8.6.9.6.8.6.9.6.8.6.9.6.8.6.", TAP },
    { IDX_CRASH16,    "9..............................." },
    { IDX_PANDEIROLA, "....6.......6.......6.......6..." },
    { IDX_SURDO,      "...............................8" },
  } },

  // ROCK LATIN: o rock com as congas por cima; o cowbell bate os tempos. De 100 a 130 BPM.
  { "ROCK LATIN", 8, 0, {
    //                   1...2...3...4...5...6...7...8...
    { IDX_BB22,         "9.....9.9.....7.9.....9.9.....7." },
    { IDX_CAIXA_REVERB, "....9.......9.......9.......9..." },
    { IDX_COWBELL,      "9...7...9...7...9...7...9...7...", TAP },
    { IDX_CONGA_HM,     "3.2...2...2.....3.2.......2....." },
    { IDX_CONGA_SLAP,   "....8...............8..........." },
    { IDX_CONGA_H,      "............9.8.............9.8." },
    { IDX_CONGA_L,      "......................8.9......." },
    { IDX_MARACA,       "6.4.6.4.6.4.6.4.6.4.6.4.6.4.6.4." },
    { IDX_CRASH18,      "7..............................." },
  } },

  // TUMBAO: a marcha das congas, com a clave no bloco agudo e a maraca em colcheias. De 90 a 180 BPM.
  { "TUMBAO", 8, 0, {
    //                 1...2...3...4...5...6...7...8...
    { IDX_CONGA_HM,   "4.2.......2.....4.2...2.4.2....." },
    { IDX_CONGA_SLAP, "....9...............9..........." },
    { IDX_CONGA_H,    "............9.9.............9.9." },
    { IDX_CONGA_L,    "......9.9......................." },
    { IDX_BLOCO_H,    "8.....8.....8.......8...8......." },
    { IDX_COWBELL,    "7...5.5.7...5.5.7...5.5.7...5.5." },
    { IDX_MARACA,     "7.4.6.4.7.4.6.4.7.4.6.4.7.4.6.4.", TAP },
  } },

  // BAIAO: a zabumba, o bacalhau no aro, o triângulo abrindo no contratempo. De 80 a 120 BPM.
  { "BAIAO", 4, 0, {
    //                        1...2...3...4...
    { IDX_B_FSA,             "9..9....9..9..7." },
    { IDX_ARO_CX,            "..7...8...7...8." },
    { IDX_AFOXE,             "8.5.7.5.8.5.7.5.", TAP },
    { IDX_TRIANGULO_ABAFADO, "76.676.676.676.6" },
    { IDX_TRIANGULO_ABERTO,  "..9...9...9...9." },
    { IDX_COWBELL,           "6.....6...6.6..." },
  } },

  // SAMBA REG: os surdos no 1 e no 2, a clave no aro, a caixa em semicolcheias baixinha, as congas respondendo. De 80 a 105 BPM.
  { "SAMBA REG", 4, 0, {
    //                 1...2...3...4...
    { IDX_SURDO,      "....9.......9..." },
    { IDX_BB20,       "8.......8.....77" },
    { IDX_ARO_CX,     "9..9..9...9.9..." },
    { IDX_CAIXA_ZEZE, "4224224222424222" },
    { IDX_COWBELL,    "8...7...8...7...", TAP },
    { IDX_CONGA_H,    "......88......88" },
    { IDX_CONGA_SLAP, "..7.......7....." },
    { IDX_CONGA_L,    "............8..." },
  } },

  { "ARROCHA", 4, 0, {
    //                 1...2...3...4...
    { IDX_CAJON_KICK, "9.......9...9..." },
    { IDX_ARO_CX,     "9.....9.....9..." },
    { IDX_MARACA,     "9.9.9...9.9.9...", TAP },
    { IDX_BLOCO_H,    "......9.....9..." },
  } },   // 24/12/2026 12:24, a 128 BPM no LOOPER

  { "GUARANIA", 3, 0, {
    //                 1...2...3...
    { IDX_MARACA,     "9.9.9.9.9.99", TAP },
    { IDX_CAJON_KICK, "9...9...9..." },
    { IDX_ARO_CX,     "..9...9.9..." },
  } },

  { "GUARANIA2", 3, 0, {
    //                 1...2...3...
    { IDX_MARACA,     "9.9.9.9.9.99" },
    { IDX_CAJON_KICK, "9...9...9...", TAP },
    { IDX_ARO_CX,     "..9...9.9..." },
  } },

  { "PRIMAVERA", 2, 0, {
    //                 1...2...
    { IDX_CAJON_KICK, "9...9...", TAP },
    { IDX_ARO_CX,     "....9..." },
  } },

  // ----- COLE OS SEUS RITMOS AQUI EM CIMA -----
  {}   // o fim da tabela: não apague esta linha
};
