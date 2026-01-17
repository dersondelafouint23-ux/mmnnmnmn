# ROMANTIK - PWA Project

## Description
La plateforme de l'amour - Application Web Progressive

## URL provisoire
https://romantik.puter.site

## Fichiers inclus
- `app.json` - Configuration de l'application
- `manifest.json` - Manifeste PWA
- `index.html` - Page principale avec WebView et splash screen animé
- `service-worker.js` - Service Worker pour fonctionnement hors ligne
- `README.md` - Ce fichier

## Instructions de déploiement

### 1. Hébergement sur Cloudflare Pages

1. Créez un compte sur https://pages.cloudflare.com
2. Connectez votre repository Git ou uploadez les fichiers directement
3. Déployez le projet
4. Notez l'URL Cloudflare générée (ex: https://romantik.pages.dev)

### 2. Génération de la PWA avec PWABuilder

1. Allez sur https://www.pwabuilder.com
2. Entrez l'URL de votre projet Cloudflare
3. Cliquez sur "Start"
4. PWABuilder analysera votre manifest.json
5. Téléchargez les packages pour Android, iOS, Windows selon vos besoins

### 3. Modification de l'URL finale

Quand vous aurez votre URL finale, modifiez dans les fichiers suivants :

**Dans `app.json`** :
```json
"start_url": "VOTRE_URL_FINALE"
```

**Dans `manifest.json`** :
```json
"start_url": "VOTRE_URL_FINALE"
```

**Dans `index.html`** :
```html
<iframe id="webview-frame" src="VOTRE_URL_FINALE" ...>
```

## Caractéristiques

✅ Splash screen avec logo animé (effet pulse)
✅ Pas de texte sur le splash screen
✅ Fond blanc
✅ WebView vers romantik.puter.site
✅ Service Worker pour fonctionnement hors ligne
✅ Compatible PWABuilder
✅ Icons configurés
✅ Responsive

## Structure du projet
```
romantik-pwa/
├── app.json
├── manifest.json
├── index.html
├── service-worker.js
└── README.md
```

## Support
- Progressive Web App (PWA)
- Android (via PWABuilder)
- iOS (via PWABuilder)
- Windows (via PWABuilder)
- Web (tous navigateurs modernes)
