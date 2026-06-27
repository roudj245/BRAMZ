# BRAMZ — E-Commerce T-Shirt Platform · Prompt Document v2.0

> **Usage :** Colle ce document entier dans Claude Code au début de ta session. Il contient toute l'architecture, le design system, les features, et les règles d'implémentation.

---

## 0. Contexte du projet

Tu vas construire **BRAMZ** (بْرَامْز), un site e-commerce mono-repo **Next.js 15 (App Router)** pour une marque de T-shirts algérienne au design fort et identitaire. Le site est **full black / white**, mobile-first, sans backend externe — tout est géré via **Next.js Route Handlers + Drizzle ORM + SQLite (better-sqlite3)**.

### Identité visuelle réelle de la marque

- **Logo :** Ovale horizontal, texte arabe "بْرَامْز" en écriture calligraphique personnalisée avec deux losanges diamant comme diacritiques. Existe en deux versions : blanc sur noir (version dark) et noir sur blanc (version light). Le logo est fourni en fichier image (PNG/JPEG) — utiliser `next/image` avec `priority`.
- **Esthétique :** Ultra-minimaliste. Noir absolu, blanc pur. Zero couleur parasite. La seule "couleur" tolérée est le blanc des logos et textes sur fond noir.
- **Produits actuels :**
  - T-shirt **"+213"** (blanc, sérigraphie texte "+213" en navy/anthracite, centré poitrine) — minimaliste, identitaire algérien
  - T-shirt **"Tahya Djazair"** (blanc, print dos complet avec illustration vintage Algeria — Maqam Echahid, pont de Sidi M'Cid, paysages — typographie rétro colorée) — graphique, patriotique

**Stack :**
- Framework : `Next.js 15` App Router (TypeScript strict)
- ORM : `Drizzle ORM` + `better-sqlite3`
- Auth admin : `next-auth v5` (credentials provider, JWT)
- Style : `Tailwind CSS v4` + `CSS Variables`
- Fonts : Google Fonts — **`Space Grotesk`** (display/headings) + **`DM Sans`** (body) — duo propre et moderne sans être générique
- Icônes : `lucide-react`
- Validation : `zod`
- Upload images : `sharp` + stockage local `/public/uploads/`
- State : `React Context` + `useReducer`
- Animations : `framer-motion` (usage très ciblé)

---

## 1. Design System

### 1.1 Palette de couleurs — Black & White ONLY

```css
:root {
  /* === FONDS === */
  --bg-primary:      #000000;   /* fond principal absolu */
  --bg-secondary:    #0A0A0A;   /* sections alternées, cartes */
  --bg-elevated:     #111111;   /* modals, drawers, overlays */
  --bg-subtle:       #1A1A1A;   /* inputs, hover states */
  --bg-inverse:      #FFFFFF;   /* fond blanc (rare, usage ciblé) */

  /* === BORDURES === */
  --border:          #222222;   /* bordures discrètes */
  --border-mid:      #333333;   /* bordures visibles */
  --border-strong:   #555555;   /* bordures au hover */
  --border-white:    #FFFFFF;   /* bordure blanche (boutons ghost) */

  /* === TEXTE === */
  --text-primary:    #FFFFFF;   /* titres, CTA, labels importants */
  --text-secondary:  #AAAAAA;   /* sous-titres, metadata */
  --text-muted:      #555555;   /* placeholders, labels discrets */
  --text-inverse:    #000000;   /* texte noir sur fond blanc */

  /* === ÉTATS === */
  --error:           #FF4444;
  --success:         #33CC66;
  --warning:         #FFAA00;

  /* === RÈGLE ABSOLUE === */
  /* Aucune autre couleur n'existe dans ce projet.             */
  /* Le blanc #FFFFFF est utilisé avec parcimonie et intention. */
  /* Les images des produits apportent leur propre couleur.    */
}
```

### 1.2 Typographie

| Rôle | Font | Weight | Taille mobile | Taille desktop |
|---|---|---|---|---|
| Brand / Logo texte | Space Grotesk | 900 | — | — |
| Display hero | Space Grotesk | 700 | 2.5rem | 5rem |
| Heading section | Space Grotesk | 600 | 1.5rem | 2.25rem |
| Sous-titre | DM Sans | 400 | 1rem | 1.125rem |
| Body | DM Sans | 400 | 0.9375rem | 1rem |
| Label / Badge | Space Grotesk | 500 | 0.75rem | 0.875rem |
| Prix | Space Grotesk | 700 | 1.25rem | 1.5rem |
| Référence commande | Space Grotesk | 400 | 0.875rem | 0.875rem |

**Lettre-spacing :** Tous les textes en UPPERCASE ont `letter-spacing: 0.12em`. Les headings normaux : `letter-spacing: -0.02em`.

### 1.3 Signature visuelle BRAMZ

Le site est entièrement noir. Les images des produits — avec leurs prints colorés (Tahya Djazair, +213) — **sont le seul élément de couleur dans l'interface**. Elles doivent donc être mises en valeur de façon maximale.

**Signature principale :** La `ProductCard` présente le T-shirt en "floating" — l'image du produit flotte sur fond noir avec une légère ombre blanche diffuse (`box-shadow: 0 0 60px rgba(255,255,255,0.06)`), créant un effet de lumière douce qui fait "apparaître" le vêtement dans l'obscurité.

**Règles visuelles strictes :**
- 0 couleur d'accent (pas de jaune, pas de rouge décoratif)
- Les boutons CTA primaires : fond blanc, texte noir
- Les boutons secondaires : fond transparent, bordure blanche, texte blanc
- Au hover du CTA : inversion (fond noir, texte blanc, bordure blanche)
- Focus ring : `outline: 2px solid white`, `outline-offset: 2px`
- Badges : fond `#1A1A1A`, texte blanc, bordure `#333333`
- Badge "En stock" : texte blanc, petit point vert `#33CC66` à gauche
- Badge "Rupture" : texte gris `#555555`, barré

### 1.4 Composants UI de base

```
Button/primary   : bg-white text-black uppercase tracking-widest font-semibold
                   hover: bg-black text-white border border-white
                   transition: 200ms ease

Button/ghost     : bg-transparent text-white border border-white uppercase tracking-widest
                   hover: bg-white text-black

Button/danger    : bg-transparent text-red-500 border border-red-500
                   hover: bg-red-500 text-white

Card/product     : bg-[#0A0A0A] border border-[#222] rounded-none
                   hover: border-[#555] → image scale(1.03) transition 300ms

Input            : bg-[#111] border border-[#222] text-white rounded-none
                   focus: border-white outline-none

Select           : même style que Input + chevron blanc custom

Badge            : bg-[#1A1A1A] border border-[#333] text-sm uppercase tracking-wider
```

---

## 2. Structure du projet (monorepo Next.js)

```
bramz/
├── app/
│   ├── layout.tsx                  # RootLayout, fonts, metadata global
│   ├── page.tsx                    # Home (landing page)
│   ├── boutique/
│   │   └── page.tsx                # Catalogue complet
│   ├── produit/
│   │   └── [slug]/
│   │       └── page.tsx            # Page produit (présentation spéciale)
│   ├── commande/
│   │   └── page.tsx                # Formulaire de commande
│   ├── confirmation/
│   │   └── [orderId]/
│   │       └── page.tsx            # Page confirmation commande
│   ├── admin/
│   │   ├── layout.tsx              # Layout admin protégé
│   │   ├── login/
│   │   │   └── page.tsx            # Login admin
│   │   ├── page.tsx                # Dashboard
│   │   ├── produits/
│   │   │   ├── page.tsx            # Liste produits
│   │   │   ├── nouveau/
│   │   │   │   └── page.tsx        # Ajouter produit + upload images
│   │   │   └── [id]/
│   │   │       └── page.tsx        # Modifier produit
│   │   ├── commandes/
│   │   │   ├── page.tsx            # Liste commandes
│   │   │   └── [id]/
│   │   │       └── page.tsx        # Détail commande
│   │   └── feedbacks/
│   │       └── page.tsx            # Modération avis
│   └── api/
│       ├── auth/[...nextauth]/route.ts
│       ├── produits/
│       │   ├── route.ts            # GET liste, POST créer
│       │   └── [id]/
│       │       └── route.ts        # GET one, PUT, DELETE
│       ├── commandes/
│       │   ├── route.ts            # GET liste, POST créer
│       │   └── [id]/
│       │       └── route.ts        # GET one, PATCH statut
│       ├── feedbacks/
│       │   └── route.ts            # GET, POST
│       └── upload/
│           └── route.ts            # POST upload image (PNG/JPG → WebP via sharp)
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   └── Toast.tsx
│   ├── layout/
│   │   ├── Navbar.tsx              # Logo oval BRAMZ + liens + menu mobile
│   │   ├── Footer.tsx
│   │   └── AdminSidebar.tsx
│   ├── home/
│   │   ├── HeroSection.tsx         # Logo grand + tagline + CTA
│   │   ├── FeaturedProducts.tsx    # Grid 6 derniers produits
│   │   ├── OffersSection.tsx       # Offres actives
│   │   ├── BrandStory.tsx          # Histoire BRAMZ
│   │   ├── FeedbackSection.tsx     # Avis clients carousel
│   │   ├── FeedbackForm.tsx        # Formulaire avis
│   │   └── ComingSoonSection.tsx   # Prochains produits
│   ├── produits/
│   │   ├── ProductCard.tsx         # Carte avec effet "floating tshirt"
│   │   ├── ProductGrid.tsx
│   │   ├── ProductHero.tsx         # Présentation spéciale page produit
│   │   ├── SizeSelector.tsx
│   │   ├── QuantitySelector.tsx
│   │   └── ProductImageGallery.tsx # Galerie avec zoom
│   └── commande/
│       ├── OrderForm.tsx
│       ├── OrderSummary.tsx
│       └── WilayaSelect.tsx
├── lib/
│   ├── db/
│   │   ├── index.ts
│   │   ├── schema.ts
│   │   └── seed.ts                 # Seed avec T-shirt +213 et Tahya Djazair
│   ├── auth.ts
│   ├── validations.ts
│   ├── utils.ts
│   ├── offers.ts
│   └── coming-soon.ts
├── public/
│   ├── uploads/                    # Images produits uploadées dynamiquement
│   ├── logo-dark.jpeg              # Logo blanc sur noir (navbar dark)
│   ├── logo-light.jpeg             # Logo noir sur blanc (admin, fond clair)
│   └── og-bramz.jpg                # Image Open Graph
├── drizzle/
│   ├── migrations/
│   └── drizzle.config.ts
├── .env.local.example
├── middleware.ts
└── package.json
```

---

## 3. Schéma base de données (Drizzle + SQLite)

```typescript
// lib/db/schema.ts
import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

// ─── PRODUITS ───────────────────────────────────────────────────────────────
export const products = sqliteTable('products', {
  id:          text('id').primaryKey(),              // UUID v4
  name:        text('name').notNull(),               // ex: "T-Shirt +213"
  slug:        text('slug').notNull().unique(),       // ex: "tshirt-213"
  description: text('description').notNull(),
  price:       real('price').notNull(),              // Prix en DZD
  // JSON array de paths relatifs : ["/uploads/abc.webp", "/uploads/abc-back.webp"]
  // IMPORTANT : première image = vue principale, deuxième = vue dos si disponible
  images:      text('images').notNull(),
  category:    text('category').notNull(),           // "graphique" | "minimaliste" | "oversize"
  color:       text('color').notNull(),              // "blanc" | "noir" | "gris" | etc.
  isActive:    integer('is_active', { mode: 'boolean' }).default(true),
  createdAt:   text('created_at').notNull(),
  updatedAt:   text('updated_at').notNull(),
});

// ─── TAILLES / STOCK ────────────────────────────────────────────────────────
export const productSizes = sqliteTable('product_sizes', {
  id:        text('id').primaryKey(),
  productId: text('product_id').notNull()
             .references(() => products.id, { onDelete: 'cascade' }),
  size:      text('size').notNull(),                 // XS | S | M | L | XL | XXL
  stock:     integer('stock').notNull().default(0),
  isActive:  integer('is_active', { mode: 'boolean' }).default(true),
});

// ─── OFFRES / PROMOTIONS ────────────────────────────────────────────────────
export const offers = sqliteTable('offers', {
  id:           text('id').primaryKey(),
  label:        text('label').notNull(),             // "2 T-shirts → -10%"
  type:         text('type').notNull(),              // "quantity_discount"
  minQuantity:  integer('min_quantity').notNull(),
  discountRate: real('discount_rate').notNull(),     // 0.10 = 10%
  isActive:     integer('is_active', { mode: 'boolean' }).default(true),
  expiresAt:    text('expires_at'),
});

// ─── COMMANDES ──────────────────────────────────────────────────────────────
export const orders = sqliteTable('orders', {
  id:             text('id').primaryKey(),           // "BRAMZ-2025-0042"
  status:         text('status').notNull().default('pending'),
                  // pending | confirmed | shipped | delivered | cancelled
  firstName:      text('first_name').notNull(),
  lastName:       text('last_name').notNull(),
  phone:          text('phone').notNull(),
  phone2:         text('phone2'),
  wilaya:         text('wilaya').notNull(),
  commune:        text('commune').notNull(),
  address:        text('address').notNull(),
  subtotal:       real('subtotal').notNull(),
  discountAmount: real('discount_amount').default(0),
  total:          real('total').notNull(),
  offerApplied:   text('offer_applied'),
  notes:          text('notes'),
  createdAt:      text('created_at').notNull(),
  updatedAt:      text('updated_at').notNull(),
});

// ─── LIGNES DE COMMANDE ─────────────────────────────────────────────────────
export const orderItems = sqliteTable('order_items', {
  id:          text('id').primaryKey(),
  orderId:     text('order_id').notNull()
               .references(() => orders.id, { onDelete: 'cascade' }),
  productId:   text('product_id').notNull(),
  productName: text('product_name').notNull(),       // snapshot
  size:        text('size').notNull(),
  quantity:    integer('quantity').notNull(),
  unitPrice:   real('unit_price').notNull(),
  totalPrice:  real('total_price').notNull(),
  imageUrl:    text('image_url'),                    // snapshot URL image
});

// ─── FEEDBACKS ──────────────────────────────────────────────────────────────
export const feedbacks = sqliteTable('feedbacks', {
  id:        text('id').primaryKey(),
  name:      text('name').notNull(),
  rating:    integer('rating').notNull(),            // 1–5
  message:   text('message').notNull(),
  isVisible: integer('is_visible', { mode: 'boolean' }).default(true),
  createdAt: text('created_at').notNull(),
});

// ─── ADMIN ──────────────────────────────────────────────────────────────────
export const adminUsers = sqliteTable('admin_users', {
  id:           text('id').primaryKey(),
  email:        text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt:    text('created_at').notNull(),
});
```

---

## 4. Upload d'images produits — Fonctionnement dynamique

**Principe :** L'admin upload directement les photos de ses T-shirts depuis le formulaire produit. Le système accepte PNG ou JPG, convertit en WebP via `sharp`, et stocke dans `/public/uploads/`.

```typescript
// app/api/upload/route.ts
import sharp from 'sharp';
import { writeFile } from 'fs/promises';
import { randomUUID } from 'crypto';

export async function POST(req: Request) {
  const formData = await req.formData();
  const files = formData.getAll('images') as File[];
  const savedPaths: string[] = [];

  for (const file of files) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = `${randomUUID()}.webp`;
    const outputPath = `./public/uploads/${filename}`;

    await sharp(buffer)
      .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(outputPath);

    savedPaths.push(`/uploads/${filename}`);
  }

  return Response.json({ paths: savedPaths });
}
```

**Contraintes importantes :**
- Accepter `.png`, `.jpg`, `.jpeg` uniquement (validation MIME côté serveur)
- Taille max par fichier : 10 MB
- Redimensionnement auto : max 1200×1200px (ratio préservé)
- Conversion systématique en WebP
- Maximum 5 images par produit
- L'ordre des images dans le JSON array détermine l'ordre d'affichage (première = principale)

---

## 5. Pages — Spécifications détaillées

### 5.1 Page d'accueil `/`

#### A. Navbar
- Fond : `#000000`
- Gauche : Logo BRAMZ oval (version dark — blanc sur noir) — `height: 40px` desktop, `32px` mobile
- Centre (desktop) : liens `BOUTIQUE` | `À PROPOS` | `CONTACT`
- Droite : icônes Instagram + TikTok
- Mobile : hamburger → menu plein écran noir
- Position : `sticky top-0 z-50 backdrop-blur-sm bg-black/90`

#### B. Hero Section
- Plein écran (`100svh`)
- Fond : `#000000`
- Logo BRAMZ centré, très grand (version dark) — `max-width: 320px` mobile, `480px` desktop
- Sous le logo : fine ligne séparatrice blanche (`1px solid #222`)
- Tagline : `"FAIT EN ALGÉRIE. PORTÉ PARTOUT."` — Space Grotesk 700, blanc, uppercase, lettre-spacing wide
- Sous-tagline : `"T-SHIRTS ALGÉRIENS — LIVRAISON PARTOUT EN ALGÉRIE"` — DM Sans, gris `#AAA`, petite taille
- CTA : `[ DÉCOUVRIR ]` — bouton blanc/noir, uppercase, grande taille
- Animation : fade-in du logo (0.8s), puis slide-up du texte (délai 0.3s), puis fade-in bouton (délai 0.6s)
- Scroll indicator : fine flèche chevron blanche qui rebondit lentement en bas de page

#### C. Section Produits Vedettes
- Titre : `COLLECTION` — Space Grotesk 700, uppercase, blanc
- Sous-titre : nombre de produits actifs — gris
- Grid : 1 col mobile / 2 col tablet / 3 col desktop
- Les 6 derniers produits actifs
- Lien : `VOIR TOUT →` aligné à droite

#### D. Section Offres
- Fond : `#0A0A0A`
- Titre : `OFFRES EN COURS`
- Cards horizontales (scroll sur mobile) pour chaque offre active
- Design : bordure blanche fine, fond noir, texte blanc, icône simple

#### E. Section Brand Story
- Titre : `À PROPOS DE BRAMZ`
- Texte d'histoire (voir section 10 pour le contenu)
- Layout : texte centré, max-width 640px, centré dans la page
- Logo version light (noir sur blanc) dans un carré blanc centré au-dessus du texte

#### F. Section Feedback / Avis clients
- Titre : `CE QU'ILS EN DISENT`
- Carousel horizontal swipeable sur mobile, grid 3 colonnes desktop
- Chaque avis : nom, étoiles (★ blanches), message, date (gris)
- Formulaire en dessous : Nom + étoiles cliquables + message + bouton `LAISSER UN AVIS`

#### G. Section "À VENIR"
- Fond : `#000000`
- Titre : `PROCHAINEMENT`
- Cards avec image floue/obscurcie + overlay noir 70% + texte blanc centré
- Voir `lib/coming-soon.ts` pour les textes

#### H. Footer
- Logo BRAMZ (version dark, taille réduite)
- Réseaux sociaux avec icônes :
  - Instagram : `https://instagram.com/bramz.dz`
  - TikTok : `https://tiktok.com/@bramz.dz`
  - Facebook : `https://facebook.com/bramz.dz`
- Coordonnées :
  - 📞 `+213 XX XX XX XX` (placeholder)
  - 📧 `contact@bramz.dz` (placeholder)
- Liens : Boutique | Admin
- Copyright : `© 2025 BRAMZ — بْرَامْز`
- Fine ligne top : `1px solid #222`

---

### 5.2 Page Catalogue `/boutique`

- Header : `COLLECTION BRAMZ` + compteur (`XX pièces`)
- Filtres sticky : `Tous` | `Graphique` | `Minimaliste` | `Oversize`
- Tri : `Nouveautés` | `Prix ↑` | `Prix ↓`
- Grid : 1 col mobile / 2 col tablet / 3 col desktop
- Skeleton loader pendant fetch (rectangles noirs animés)
- État vide : message `"COLLECTION COMPLÈTE EN COURS DE MISE À JOUR"` centré

---

### 5.3 `ProductCard.tsx` — Présentation spéciale des produits

C'est le composant clé du site. Le T-shirt doit "exister" dans le noir.

```
┌─────────────────────────────────────┐
│                                     │
│         [IMAGE T-SHIRT]             │  ← fond #0A0A0A
│    image flottante, légère ombre    │  ← box-shadow: 0 8px 40px rgba(255,255,255,0.05)
│    blanche diffuse, scale hover     │  ← hover: scale(1.04), transition 400ms ease
│                                     │
├─────────────────────────────────────│
│  NOM DU PRODUIT         PRIX DZD   │  ← Space Grotesk, blanc
│  Catégorie              Tailles dispo│  ← DM Sans, gris
│                                     │
│  [  VOIR LE PRODUIT  ]             │  ← bouton ghost, full-width
└─────────────────────────────────────┘
```

**Détails d'implémentation `ProductCard` :**
- `border-radius: 0` (carré, pas arrondi)
- `border: 1px solid #222` → `hover: 1px solid #444`
- Image : `object-fit: contain` (pas crop, garder le vêtement entier)
- Image container : `aspect-ratio: 3/4`, `padding: 24px`, fond `#0A0A0A`
- Au hover : l'image scale légèrement, la bordure s'éclaircit, très subtil
- Badge "NOUVEAU" en haut à droite si créé il y a moins de 14 jours
- Si stock total = 0 : overlay "RUPTURE DE STOCK" semi-transparent

---

### 5.4 Page Produit `/produit/[slug]` — Présentation ultra-soignée

Layout mobile (vertical, full-screen par sections) :

**Section 1 — Image hero produit**
- Pleine largeur mobile, demi-écran desktop gauche
- Vue principale avec navigation thumbnails (avant/arrière si 2 images)
- Fond : `#000000`
- L'image du T-shirt est grande, centrée, avec espace noir autour
- Zoom au tap/clic sur mobile (modal plein écran)

**Section 2 — Infos produit** (droite sur desktop, en dessous sur mobile)
```
CATÉGORIE                     ← badge uppercase gris
NOM DU PRODUIT                ← Space Grotesk 700, blanc, grande taille
────────────────────────────
PRIX : X XXX DZD              ← Space Grotesk 700, blanc, très lisible
[offre si applicable → économie affichée]
────────────────────────────
COULEUR : Blanc               ← label + dot coloré
────────────────────────────
TAILLE :
[ XS ] [ S ] [M] [ L ] [ XL ] [ XXL ]
 ↑ boutons carrés, sélectionné = fond blanc texte noir
 ↑ épuisé = texte gris barré, non-cliquable
────────────────────────────
QUANTITÉ :
[ − ]  [ 2 ]  [ + ]          ← contrôles élégants
────────────────────────────
[   COMMANDER MAINTENANT   ]  ← bouton blanc/noir, full-width, h-14
────────────────────────────
Description du produit        ← DM Sans, gris clair, petite taille
```

**Transition vers /commande :** passer en query params `?product=slug&size=M&qty=2`

---

### 5.5 Page Commande `/commande`

Sections visuellement séparées par des lignes `1px solid #222` :

#### Section 1 — Récapitulatif
- Mini-card par produit : image thumbnail (60×60) + nom + taille + qté + prix
- Sous-total
- Offre appliquée (si droit) : `−X DZD` en vert `#33CC66`
- **Total : X XXX DZD** — Space Grotesk 700, blanc, grande

#### Section 2 — Informations de livraison
```
Prénom *               Nom *
Téléphone principal *  Téléphone secondaire
Wilaya *               Commune *
Adresse complète *
────────────────────────────────
Notes / instructions (optionnel, textarea)
```
- Wilaya : select custom avec les 58 wilayas
- Validation temps réel Zod
- Erreurs inline sous chaque champ, texte rouge

#### Section 3 — Validation
- `[ CONFIRMER MA COMMANDE ]` — bouton blanc/noir full-width, `h-14`
- Texte sous le bouton : `"Paiement à la livraison (Cash on Delivery)"` — gris, centré
- Délai estimé : `"Livraison sous 3–7 jours selon votre wilaya"`

---

### 5.6 Page Confirmation `/confirmation/[orderId]`

- Checkmark SVG animé (stroke-dashoffset animation, 600ms) — blanc
- `COMMANDE CONFIRMÉE` — Space Grotesk 700, blanc
- `#BRAMZ-2025-XXXX` — référence en police mono, fond `#111`, padding
- Récap compact : produits, total, wilaya
- Message : `"Vous serez contacté(e) dans les 24h pour la confirmation de livraison."`
- Deux CTA : `[ RETOUR À L'ACCUEIL ]` (ghost) + `[ VOIR LA COLLECTION ]` (primary)

---

## 6. Espace Admin `/admin`

### 6.1 Login `/admin/login`

- Fond `#000000`, logo BRAMZ centré (version dark)
- Formulaire : Email + Mot de passe
- Bouton `[ SE CONNECTER ]` — bouton blanc/noir, full-width
- Erreur : "Identifiants incorrects" — rouge
- Pas de "mot de passe oublié"
- Session JWT, durée 8h

### 6.2 Dashboard `/admin`

Cards stats :
- Commandes du jour
- Commandes de la semaine
- CA du mois (DZD)
- Commandes en attente (rouge si > 0)
- Produits actifs

### 6.3 Gestion Produits `/admin/produits`

#### Liste
- Table : Thumbnail | Nom | Catégorie | Couleur | Prix | Stock total | Statut | Actions
- Bouton `[ + NOUVEAU PRODUIT ]`
- Filtres : Tous | Actifs | Inactifs
- Actions : Modifier | Dupliquer | Activer-Désactiver | Supprimer

#### Formulaire Produit (Ajouter / Modifier)

```
Nom du produit *
Slug (auto depuis nom, modifiable manuellement)
Catégorie * : [ graphique | minimaliste | oversize ]
Couleur * : [ blanc | noir | gris | autre ]
Prix (DZD) *
Description *

──── IMAGES ────────────────────────────────────────────────
Upload images (PNG ou JPG uniquement, max 5 fichiers, max 10MB chacun)
→ Drag & drop zone avec preview immédiate
→ Bouton "Choisir des fichiers"
→ Après upload : grille de previews avec bouton ✕ pour supprimer
→ Drag pour réordonner (première image = image principale)
→ Les images sont uploadées via POST /api/upload → converties en WebP
→ Les paths WebP sont stockés en JSON dans products.images
────────────────────────────────────────────────────────────

──── TAILLES & STOCK ────────────────────────────────────────
  Taille  │ Stock  │ Actif
  ────────┼────────┼───────
  XS      │ [  0 ] │  ☑
  S       │ [ 10 ] │  ☑
  M       │ [ 15 ] │  ☑
  L       │ [  8 ] │  ☑
  XL      │ [  3 ] │  ☑
  XXL     │ [  0 ] │  ☐  ← désactivé si stock 0
────────────────────────────────────────────────────────────

Produit visible sur le site : ☑

[ ENREGISTRER ]    [ ANNULER ]
```

### 6.4 Gestion Commandes `/admin/commandes`

#### Liste
- Table : # Commande | Date | Client | Wilaya | Téléphone | Total | Statut | Action
- Filtre statut : Toutes | En attente | Confirmées | Expédiées | Livrées | Annulées
- Tri : date décroissante
- Recherche : par # commande ou nom client

#### Détail commande `/admin/commandes/[id]`

- Infos client complètes (téléphone = lien `tel:`)
- Détail articles (thumbnail + nom + taille + qté + prix unitaire + total ligne)
- Récap financier complet (sous-total, réduction, total)
- Notes client
- **Changement de statut rapide :**
  ```
  [ EN ATTENTE ] → [ CONFIRMÉE ] → [ EXPÉDIÉE ] → [ LIVRÉE ]
                                ↘ [ ANNULÉE ]
  ```
- Historique des changements de statut avec timestamps

### 6.5 Gestion Feedbacks `/admin/feedbacks`

- Table : Nom | Note | Message | Date | Visible | Actions
- Toggle Afficher/Masquer par avis
- Supprimer avis

---

## 7. Logique des offres

```typescript
// lib/offers.ts

export interface Offer {
  id: string;
  label: string;
  type: 'quantity_discount';
  minQuantity: number;
  discountRate: number;   // 0.10 = 10%
  isActive: boolean;
  expiresAt?: string | null;
}

// Seed initial
export const INITIAL_OFFERS = [
  {
    label: "2 T-shirts achetés = -10%",
    type: "quantity_discount" as const,
    minQuantity: 2,
    discountRate: 0.10,
  },
  {
    label: "3 T-shirts achetés = -15%",
    type: "quantity_discount" as const,
    minQuantity: 3,
    discountRate: 0.15,
  },
];

// Calcul automatique — meilleure offre applicable
export function calculateBestOffer(
  items: { quantity: number; unitPrice: number }[],
  offers: Offer[]
): { discountRate: number; label: string; savings: number } | null {
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
  const now = new Date().toISOString();

  const applicable = offers
    .filter(o =>
      o.isActive &&
      totalQty >= o.minQuantity &&
      (!o.expiresAt || o.expiresAt > now)
    )
    .sort((a, b) => b.discountRate - a.discountRate);

  if (!applicable.length) return null;

  const best = applicable[0];
  return {
    discountRate: best.discountRate,
    label: best.label,
    savings: Math.round(subtotal * best.discountRate),
  };
}
```

---

## 8. Génération ID commande

```typescript
// Format : BRAMZ-AAAA-NNNN (ex: BRAMZ-2025-0042)
export function generateOrderId(lastNumber: number): string {
  const year = new Date().getFullYear();
  const num = String(lastNumber + 1).padStart(4, '0');
  return `BRAMZ-${year}-${num}`;
}
```

---

## 9. Middleware de protection admin

```typescript
// middleware.ts
import { auth } from './lib/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const path = req.nextUrl.pathname;
  const isAdmin = path.startsWith('/admin');
  const isLogin = path === '/admin/login';
  const isAuth = !!req.auth;

  if (isAdmin && !isLogin && !isAuth) {
    return NextResponse.redirect(new URL('/admin/login', req.url));
  }
  if (isLogin && isAuth) {
    return NextResponse.redirect(new URL('/admin', req.url));
  }
});

export const config = { matcher: ['/admin/:path*'] };
```

---

## 10. Contenu de la marque (textes)

### Brand Story (Section À Propos)
```
BRAMZ est une marque algérienne née d'une conviction simple :
le vêtement doit parler avant que tu ouvres la bouche.

Pas de fioritures. Pas de bruit.
Des T-shirts qui portent quelque chose — un pays, une fierté, une attitude.

Fait ici. Porté partout.

بْرَامْز
```

### Produits seed (données initiales)

```typescript
// lib/db/seed.ts — produits réels de BRAMZ

const SEED_PRODUCTS = [
  {
    name: "T-Shirt +213",
    slug: "tshirt-plus-213",
    description: "Le code pays comme signature. +213, c'est l'Algérie. Sérigraphie minimaliste poitrine gauche sur coton blanc premium 220g. Coupe regular fit.",
    price: 2500,
    category: "minimaliste",
    color: "blanc",
    // L'admin remplacera avec les vraies images via l'interface
    images: JSON.stringify(["/uploads/placeholder-213.webp"]),
  },
  {
    name: "T-Shirt Tahya Djazair",
    slug: "tshirt-tahya-djazair",
    description: "Tahya Djazair — Vive l'Algérie. Print dos complet avec illustration vintage : Maqam Echahid, pont de Sidi M'Cid, paysages algériens. Un hommage graphique à la beauté du pays. Coton blanc 220g, coupe regular fit.",
    price: 3200,
    category: "graphique",
    color: "blanc",
    images: JSON.stringify(["/uploads/placeholder-tahya.webp"]),
  },
];

// Tailles seed pour chaque produit
const SEED_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SEED_STOCKS = [5, 10, 15, 12, 8, 3];
```

---

## 11. Textes "À VENIR"

```typescript
// lib/coming-soon.ts — modifier sans toucher aux composants

export const COMING_SOON_ITEMS = [
  {
    id: 1,
    label: "BRAMZ HOODIE",
    sublabel: "Bientôt disponible",
    hint: "Hiver 2025",
  },
  {
    id: 2,
    label: "COLLAB SPÉCIALE",
    sublabel: "Something's coming",
    hint: "Stay tuned",
  },
  {
    id: 3,
    label: "ÉDITION LIMITÉE",
    sublabel: "Quantités limitées",
    hint: "Réservations bientôt",
  },
];
```

---

## 12. Variables d'environnement

```bash
# .env.local

# Auth next-auth
AUTH_SECRET="generer-avec-openssl-rand-base64-32"
ADMIN_EMAIL="admin@bramz.dz"
ADMIN_PASSWORD="mot-de-passe-securise"

# Base de données
DATABASE_URL="./bramz.db"

# App
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_BRAND_NAME="BRAMZ"
NEXT_PUBLIC_BRAND_ARABIC="بْرَامْز"

# Contacts (placeholders à remplacer)
NEXT_PUBLIC_PHONE="+213 XX XX XX XX"
NEXT_PUBLIC_EMAIL="contact@bramz.dz"
NEXT_PUBLIC_INSTAGRAM="https://instagram.com/bramz.dz"
NEXT_PUBLIC_TIKTOK="https://tiktok.com/@bramz.dz"
NEXT_PUBLIC_FACEBOOK="https://facebook.com/bramz.dz"
```

---

## 13. Wilayas d'Algérie (58 wilayas)

```typescript
export const WILAYAS = [
  "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi",
  "05 - Batna", "06 - Béjaïa", "07 - Biskra", "08 - Béchar",
  "09 - Blida", "10 - Bouira", "11 - Tamanrasset", "12 - Tébessa",
  "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou", "16 - Alger",
  "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
  "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma",
  "25 - Constantine", "26 - Médéa", "27 - Mostaganem", "28 - M'Sila",
  "29 - Mascara", "30 - Ouargla", "31 - Oran", "32 - El Bayadh",
  "33 - Illizi", "34 - Bordj Bou Arréridj", "35 - Boumerdès",
  "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued",
  "40 - Khenchela", "41 - Souk Ahras", "42 - Tipaza", "43 - Mila",
  "44 - Aïn Defla", "45 - Naâma", "46 - Aïn Témouchent", "47 - Ghardaïa",
  "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah",
  "54 - In Guezzam", "55 - Touggourt", "56 - Djanet",
  "57 - El M'Ghair", "58 - El Meniaa"
];
```

---

## 14. Règles UI/UX

### Mobile-first (priorité absolue)
- Breakpoints : `sm:640px` `md:768px` `lg:1024px`
- Cible primaire : iPhone avec pouce (375px min)
- `border-radius: 0` partout (esthétique sharp, pas arrondi)
- Boutons min `h-12` (48px) sur mobile, `h-14` pour CTA principaux
- Inputs : `font-size: 16px` minimum (évite le zoom iOS)
- Navbar mobile : hamburger → menu overlay plein écran

### Images produits
- Toujours `next/image` avec `priority` pour les images above-the-fold
- `object-fit: contain` pour les T-shirts (garder fond blanc/gris du produit)
- Container `aspect-ratio: 3/4` systématique
- Lazy loading pour images en dessous du fold

### Performance
- Pages publiques : `generateStaticParams` + ISR (`revalidate: 60`)
- Polices : `next/font/google` avec `display: swap`
- Images : conversion WebP à l'upload

### Animations (framer-motion — usage strict)
- Hero logo : `opacity: 0→1`, `y: 20→0`, durée 0.8s
- Hero texte : `opacity: 0→1`, `y: 10→0`, délai 0.3s, durée 0.6s
- Hero CTA : `opacity: 0→1`, délai 0.6s
- ProductCard hover : `scale: 1→1.03`, `border-color`, transition 0.3s
- Confirmation checkmark : SVG stroke animation
- **Rien d'autre** — pas d'animation sur formulaires, tables, admin

### Accessibilité
- Focus ring : `outline: 2px solid white; outline-offset: 3px`
- `aria-label` sur tous les boutons icônes
- `alt` descriptifs sur toutes les images
- Statuts : couleur + texte (pas seulement couleur)

---

## 15. Ordre d'implémentation recommandé

1. **Setup** — `npx create-next-app@latest bramz`, Tailwind v4, fonts, CSS variables
2. **DB** — schéma Drizzle, migrations, seed (2 produits + offres + admin user)
3. **Upload API** — `/api/upload` avec sharp (tester en premier car bloquant)
4. **API Routes** — produits CRUD, commandes CRUD, feedbacks CRUD
5. **Composants UI** — Button, Badge, Input, Select, Toast (design system)
6. **Layout** — Navbar + Footer
7. **ProductCard** — le composant central, soigner l'effet floating
8. **Pages publiques** — Home → Boutique → Produit → Commande → Confirmation
9. **Auth** — next-auth, login admin, middleware
10. **Espace Admin** — Dashboard → Produits (avec upload) → Commandes → Feedbacks
11. **Polish** — animations framer-motion, skeleton loaders, états d'erreur, responsive final

---

## 16. Commandes de démarrage

```bash
# Création du projet
npx create-next-app@latest bramz \
  --typescript \
  --tailwind \
  --app \
  --no-src-dir \
  --import-alias "@/*"
cd bramz

# Dépendances production
npm install drizzle-orm better-sqlite3 next-auth@beta zod lucide-react framer-motion sharp

# Dépendances dev
npm install -D drizzle-kit @types/better-sqlite3 tsx

# Fichier config Drizzle
# → créer drizzle/drizzle.config.ts

# Générer et appliquer les migrations
npx drizzle-kit generate
npx drizzle-kit migrate

# Seed initial (produits + offres + admin user)
npx tsx lib/db/seed.ts

# Lancer en dev
npm run dev
```

---

*Document BRAMZ — Version 2.0 — Identité visuelle réelle intégrée*
*Logo oval arabe بْرَامْز — Full Black & White — Mobile-First — Next.js 15*