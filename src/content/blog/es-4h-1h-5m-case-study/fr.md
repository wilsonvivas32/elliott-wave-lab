---
title: "Étude de cas ES : compter la tendance 4H, le setup 1H et le déclenchement 5M"
excerpt: Un exemple travaillé sur ES verrouille d’abord la tendance 4 heures, nomme la pause de vague 2 en 1 heure, puis attend une bougie de déclenchement en 5 minutes. Le stop se place juste au-delà de cette bougie. La première échelle est 2:1, puis le reste est suivi.
seoTitle: "Étude Elliott ES | tendance 4H, setup 1H, 5M"
description: Parcourez une étude de cas de vagues d’Elliott sur ES : verrouillez la tendance 4H, nommez le setup de vague 2 en 1H, déclenchez en 5M, stop au-delà de la bougie, 2:1 et suivi avec le RSI(13).
date: 2026-12-28
category: trading
tags: [etude-de-cas, es, multi-unites, vague-3, 4h, 5m, rsi-13]
practice: ch7
---

Un décompte qui ne vit que sur un graphique est une esquisse. La bande 5 minutes peut imprimer un cinq propre alors que le graphique 4 heures est encore dans une correction. Le graphique 4 heures peut nommer une vague 3 alors que le 5 minutes termine encore la vague 2. Le programme Elliott Wave DNA de Wilson Vivas sépare ces tâches : l’unité supérieure nomme la tendance, l’unité intermédiaire nomme le setup, et l’unité inférieure imprime le déclenchement.

Cet article est un **exemple pédagogique travaillé** sur ES, le future E-mini S&P 500. Les prix sont étiquetés pour que l’arithmétique soit visible. Ce n’est pas un appel en direct pour le 28 décembre 2026, ni une prévision. La même pile s’applique à GC ou à tout autre future liquide : 4H pour le biais, 1H pour la pause que vous comptez trader, 5M pour la bougie qui ouvre la vague motrice.

La méthode derrière la pile est déjà sur le blog du laboratoire. L’alternance et la séquence 4H / 1H puis 5M sont dans [La règle d’alternance et le décompte des vagues sur plusieurs unités de temps](/blog/alternation-multi-timeframe-counting). Les tickets conservateur et agressif vivent dans [Entrées conservatrices vs agressives : trader les corrections avec un risque défini](/blog/conservative-vs-aggressive-entries). Cette étude de cas suit un long ES depuis l’étiquette 4H jusqu’au fill 5M, puis la première échelle et le suivi.

:::rules Trois graphiques, trois tâches
1. Le 4H nomme la tendance. Le travail conservateur reste avec ce biais.
2. Le 1H nomme le setup : une vague 2, une vague 4 ou une vague B terminée du degré que vous tradez.
3. Le 5M imprime la bougie de déclenchement. Stop juste au-delà de cette bougie. Première échelle 2:1, puis suivi.
:::

## Le graphique pédagogique, en un paragraphe

Sur le graphique 4H, ES a terminé une vague 1 haussière de **5480** à **5680** et un zigzag de vague 2 jusqu’à **5560**. La vague 2 a retracé 60 % de la vague 1 et a tenu l’origine à 5480. Le graphique 4H est maintenant en vague 3. Sur le graphique 1H, cette vague 3 de 4H a imprimé sa propre vague (1) de **5560** à **5640**, puis un repli de vague (2) jusqu’à **5592**. La vague (2) a retracé 60 % de la vague (1) et a tenu 5560. Sur le graphique 5M, après ce plus bas 1H, une bougie de déclenchement imprime un plus haut de **5600.00** et un plus bas de **5588.00**. Le long est un achat un tick au-dessus de ce plus haut. Le stop initial se place un tick sous ce plus bas. Le RSI(13) en 1H et en 5M se retourne à la hausse avec le prix, sans diverger contre la nouvelle jambe motrice.

