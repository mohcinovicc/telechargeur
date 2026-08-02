# Guide de Déploiement en Production - Convertisseur MP3 SaaS 🚀

Ce guide vous explique pas à pas comment déployer votre site **Convertisseur MP3** sur votre propre domaine / hébergement web.

---

## 🎯 Option 1 : Déploiement sur un VPS (Recommandé - DigitalOcean, Hetzner, Vultr, OVH)

C'est la meilleure option car elle offre un contrôle total sur **FFmpeg**, d'excellentes performances et un coût fixe (environ 5 $/mois).

### Étape 1 : Préparer votre serveur VPS (Ubuntu 22.04 / 24.04 LTS)

Connectez-vous à votre VPS via SSH :
```bash
ssh root@votre-adresse-ip-vps
```

Mettez à jour le système et installez Node.js et FFmpeg :
```bash
# 1. Mettre à jour les paquets
sudo apt update && sudo apt upgrade -y

# 2. Installer Node.js (v20 LTS) et Git
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git build-essential

# 3. Installer FFmpeg
sudo apt install -y ffmpeg

# Vérifier les versions
node -v
ffmpeg -version
```

---

### Étape 2 : Cloner & Construire le Projet sur le VPS

```bash
# 1. Cloner votre projet (ou le téléverser via SFTP/Git)
cd /var/www
git clone https://github.com/votre-compte/webTool.git convertisseur-mp3
cd convertisseur-mp3

# 2. Installer toutes les dépendances
npm run install:all

# 3. Construire la version de production (Frontend et Backend)
npm run build
```

---

### Étape 3 : Configurer PM2 (Gestionnaire de Processus Node.js)

PM2 garde votre serveur Backend Express actif en permanence, même après un redémarrage du VPS.

```bash
# 1. Installer PM2 globalement
sudo npm install -g pm2

# 2. Lancer le serveur backend
cd /var/www/convertisseur-mp3/server
pm2 start dist/server.js --name "mp3-backend"

# 3. Configurer PM2 pour démarrer automatiquement au boot
pm2 save
pm2 startup
```

---

### Étape 4 : Configurer Nginx comme Serveur Web & Proxy Inverse

Nginx va servir le Frontend React statique et rediriger les requêtes API `/api` vers le Backend Express (port 5000) avec support du chiffrement HTTPS SSL.

1. **Installer Nginx** :
```bash
sudo apt install -y nginx
```

2. **Créer le fichier de configuration Nginx** :
```bash
sudo nano /etc/nginx/sites-available/convertisseur-mp3
```

3. **Coller la configuration suivante** (remplacez `votre-domaine.com` par votre vrai nom de domaine) :
```nginx
server {
    listen 80;
    server_name votre-domaine.com www.votre-domaine.com;

    # Limite de téléversement (2 Go)
    client_max_body_size 2048M;

    # 1. Sert le Frontend React statique
    location / {
        root /var/www/convertisseur-mp3/client/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # 2. Redirige les requêtes API vers le Backend Express (Port 5000)
    location /api {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_cache_bypass $http_upgrade;

        # Augmenter les délais pour les grands fichiers vidéo
        proxy_connect_timeout 300s;
        proxy_send_timeout 300s;
        proxy_read_timeout 300s;
    }
}
```

4. **Activer le site et tester Nginx** :
```bash
sudo ln -s /etc/nginx/sites-available/convertisseur-mp3 /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### Étape 5 : Activer le Certificat SSL HTTPS Gratuit (Let's Encrypt)

```bash
# 1. Installer Certbot pour Nginx
sudo apt install -y certbot python3-certbot-nginx

# 2. Générer le certificat SSL HTTPS automatique
sudo certbot --nginx -d votre-domaine.com -d www.votre-domaine.com
```

Félicitations 🎉 ! Votre site **Convertisseur MP3** est maintenant en ligne et sécurisé en HTTPS sur `https://votre-domaine.com` !

---

## ☁️ Option 2 : Déploiement Cloud PaaS (Render.com / Railway.app)

Si vous ne souhaitez pas gérer de serveur VPS :

1. **Backend (Render.com)** :
   - Créez un **Web Service** sur Render lié à votre dépôt GitHub.
   - Root Directory : `server`
   - Build Command : `npm install && npm run build`
   - Start Command : `npm start`
   - Environment : Ajout du paquet FFmpeg.

2. **Frontend (Vercel / Netlify / Render Static Site)** :
   - Créez un projet sur Vercel/Netlify.
   - Root Directory : `client`
   - Build Command : `npm run build`
   - Output Directory : `dist`
