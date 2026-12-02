# Soutenance HDR de Mathieu Fontaine

Diaporama Reveal.js modifiable en anglais pour la soutenance du 3 décembre 2026.

## Ouvrir le diaporama

Décompresse l’archive, puis ouvre un terminal dans le dossier `HDR_Reveal`. Lance ce serveur local et ouvre `http://localhost:8000` dans ton navigateur.

```bash
python3 -m http.server 8000
```

- **Flèches** pour naviguer, **S** pour les notes du présentateur, **Échap** pour la vue d’ensemble et **F** pour le plein écran.
- Les notes comportent le texte oral, les transitions, les repères de temps et les sources. Utilise la fenêtre de notes sur l’écran du présentateur.
- La présentation, les équations et les extraits U-DREAM fonctionnent hors ligne. Les liens bibliographiques externes s’ouvrent avec une connexion.

## Déroulé pour 45 minutes

| Temps cumulé | Slides | Contenu |
| --- | --- | --- |
| 00:00–08:00 | 1–8 | Parcours, ADASP, la scène de réunion, les questions et les articles retenus |
| 08:00–15:15 | 9–13 | Déréverbération U-DREAM, observations et écoute |
| 15:15–22:15 | 14–18 | Diarisation en flux et maintien de l’identité |
| 22:15–31:30 | 19–24 | Prédiction de plusieurs hypothèses et régularisation spatiale |
| 31:30–44:00 | 25–32 | Mesure α-stable, hypothèses audiovisuelles, processus ponctuel et FinAI Lab |
| 44:00–45:00 | 33 | Conclusion et remerciements |

Les annexes s’ouvrent depuis les liens de la conclusion. Elles comprennent la liste de publications, les détails de co-encadrement, des dérivations et les résultats complémentaires. La liste reprend les 59 notices de `reference_perso.bib` et le préprint *Exploring Representation Autoencoders for Text-to-Audio Generation*. L’exhaustivité par rapport au profil Google Scholar reste à vérifier à partir d’un export du profil.

## Personnaliser le support

- **Parcours et remerciements.** Dans `index.html`, cherche `id="about"` ou `id="conclusion"`. Le texte visible est dans `div.frame` et les notes sont dans `aside.notes`. Les durées par slide sont en secondes dans `data-timing`. Les repères cumulés figurent au début des notes de chaque slide.
- **Audio U-DREAM.** Les trois fichiers dans `assets/audio` reprennent la même fenêtre de 7 secondes de l’exemple à 1,07 s du [projet U-DREAM](https://louis-bahrman.github.io/UDREAM/). Les extraits sont alignés, avec gain global ajusté au même niveau RMS et des fondus de 15 ms aux coupures. Pour les remplacer, garde les mêmes noms de fichiers ou modifie les trois `src` dans la slide `id="listen"`. Joue d’abord l’entrée et la sortie. La référence sèche peut servir de troisième écoute.
- **Projection.** Vérifie l’écoute en salle en répétant les deux premiers extraits, en particulier les fins de phrases. Si tu dois raccourcir l’exposé en cours de route, passe directement de la slide 12 à la slide 14. La démonstration n’est pas nécessaire pour suivre la suite.

## Visuels que tu peux ajouter

| Slide | Visuel à produire | Ce qu’il doit montrer |
| --- | --- | --- |
| 4 · La scène de réunion | Une photo large d’une acquisition ADASP, prise depuis l’entrée de la salle | La position du réseau de micros, les sources visibles et une source que la caméra voit mal. Trois légendes suffisent. |
| 15 · Permutations de locuteurs | Un extrait annoté de 8 à 12 s. Affiche le mélange, les sorties locales par chunk, puis les deux pistes d’activité réassociées sur la même échelle temporelle. | Un locuteur disparaît puis revient dans un autre slot local. Garde une couleur par identité globale sur toutes les pistes. |
| 27 · Trajectoires plausibles | Trois vues d’une simulation, avant, pendant et après l’occlusion, avec les trajectoires candidates superposées | La géométrie rend deux trajectoires plausibles pendant le masquage. Indique le moment où l’observation visuelle permet de lever l’ambiguïté. Marque le dessin comme schéma du protocole. |
| 31 · Temps relatif | Une même simulation d’Ornstein–Uhlenbeck observée selon deux grilles, avec les écarts horizontaux en secondes | Deux tokens voisins peuvent être séparés d’une durée différente. Garde le même instant de prévision et dessine les horizons physiques sur les deux lignes. |

Le thème, le logo, le bandeau et le moteur Reveal.js proviennent du template Télécom Paris fourni. Les photos de campus et de portrait proviennent de Télécom Paris et du FinAI Lab. Les figures scientifiques, dont la scène de réunion, proviennent du manuscrit ou des articles cités dans les notes.