Gardez les parenthèses en tête. La vague (1) et la vague (2) en 1H sont des sous-vagues de la vague 3 de 4H. Ce n’est pas un nouveau décompte 4H.

:::callout Prix pédagogiques, pas un ticket en direct
5480, 5680, 5560, 5640, 5592, 5600.00 et 5588.00 existent pour que vous puissiez vérifier chaque ratio et chaque distance de stop. Remplacez-les par les pivots ES en direct sur votre graphique. Ne copiez pas ces chiffres dans un ordre.
:::

## Étape 1 — le 4H nomme la tendance

Ouvrez d’abord le graphique 4H. Posez une seule question : le degré supérieur est-il en phase motrice ou en phase corrective, et dans quel sens ?

Dans cet exemple, le swing 4H est moteur et haussier :

- Vague 1 : **5480 → 5680**. Longueur = 200 points.
- Vague 2 : **5680 → 5560**. Retracement = 120 / 200 = **60 %**, dans la bande DNA de vague 2 de 50 %–61,8 %, et pas plus superficiel que 38,2 %.
- Le plus bas de vague 2 à **5560** reste au-dessus de l’origine **5480**. La règle cardinale 1 tient.
- Le prochain travail 4H est la vague 3. La vague 3 n’est jamais la plus courte des vagues 1, 3 et 5, et la carte DNA cherche souvent 161,8 %–200 % de la vague 1 projetés depuis la fin de la vague 2. Depuis 5560, 100 % de la vague 1 donne **5760**. 161,8 % donne **5883.60**. Ce sont des cibles ultérieures, pas l’entrée 5M.

Les trois tests d’impulsion sont dans [Les trois règles inviolables des impulsions d’Elliott](/blog/three-unbreakable-impulse-rules). La personnalité s’accorde avec les étiquettes : la vague 1 a été doutée, la vague 2 a été un test profond, et la vague 3 est l’expansion que le graphique 4H peut maintenant commencer. Cette carte de caractère est dans [Personnalité des vagues : lire le caractère de chaque vague d’Elliott](/blog/wave-personality-characteristics).

Si le graphique 4H était encore dans la vague 2, il n’y aurait pas de trade de vague 3. Si la vague 2 avait traversé 5480, l’impulsion haussière serait morte. Si la phase motrice 4H était déjà un cinq terminé avec une divergence RSI(13) de vague 5, vous ne chasseriez pas une vague 3 4H neuve. Le biais d’abord. Le setup ensuite.

:::callout Biais conservateur
Le style conservateur DNA trade dans le sens de la tendance supérieure 4H / 1D. Dans cet exemple, cette tendance est haussière. Un short 5M contre une vague 3 4H encore vive est un fade, pas cette étude de cas.
:::

## Étape 2 — le 1H nomme le setup

Descendez en 1H seulement après que le 4H a nommé la vague 3. Le graphique 1H doit montrer l’**intérieur** de cette vague 3, pas une campagne rivale.

Dans cet exemple, la structure 1H est :

- Vague (1) : **5560 → 5640**. Longueur = 80 points. C’est la première jambe motrice de la vague 3 de 4H.
- Vague (2) : **5640 → 5592**. Retracement = 48 / 80 = **60 %**, de nouveau dans 50 %–61,8 %.
- Le plus bas de vague (2) à **5592** reste au-dessus de **5560**. L’origine de l’impulsion 1H tient. Ce print à 5560 est aussi le plus bas de la vague 2 de 4H, donc les deux degrés partagent un plancher.
- En interne, la vague (2) se lit comme un zigzag : la vague A quitte 5640, la vague B reste en deçà de 5640, la vague C finit près de 5592 et casse la fin de A. Les règles de la famille zigzag sont dans [Figures correctives expliquées : zigzags, plats et triangles](/blog/corrective-wave-patterns).

