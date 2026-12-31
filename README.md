# Milestone

Widget Android per l'app Claude: sei obiettivi da raggiungere entro il 31 dicembre 2027, sempre visibili sulla schermata Home.

![Il widget](docs/widget.png)

## Come funziona

- **+** segna un passo avanti, **−** torna indietro di uno, solo per quell'obiettivo.
- **i** apre la spiegazione, un tocco sulla scheda la chiude.
- L'anello si riempie un passo alla volta. A obiettivo raggiunto il filo diventa ambra.

## Scelte

- **Obiettivi di esempio:** quelli nel codice sono inventati, ognuno mette i suoi in `GOALS`.
- **Niente scadenze intermedie:** conta solo arrivare a fine anno.
- **Il bonus viene dopo l'obiettivo:** un obiettivo conta come raggiunto anche senza.
- **Si torna indietro su un obiettivo alla volta:** un annulla unico per tutti creava confusione.

## Struttura

- `widget.js`: disegno e logica. Obiettivi e passi stanno in `GOALS`.
- `widget.json`: nome e impostazioni del widget.

Il widget gira nell'app Claude, non è un'app Android a sé. I progressi restano sul telefono e non sono in questo repository.
