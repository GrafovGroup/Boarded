# Boarded.ca · Private preview / Aperçu privé

## English

First run `node tools/build.cjs` in the repository, or use the prebuilt preview archive.

The bilingual forms use the service and city on the current page. Products use the city you came from in the same tab if one is available. You can edit both fields. Open a page with `#quote` added to the URL for the form, or `#urgent` on an emergency board-up page for urgent help.

**Local test inbox** — With Python 3.12 and the following commands in this folder, open [English](http://127.0.0.1:49762/index.html) or [French](http://127.0.0.1:49762/fr.html). A prepared workspace can skip the first two commands.

```sh
python3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements-preview.txt
.venv/bin/python preview.py
```

Try [a board-up request in Toronto](http://127.0.0.1:49762/emergency-board-up-toronto.html#urgent). Use test information. Select up to four still images, each up to 10 MB and 50 megapixels, in JPEG, PNG or WebP. Enter a test callback number. Email is optional for phone follow-up. Review your details and choose **Submit test request** to see your reference number. Nothing goes to a contractor, mailbox or CRM. The confirmation does not schedule work.

On this Mac each submission has a folder under `~/Library/Application Support/Boarded.ca/Preview requests/`. Its name starts with the reference on the receipt. Each contains request.json and the photos, re-encoded without the original metadata. Submissions stay there until you delete their folders. They are outside the website and are never included in a preview ZIP. Clearing a draft only clears in-memory data.

**Offline** — Open site/index.html or site/fr.html directly. You can review, attach photos and export a text draft with filenames. Local submission needs the Python preview. A page reload discards unsaved work.

## Français

Dans le dépôt, exécutez d’abord `node tools/build.cjs` ou utilisez l’archive de prévisualisation déjà compilée.

Le formulaire reprend le service et la ville de la page. Pour les produits, la ville sélectionnée dans le même onglet est reprise si elle est connue. Les deux champs restent modifiables.

Pour tester l’enregistrement sur ce Mac, exécutez les trois commandes ci-dessus dans le dossier du projet avec Python 3.12. Si l’environnement est prêt, seule la dernière commande est nécessaire. Ouvrez [une demande de placardage à Montréal](http://127.0.0.1:49762/placardage-urgence-montreal.html#urgent). Utilisez des coordonnées fictives. Ajoutez jusqu’à quatre images fixes en JPEG, PNG ou WebP, de 10 Mo et 50 mégapixels au maximum chacune.

Saisissez un numéro de téléphone fictif. Le courriel est facultatif pour un rappel. Vérifiez les détails et choisissez **Envoyer la demande test** pour voir votre numéro de référence. Les renseignements et les images sont enregistrés sur ce Mac uniquement. Aucun courriel, appel, déplacement ou achat n’est déclenché. Le dossier de chaque demande se trouve dans le répertoire indiqué ci-dessus. Son nom commence par la référence affichée. Les photos sont réencodées sans les métadonnées d’origine. Les demandes restent sur le Mac jusqu’à la suppression de leurs dossiers.

Hors ligne, ouvrez site/fr.html. Vous pouvez joindre des photos et enregistrer le texte avec les noms des fichiers. Le rechargement de la page efface les brouillons non enregistrés.