La vague 2 est la zone de préparation, pas le fill. Le graphique 1H a nommé une pause terminée. Il n’a pas encore imprimé le déclenchement 5M. Acheter le premier rebond depuis 5592 parce que « la vague 2 a l’air finie » est la façon d’entrer au milieu de la vague C.

Fibonacci à ce degré utilise le même jeu DNA : 23,6, 38,2, 50, 61,8, 78,6, 100, 123,6, 161,8, 200. La vague (2) à 60 % se tient dans la bande habituelle. Si une mesure de degré supérieur tombe aussi près de 5592 — par exemple un retracement de 38,2 % de tout le swing vague 1–2 de 4H — ce groupe est une zone de confluence, traitée dans [Zones de confluence de Fibonacci : empiler retracements et extensions sur les graphiques de vagues d'Elliott](/blog/fibonacci-confluence-zones). La confluence classe la pause. Elle ne remplace pas le déclenchement 5M.

Le RSI(13) en 1H appartient ici comme contrôle de momentum, non comme oscillateur 70/30. Pendant la vague (2), le RSI doit se refroidir depuis la poussée de vague (1) sans imprimer un effondrement qui dirait que l’idée de vague 3 de 4H est déjà épuisée. L’appariement ratio et oscillateur est dans [Combiner les ratios de Fibonacci et le RSI(13) pour repérer la vague 3 et la vague 5](/blog/fibonacci-rsi-wave-3-and-5). Au départ d’une vague 3, vous voulez un RSI qui se retourne à la hausse avec les premières bougies motrices 5M. Vous ne voulez pas une vague (2) 1H qui ressemble déjà à une vague 5 d’une impulsion terminée.

:::callout La vague (2) 1H n’est pas la vague 4 4H
Un repli 1H de 60 % à l’intérieur d’une jeune vague 3 de 4H est une vague (2) interne. La réétiqueter comme vague 4 de 4H parce que le graphique 1H a l’air complet est une erreur de degré. À chaque degré, comptez seulement de 1 à 5 et de A à C.
:::

## Étape 3 — le 5M imprime le déclenchement

Le graphique 5M est le zoom d’exécution. Il ne peut pas réécrire la vague 3 de 4H ni la vague (2) de 1H. Son travail est de montrer que la pause 1H est terminée et qu’une nouvelle bougie motrice a commencé.

Dans cet exemple, après le plus bas 1H à 5592 :

- Le 5M imprime un petit retournement : un plus bas plus haut tient au-dessus de 5588, puis une bougie de déclenchement clôture à la hausse.
- Plus haut de la bougie de déclenchement : **5600.00**. Plus bas de la bougie de déclenchement : **5588.00**.
- Entrée : buy stop un tick ES au-dessus du plus haut de déclenchement → **5600.25**.
- Stop initial : un tick ES sous le plus bas de déclenchement → **5587.75**.
- Risque par unité de contrat : 5600.25 − 5587.75 = **12.50 points**.

La bougie de déclenchement est la première barre 5M qui prouve le retournement après la pause 1H nommée. Ce n’est pas le tick le plus bas de la vague (2), ni une poursuite de la troisième ou quatrième barre impulsive 5M une fois que le mouvement a déjà quitté la zone. Si le 5M imprime encore des plus bas plus bas sous 5592, la vague (2) n’est pas terminée et il n’y a pas de déclenchement.

Le RSI(13) en 5M doit crocheter à la hausse avec cette bougie de déclenchement. Un achat 5M alors que le RSI fait encore des plus bas plus bas est un fill d’espoir. Un achat 5M après que le RSI a déjà divergé à la baisse sur un plus haut local est un fill tardif. Le momentum doit s’accorder avec le départ de la vague (3) de cette impulsion 1H, qui est aussi la continuation de la vague 3 de 4H.

:::callout Déclenchement, puis stop
L’unité supérieure nomme la vague. L’unité inférieure imprime la bougie de déclenchement. Le stop initial se place juste au-delà de cette bougie. S’il n’y a pas de bougie de déclenchement, il n’y a pas de trade.
:::

## Étape 4 — d’abord 2:1, puis le suivi

Une fois le fill à 5600.25 et le stop à 5587.75, le premier objectif est **2:1** :

- Risque = 12.50 points.
- Distance 2:1 = 25.00 points.
- Première échelle = 5600.25 + 25.00 = **5625.25**.

Prenez le partiel à 5625.25. Suivez le reste derrière de nouveaux pivots 5M ou 1H confirmés : le premier plus bas plus haut 5M après le fill, puis le plus bas plus haut 1H une fois que la vague (3) a imprimé sa propre vague (1) et sa vague (2). Le suivi peut se déplacer en faveur du trade. Il ne peut pas resauter à travers le stop d’origine de la bougie de déclenchement pour « laisser de l’air » au trade.

La carte DNA de vague 3 reste au-dessus de l’échelle 2:1. Depuis le plus bas de vague (2) 1H à 5592 :

- 100 % de la vague (1) = 5592 + 80 = **5672**.
- 161,8 % de la vague (1) = 5592 + 129.44 = **5721.44**.

5625.25 arrive bien avant 5672, donc la première échelle n’exige pas que la vague (3) soit terminée. Après le partiel, le reste peut travailler vers 5672 et 5721.44 pendant que le suivi suit la structure. La canalisation peut ajouter un contrôle de pente sur la même impulsion 1H, comme dans [Canalisation des vagues d'Elliott : projeter les cibles de vague 3, vague 4 et vague 5](/blog/elliott-wave-channeling-targets). La règle de l’étude de cas reste simple : premier argent à 2:1, puis suivi.

Si la distance d’un déclenchement légal à la première cible DNA ne peut pas payer 2:1, passez. Une étiquette de vague 3 n’est pas une raison d’accepter un ticket 1:1.

## Ce qui tue ce décompte

Écrivez les prix de mort avant le fill.

- **Échec du déclenchement 5M.** Le prix traverse 5587.75. La bougie de déclenchement n’existe plus. Sortez. L’idée de vague (2) 1H peut encore vivre, mais ce ticket non.
- **Échec de l’impulsion 1H.** Le prix traverse **5560**. La vague (2) a cassé l’origine de la vague (1). Le setup de vague 3 1H est mort.
- **Échec de l’impulsion 4H.** Le prix traverse **5480**. La vague 2 de l’impulsion 4H a cassé l’origine. Le décompte haussier supérieur est mort.

Le stop de travail de ce ticket est le stop de la bougie de déclenchement 5M. Les lignes 5560 et 5480 sont les invalidations structurelles des degrés au-dessus. Si le 5M vous sort et que 5560 tient encore, vous pouvez recompter et attendre un nouveau déclenchement. Vous ne pouvez pas élargir 5587.75 jusqu’à 5560 pour que le premier ticket survive.

Gardez un décompte principal et un alternatif pendant que la pause se termine. Si la vague (2) 1H est en réalité la vague B d’une correction plus large, le long est la mauvaise campagne. Cette discipline est dans [Surmonter le biais de confirmation dans le décompte des vagues d'Elliott : décompte principal vs décomptes alternatifs](/blog/confirmation-bias-elliott-wave-counting). Le cash est valide tant que 4H, 1H et 5M ne s’accordent pas.

## La même pile sur GC

Les futures sur l’or utilisent les mêmes trois tâches. Nommez la tendance 4H. Nommez la pause 1H. Déclenchez en 5M. Stop juste au-delà de la bougie de déclenchement. Échelle à 2:1. Suivi. Le RSI(13) contrôle encore le momentum.

GC imprime souvent des ranges plus larges et des extensions de vague 3 plus rapides que ES, donc la bougie de déclenchement 5M peut être plus haute et le risque de 12.50 points ES ne se transfère pas. Mesurez la bougie de déclenchement en direct. Gardez l’origine 4H comme ligne dure. N’importez pas des distances en points ES sur un graphique GC, et ne laissez pas un pic 5M de GC annuler une vague 2 4H encore inachevée.

## Erreurs fréquentes de l’étude de cas

- **Commencer en 5M.** Un cinq 5M propre contre une vague 2 4H inachevée est un scalp contre-tendance déguisé en vague 3.
- **Traiter la vague (2) 1H comme une vague 4 4H.** Le degré appartient au graphique supérieur. Les parenthèses gardent les sous-vagues honnêtes.
- **Acheter le plus bas de vague (2) 1H sans bougie de déclenchement 5M.** La pause peut encore imprimer un tick de plus de vague C.
- **Placer le stop à un nombre rond de points depuis l’entrée.** Le stop initial appartient juste au-delà de la bougie de déclenchement. Les lignes structurelles à 5560 et 5480 sont des invalidations, pas une licence pour ignorer le déclenchement.
- **Sauter l’échelle 2:1 parce que 161,8 % « est la vraie cible ».** Première échelle à 2:1. Suivez le reste vers les extensions DNA.
- **Ignorer le RSI(13) au déclenchement.** Un départ de vague 3 veut un momentum qui se retourne avec le prix. Une divergence contre la nouvelle jambe est une raison d’attendre.
- **Copier les prix pédagogiques sur un graphique en direct.** Les chiffres sont un exemple travaillé. Les pivots ES en direct les remplacent.

## Liste pratique

1. Ouvrez le 4H. Nommez motrice ou corrective, et le sens. Conservateur : seulement avec ce biais.
2. Confirmez les règles d’impulsion 4H si la phase est motrice : la vague 2 tient l’origine, la vague 3 n’est pas la plus courte, la vague 4 reste hors de la vague 1.
3. Descendez en 1H. Nommez la pause que vous comptez trader. Dans cet exemple, la vague (2) 1H de la vague 3 de 4H.
4. Vérifiez la bande de vague 2 1H (50 %–61,8 % de la vague (1)) et l’intérieur du zigzag. Le RSI(13) doit se refroidir, puis être prêt à se retourner.
5. Descendez en 5M seulement après que le 1H a nommé une pause terminée. Attendez la bougie de déclenchement.
6. Achetez un tick au-dessus du plus haut de déclenchement. Stop un tick sous le plus bas de déclenchement.
7. Marquez 2:1 depuis ce risque. Prenez le partiel là. Suivez le reste derrière de nouveaux pivots.
8. Écrivez 5560 et 5480 comme invalidations de degré. Si 4H, 1H et 5M ne s’accordent pas, attendez.

:::rules Règles clés
1. Le 4H nomme la tendance. Le 1H nomme le setup. Le 5M imprime le déclenchement. N’inversez pas cet ordre.
2. Dans cet exemple pédagogique ES, la vague 2 de 4H tient 5480, la vague (2) de 1H tient 5560, et la bougie de déclenchement 5M est 5600.00 / 5588.00.
3. Entrez un tick au-delà de la bougie de déclenchement. Placez le stop initial juste au-delà du côté opposé de cette bougie.
4. Prenez la première échelle à 2:1. Suivez le reste. Utilisez le RSI(13) pour confirmer le momentum au déclenchement et pour surveiller plus tard l’épuisement de la vague 5 ou de la vague C.
5. Si le déclenchement échoue, sortez. Si 5560 ou 5480 casse, le degré correspondant est mort. N’élargissez pas le stop pour sauver l’histoire.
:::

Le chapitre **Exécution des trades** est le sol de pratique de ce ticket : vague 3 longue conservatrice, vague 3 courte agressive, vague 5 conservatrice et vague C de zigzag, chacun avec entrée, stop et cible déjà définis. Travaillez ces trois niveaux là, puis reconstruisez la même pile 4H / 1H / 5M sur un graphique ES ou GC en direct avant de faire confiance à une bougie de déclenchement.
