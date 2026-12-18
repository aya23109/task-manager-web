#!/bin/sh
set -e

IMAGE="eyaaaaaa19/task-manager:$1"

echo "1. Récupérer $IMAGE"
docker pull "$IMAGE"

echo "2. Retirer l'ancienne version"
docker rm -f task-manager 2>/dev/null || true

echo "3. Démarrer la nouvelle version"
docker run -d -p 8080:80 --name task-manager "$IMAGE"

echo "4. Vérifier que l'application répond"
sleep 2
curl -fsS -o /dev/null http://localhost:8080

echo "DEPLOYMENT SUCCESS ✓ $IMAGE"