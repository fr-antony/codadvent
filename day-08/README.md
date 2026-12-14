# Example Mapping — Comprendre les états thermiques

Ce document résume nos échanges autour des relevés de température. L'idée est simple : à partir de trois mesures consécutives (et des écarts entre elles), comment savoir dans quel état se trouve une zone ?

Voici ce qu'on a déjà compris des règles métier, et surtout les questions qu'il nous reste à éclaircir ensemble avant de coder quoi que ce soit.

## 🟨 User Story 1 : Repérer quand une zone dort (`DORMANT`)

> En tant que lutin analyste,
>
> Je veux savoir quand une zone est froide et totalement inactive,
>
> Pour m'assurer qu'il n'y a aucun risque immédiat.

```
Étant donné une série de températures basses qui ne bougent pas
Quand il n'y a aucune variation (écart 1 = 0 et écart 2 = 0)
Alors la zone est à l'état DORMANT
```

### 🟦 Règle 1.1 : Ça ne bouge pas et il fait froid → `DORMANT`

Si la température reste figée à un niveau bas, c'est que tout est calme.

| 🟩 Exemple | Écart 1 | Écart 2 | État attendu |
| ----- | ----- | ----- | ----- |
| `-12, -12, -12` | `0` | `0` | `DORMANT` |

### 🟥 Nos questions

* Où est la limite du « froid » ? À partir de quelle température passe-t-on de `DORMANT` à `STABLE` ? Est-ce que 0 °C fait office de frontière ?
* Et si ça reste bloqué à zéro (`0, 0, 0`) ? On classe ça dans `DORMANT` ou dans `STABLE` ?
* Le droit à l'erreur des capteurs : Si ça bouge à peine (`-12, -12, -11`), est-ce qu'on considère que la zone dort toujours, ou qu'elle commence déjà à se réveiller ?

## 🟨 User Story 2 : Sentir quand ça commence à bouger (`RÉVEIL`)

> En tant que lutin de surveillance,
>
> Je veux repérer quand la température monte doucement,
>
> Pour anticiper qu'une activité va bientôt démarrer.

```
Étant donné des températures qui montent à chaque relevé (écart 1 > 0 et écart 2 > 0)
Quand cette hausse reste raisonnable
Alors la zone passe en RÉVEIL
```

### 🟦 Règle 2.1 : Une montée régulière et modérée → `RÉVEIL`

Tant que la température grimpe sans s'emballer, on est dans une phase de réveil tranquille.

| 🟩 Exemple | Écart 1 | Écart 2 | Écart total | État attendu |
| ----- | ----- | ----- | ----- | ----- |
| `-12, -8, -4` | `+4` | `+4` | `+8` | `RÉVEIL` |

### 🟥 Nos questions

* C'est quoi une hausse « raisonnable » ? On regarde l'augmentation globale sur les trois relevés, ou chaque saut individuellement ?
* Et si la montée fait une pause (`-12, -8, -8`) ? Comme ça ne monte plus sur la fin, on reste en `RÉVEIL` ou on passe sur autre chose ?
* Les toutes petites hausses (`-12, -11, -10`) : Est-ce un vrai `RÉVEIL` ou juste une légère fluctuation sans importance (`DORMANT`) ?

## 🟨 User Story 3 : Voir venir une ouverture (`OUVERTURE`)

> En tant que lutin de sécurité,
>
> Je veux être alerté quand la température grimpe fort et vite,
>
> Pour savoir qu'une ouverture est imminente.

```
Étant donné des températures qui grimpent fortement
Quand la hausse dépasse un certain seuil critique
Alors on passe à l'état OUVERTURE
```

### 🟦 Règle 3.1 : La hausse s'emballe → `OUVERTURE`

Dès que l'augmentation devient trop importante, on ne parle plus de simple réveil : une ouverture se prépare.

| 🟩 Exemple | Écart 1 | Écart 2 | Écart total | État attendu |
| ----- | ----- | ----- | ----- | ----- |
| `-4, 0, 6` | `+4` | `+6` | `+10` | `OUVERTURE` |

### 🟥 Nos questions *(Le gros point d'interrogation)*

Avec seulement deux exemples en main (`+8` donne `RÉVEIL` et `+10` donne `OUVERTURE`), on hésite encore entre trois logiques différentes :

