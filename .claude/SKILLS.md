# Skills du projet — provenance

Il n'existe **aucun fichier de lock pour les skills**. Rien ne s'écrit automatiquement quand on
ajoute une skill : une skill est un dossier avec un `SKILL.md`, sans version, sans somme de
contrôle, sans trace de son origine. (Les *plugins*, eux, sont suivis dans
`~/.claude/plugins/installed_plugins.json` avec version et commit — mais c'est un fichier
personnel, propre à la machine, qui ne voyage pas avec le dépôt.)

**Copier une skill dans `.claude/skills/` **est** donc le mécanisme de lock** : le contenu est
figé et versionné avec le projet. La contrepartie est que ces copies ne recevront jamais les
corrections amont. Ne sont donc copiées ici que les skills absentes des plugins ci-dessous.

Ce fichier remplace le lock manquant : il dit d'où vient chaque skill et quand elle a été copiée.
**À mettre à jour à chaque ajout ou rafraîchissement d'une skill.**

## Propres au projet — aucune source externe

| Skill | Rôle |
| --- | --- |
| `new-feature` | Créer une feature selon `CLAUDE.md` et `.claude/rules/` |
| `anilist-read` | Ajouter une lecture AniList : document, schéma, cache, quota. Ses `references/` portent l'inventaire des champs et des filtres AniList |
| `e2e-test` | Écrire un test Playwright ici : comptes de test, tag `@anilist`, lancement |

## Fournies par les plugins `claude-config`

`.claude/settings.json` active `web` et `next`, deux plugins du marketplace privé
`Alexis-Gontier/claude-config`. Le dépôt ne suffit donc plus seul : une machine neuve doit d'abord
passer par l'`install.ps1` de `claude-config`.

| Plugin | Remplace les copies retirées le 19 décembre 2026 |
| --- | --- |
| `web` | `better-auth-best-practices`, `better-auth-security-best-practices`, `prisma-cli`, `prisma-client-api` |
| `next` | l'agent `next-docs` |

`web` fournit aussi un `convention-reviewer` générique : celui du dépôt, plus précis, fait foi.

## Copies figées de skills externes

Copiée depuis les skills personnelles (`~/.claude/skills/`) le **7 août 2026**.

| Skill | Origine |
| --- | --- |
| `upfetch` | up-fetch |

La version personnelle a depuis été retirée de `~/.claude/skills/` : la copie du dépôt est la
seule.

Copiées le **11 octobre 2026**, pour les tests de bout en bout.

| Skill | Origine |
| --- | --- |
| `playwright-cli` | Microsoft — `pnpm dlx @playwright/cli@0.1.22 install --skills` |
| `playwright-best-practices` | currents.dev — github.com/currents-dev/playwright-best-practices-skill @ `283d5cb` (21 juillet 2026) |

La copie du dépôt est la seule : la version personnelle de `playwright-best-practices` a été
retirée.
`playwright-cli` se rafraîchit en relançant sa commande à chaque montée de version de
`@playwright/test` ; elle a ajouté `.playwright-cli/` au `.gitignore`.

Déplacée du scope personnel vers le dépôt le **13 décembre 2026** (#88).

| Skill | Origine |
| --- | --- |
| `prisma-patterns` | ECC (`metadata.origin` de son `SKILL.md`) |

### Rafraîchir une copie

Plus aucune copie personnelle ne sert de source : réinstaller la skill depuis son origine dans un
dossier temporaire (skill `skill-audit`), relire le diff, puis remplacer le dossier de
`.claude/skills/<nom>`. Mettre ensuite à jour la date ci-dessus. À faire quand la bibliothèque
sous-jacente change de version majeure — Prisma, up-fetch — pas au fil de l'eau.

## Retirées le 19 octobre 2026

`create-auth` et `prisma-database-setup` servaient à installer l'auth et la base, ce qui est fait.
`email-and-password-best-practices` décrivait un mode de connexion désactivé (GitHub seul). Si
l'un de ces besoins revient, réinstaller la skill depuis son origine.

## Agents

| Agent | Rôle |
| --- | --- |
| `convention-reviewer` | Relit un diff contre `CLAUDE.md`, `.claude/rules/` et `docs/decisions.md` |
