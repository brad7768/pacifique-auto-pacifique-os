# PacifiqueOS — architecture du vertical slice

> Website : **Discover Pacifique**. PacifiqueOS : **Operate with Pacifique**.

PacifiqueOS vit dans le même projet Next.js que le site public, sous `/os`, avec sa propre identité
(enterprise, dense, data-driven). L'en-tête, le pied de page et le défilement doux du site sont masqués
sur `/os/*` par `components/layout/PublicChrome.tsx`. Le site public mène à `/os/login/` via le lien
« Espace client » de l'en-tête.

## Arborescence

| Dossier | Rôle |
| --- | --- |
| `app/os/login`, `app/os/select-organisation` | Authentification (e-mail + MFA, SSO) et choix d'organisation |
| `app/os/(app)/…` | Toutes les pages de l'application, dans le shell (sidebar, topbar, recherche ⌘K) |
| `components/os/` | Design system : `ui.tsx` (cartes, KPI, tables, badges, stepper, états), `viz.tsx` (graphiques et cartes SVG), `workflow.tsx` (fil de workflow), `shell.tsx`, `invoice.tsx` |
| `lib/os/data.ts` | Données canoniques (Pacific Fleet SARL, Camion #452, WABCO 4721950, PO #4398, livraison #884…) |
| `lib/os/scenario.tsx` | Moteur des deux workflows : machines à états, horloges de démo, journal d'audit, toasts, persistance locale |
| `lib/os/derive.ts` | Vues dérivées : alertes, KPI, stock, statuts, montants |
| `lib/os/search.ts` | Index de la recherche globale |
| `lib/os/nav.ts` | Navigation et fiches des modules de phase 2 |

## Accès : sur invitation uniquement

Il n'y a pas d'inscription publique. Le modèle (`lib/os/access.tsx`) :

1. **Pacifique Auto crée l'espace client.** Dans la console interne `/os/admin/`, un chargé de compte crée
   l'organisation (raison sociale, ville, secteur) et invite son premier administrateur.
2. **L'invité active son compte.** Le lien `/os/invitation/?t=…` (usage unique, 7 jours) montre qui invite,
   dans quelle organisation et avec quel rôle ; l'invité crée son mot de passe (12 caractères, majuscule,
   chiffre, caractère spécial), donne son mobile pour la MFA, accepte les conditions et arrive dans son espace.
3. **Le client invite son équipe.** `/os/settings/users/` : inviter, renvoyer, révoquer, matrice rôles ×
   modules. Seuls Super Admin, Admin et Operations Manager invitent ; le rôle Super Admin est réservé à
   Pacifique Auto.
4. **Connexion.** `/os/login/` n'accepte que les comptes actifs (message clair pour une adresse inconnue,
   une invitation non acceptée ou un accès révoqué). Un compte membre de plusieurs organisations choisit son
   espace. Sans session, toute page de l'application renvoie à la connexion.
5. **Rôles.** 11 rôles (Super Admin → Conducteur) ; la barre latérale n'affiche que les modules du rôle.
   Une organisation neuve voit un parcours de mise en route au lieu d'un Command Center vide.

En production : Supabase Auth, tables `organisations`, `memberships`, `invitations` (jeton haché, expiration,
`accepted_at`), politiques RLS par `organisation_id`, et la console interne sur un sous-domaine réservé au
personnel avec MFA obligatoire.

## Les deux workflows connectés

1. **Incident freinage** : Alerte → Camion #452 → Diagnostic → WABCO 4721950 → PR-2026-0311 →
   approbation → RFQ-2026-0487 (3 offres) → PO #4398 → approbation → réception stock → WO-2026-4421 →
   INV-2026-00982 → rapport d'incident.
2. **Livraison d'agrégats #884** : MO-2026-0884 → dispatch (le #452 est bloqué par l'alerte, réaffectation
   au #418) → pesée BP-2026-1218-010 → livraison live (géorepérage) → e-POD signé et scellé SHA-256 →
   INV-2026-01017 → paiement → rapport projet Axe Douala – Yassa.

Chaque action appelle `advanceM` / `advanceA` : l'état avance, une entrée d'audit est écrite, et
tous les modules (alertes, KPI, stock, documents, facturation) se recalculent. L'état est conservé
dans le navigateur ; « Réinitialiser le scénario » est dans le menu utilisateur.

## États

- Chargement : squelettes (`useLoad` + `Panel`).
- Erreur : menu utilisateur → « Simuler un réseau dégradé » ; les panneaux échouent avec « Réessayer ».
- Vide : filtres flotte / alertes sans résultat, recherche sans résultat.
- Succès : toasts avec lien vers l'étape suivante.

## Hors périmètre de ce slice

Backend réel, authentification réelle, rôles appliqués côté serveur, et les modules marqués « Phase 2 »
dans la sidebar (télématique, TCO, carburant, fournisseurs, contrats, Fleet Finance, documents, support,
organisation, utilisateurs, sécurité, intégrations, API). Le schéma `data-model.md` du dossier projet
sert de base pour la future base Supabase.
