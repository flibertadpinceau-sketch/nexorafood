#!/bin/zsh -l
cd "$(dirname "$0")"
echo "Publicando NexoraFood en Vercel..."
if command -v vercel >/dev/null 2>&1; then vercel --prod --yes; else npx vercel --prod --yes; fi
echo ""
echo "Listo. Ya puedes cerrar esta ventana."