| Hypothèse | Ce que ça voudrait dire |
| ----- | ----- |
| 1 (Le cumul) | C'est l'écart total qui compte : il doit dépasser un seuil situé entre 8 et 10. |
| 2 (Le pic) | C'est un saut individuel qui déclenche l'alerte : le premier ou le deuxième écart dépasse un seuil entre 4 et 6. |
| 3 (L'accélération) | Peu importe les chiffres, c'est le fait que ça grimpe de plus en plus vite (le deuxième écart est plus grand que le premier). |

* Seuil strict ou inclusif ? Si la limite est à 10, est-ce que +10 déclenche déjà l'ouverture (`>=`) ou faut-il être au-dessus (`>`) ?
* Un démarrage en trombe (`-12, -4, 6`) : Si ça bondit fort dès le début, on est déjà en `OUVERTURE` ?

## 🟨 User Story 4 : Reconnaître une activité normale (`STABLE`)

> En tant que responsable de l'atelier,
>
> Je veux faire la différence entre une zone active et une zone en veille,
>
> Pour ne pas croire que l'atelier est à l'arrêt alors qu'il tourne parfaitement.

```
Étant donné des températures élevées qui ne bougent pas
Quand il n'y a aucune variation (écart 1 = 0 et écart 2 = 0)
Alors la zone est STABLE
```

### 🟦 Règle 4.1 : Ça ne bouge pas et il fait chaud → `STABLE`

Une température constante à un niveau élevé signifie que l'activité est lancée et bien maîtrisée.

| 🟩 Exemple | Écart 1 | Écart 2 | État attendu | Remarque |
| ----- | ----- | ----- | ----- | ----- |
| `6, 6, 6` | `0` | `0` | `STABLE` | Tout tourne normalement |
| `-12, -12, -12` | `0` | `0` | `DORMANT` | Même courbe plate, mais il fait froid |

### 🟦 Règle 4.2 : Quand c'est plat, seule la température compte

Sur une courbe plate, la variation est nulle dans les deux cas : c'est donc uniquement la valeur de la température qui permet de trancher entre `DORMANT` et `STABLE`.

### 🟥 Nos questions

* Petite contradiction : On nous a dit que la température brute importait peu, mais ici c'est notre seul indice. Est-ce que c'est le *seul* cas où la température absolue entre en jeu ?
* Et si c'est *trop* chaud ? Existe-t-il une température maximale où, même si rien ne bouge, la zone bascule en `DANGER` ?

## 🟨 User Story 5 : Déclencher l'alerte rouge (`DANGER`)

> En tant que lutin en première ligne,
>
> Je veux être prévenu tout de suite si la température chute brutalement ou s'inverse d'un coup,
>
> Pour lancer la procédure d'urgence.

```
Étant donné une chute brutale ou un brusque retournement de tendance
Quand la baisse est critique
Alors on déclenche l'état DANGER
```

### 🟦 Règle 5.1 : Ça dégringole → `DANGER`

Une forte baisse de température est un signal d'alarme immédiat.

| 🟩 Exemple | Écart 1 | Écart 2 | Écart total | État attendu |
| ----- | ----- | ----- | ----- | ----- |
| `6, 0, -6` | `-6` | `-6` | `-12` | `DANGER` |

### 🟦 Règle 5.2 *(À confirmer)* : Ça monte puis ça chute d'un coup → `DANGER`

D'après l'histoire utilisateur, une hausse suivie d'une chute brutale devrait aussi déclencher l'alerte, même si on n'a pas encore d'exemple officiel pour le prouver.

| 🟩 Exemple à valider | Écart 1 | Écart 2 | Écart total | État pressenti |
| ----- | ----- | ----- | ----- | ----- |
| `0, 6, 0` | `+6` | `-6` | `0` | `DANGER` (?) |

### 🟥 Nos questions

* Un décalage entre le texte et l'exemple : L'histoire parle d'une *inversion* (ça monte puis ça chute), alors que l'exemple (`6, 0, -6`) montre une *baisse continue*. Qu'est-ce qui déclenche le `DANGER` : la chute brutale, le retournement, ou les deux ?
* À partir de quand une chute est « brutale » ? Quel est le seuil de baisse à ne pas franchir ?
* Les baisses douces (`6, 4, 2`) : Aucun état n'est prévu quand la température redescend tranquillement, ni quand elle recule à peine après une hausse (`0, 6, 4`). Que doit-on afficher ?

## 🟥 Les cas tordus qu'il faudra bien trancher

Avant de se lancer dans le code, il nous reste quelques cas particuliers à éclaircir :

| Séquence | Ce qui nous pose problème |
| ----- | ----- |
| `-12, -12, -11` | Presque plat : On ignore ce petit degré (`DORMANT`) ou on s'alerte (`RÉVEIL`) ? |
| `-12, -12, -8` | Plat puis hausse : Ça démarre en retard, on classe ça comment ? |
| `-12, -8, -8` | Hausse puis plat : Ça ralentit, on reste sur `RÉVEIL` ? |
| `0, 0, 0` | Le point zéro : C'est `DORMANT` ou `STABLE` ? |
| `6, 4, 2` | Refroidissement doux : On n'a aucun état pour décrire une baisse calme. |
| `-4, 4, -4` | Le yoyo : C'est un `DANGER` ou juste un capteur qui déraille ? |
| Plus ou moins de 3 mesures | Taille variable : Est-ce qu'on doit gérer des séries de 2 ou 5 relevés ? |
| `-273 °C` | Mesure absurde : On filtre, on rejette ou on remonte une erreur ? |

## 🎯 Quelques cas concrets à faire arbitrer par les lutins

Pour lever les derniers doutes, voici les quelques exemples précis qu'on aimerait soumettre aux lutins :

| Séquence | Écart 1 | Écart 2 | Total | Ce que ça nous apprendra |
| ----- | ----- | ----- | ----- | ----- |
| `0, 5, 10` | `+5` | `+5` | `+10` | Départager H1 et H3 : Ça monte fort (`+10`), mais sans accélérer. |
| `-12, -6, 0` | `+6` | `+6` | `+12` | Départager H1/H2 et H3 : Une grosse hausse régulière, toujours sans accélération. |
| `0, 2, 10` | `+2` | `+8` | `+10` | Le cas évident : Tout est au maximum (total, pic et accélération). |
| `0, 6, 0` | `+6` | `-6` | `0` | Tester le retournement : Est-ce qu'un aller-retour brutal déclenche `DANGER` ? |
| `6, 4, 2` | `-2` | `-2` | `-4` | Combler un trou : Quel nom donner à une baisse calme ? |
| `0, 0, 0` | `0` | `0` | `0` | Fixer la frontière : Décider une bonne fois pour toutes où va le zéro. |

> [!NOTE]
> Harmonisation et correction assistée par Claude
