# Un classement sous influence

Requête SQLite qui renvoie les 3 meilleurs elfes de chaque atelier, classés par `total_score` décroissant, avec leur dernière date de production. Réalisée avec l'aide d'une IA qui m'a guidé par des questions, sans me donner la solution toute faite.

## Requête

```sql
WITH classement AS (
    SELECT e.workshop,
           e.name AS elf_name,
           SUM(p.quality_score * p.quantity) AS total_score,
           MAX(pd.produced_at) AS last_production_date,
           ROW_NUMBER() OVER (
               PARTITION BY e.workshop
               ORDER BY SUM(p.quality_score * p.quantity) DESC
           ) AS rang
    FROM elves e
    JOIN productions p ON e.id = p.elf_id
    JOIN production_dates pd ON pd.production_id = p.id
    GROUP BY p.elf_id
)
SELECT workshop, elf_name, total_score, last_production_date
FROM classement
WHERE rang <= 3;
```

## Principe

1. `JOIN` : on relie elfes, productions et dates.
2. `SUM` + `GROUP BY` : un total par elfe, avec sa date la plus récente (`MAX`).
3. `ROW_NUMBER() OVER (PARTITION BY ...)` : un rang qui repart de 1 dans chaque atelier.
4. `WITH` : on nomme ce classement pour pouvoir filtrer `rang <= 3`, car le rang n'existe pas encore au moment du `WHERE` d'une même requête.

## Sortie

Attendu : 24 lignes, soit 8 ateliers × 3 elfes. J'ai vérifié que le rang repart bien à 1 à chaque atelier (jusqu'à 16 pour East-Puzzle, puis de nouveau 1 pour East-Train).

```
East-Puzzle|Max4|40235|2024-12-30
East-Puzzle|Hopper130|35412|2024-12-31
East-Puzzle|Steve84|33848|2024-12-31
East-Train|Lucas56|41835|2024-12-28
East-Train|Joyce6|36853|2024-12-24
East-Train|Nancy39|35487|2024-12-29
North-1|Dustin113|43148|2024-12-31
North-1|Max83|33719|2024-12-30
North-1|Eleven54|33633|2024-12-31
North-2|Eleven145|42600|2024-12-29
North-2|Jonathan68|38539|2024-12-31
North-2|Steve141|35380|2024-12-29
South-Board|Eleven35|39772|2024-12-30
South-Board|Joyce16|34989|2024-12-31
South-Board|Eleven50|31945|2024-12-28
South-Sports|Lucas51|36626|2024-12-31
South-Sports|Jonathan115|36178|2024-12-31
South-Sports|Billy42|35477|2024-12-31
West-Action|Jonathan25|35246|2024-12-31
West-Action|Eleven46|35200|2024-12-29
West-Action|Nancy64|34609|2024-12-30
West-Doll|Steve76|44732|2024-12-31
West-Doll|Will144|43567|2024-12-31
West-Doll|Max74|40467|2024-12-29
```
