# Toutes les maquettes

Page unique qui recense les maquettes du nouveau site : site complet, page French Riviera, ouvertures, section 2, avec leur statut.

`assemble.py` rassemble la page et les maquettes dans un dossier prêt à mettre en ligne. Les versions remplacées viennent de l'historique git. La maquette du 21 décembre vient de son aperçu (PR #25), à passer en second argument.

    python3 maquettes/toutes/assemble.py <dossier de sortie> <copie de l'aperçu du 21 décembre>

Pour ajouter une maquette : une vignette dans `vignettes/`, une ligne dans `PARTIES` (`index.html`), un appel `pose` dans `assemble.py`.
